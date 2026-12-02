// Runs the real migration in an embedded Postgres with minimal Supabase stubs, then checks RLS and limits.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { PGlite } from "@electric-sql/pglite";

const A = "00000000-0000-0000-0000-00000000000a";
const B = "00000000-0000-0000-0000-00000000000b";

async function boot() {
  const db = new PGlite();
  await db.exec(`
    create role anon; create role authenticated; create role service_role bypassrls;
    create schema auth; create schema storage;
    create table auth.users (id uuid primary key, email text, raw_user_meta_data jsonb default '{}', email_confirmed_at timestamptz default now());
    create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
    create table storage.buckets (id text primary key, name text, public boolean, file_size_limit bigint, allowed_mime_types text[]);
    create table storage.objects (bucket_id text, name text);
    create function storage.foldername(n text) returns text[] language sql as $$ select string_to_array(n, '/') $$;
    grant usage on schema auth to anon, authenticated, service_role;
  `);
  for (const f of ["0001_init", "0002_grants", "0002_grants"]) await db.exec(fs.readFileSync(new URL(`../supabase/migrations/${f}.sql`, import.meta.url), "utf8"));
  await db.exec(`insert into auth.users (id, email) values ('${A}', 'a@example.test'), ('${B}', 'b@example.test')`);
  const as = async (uid) => { await db.exec(`reset role; set test.uid = '${uid}'; set role authenticated;`); };
  return { db, as };
}

test("schema, row level security and plan limits", async () => {
  const { db, as } = await boot();
  await as(A);
  assert.equal((await db.query("select * from organizations")).rows.length, 1);
  await db.query("insert into brands (name) values ('A brand')");
  await assert.rejects(db.query("insert into brands (name) values ('second')"), /Brand limit/);
  await assert.rejects(db.query("update organizations set plan = 'pro'"), /permission denied/);
  await assert.rejects(db.query("insert into usage_events (org_id, kind) values (my_org(), 'ai')"), /permission denied/);

  const ids = [];
  for (let i = 0; i < 6; i++) ids.push((await db.query("insert into creatives (tool) values ('t') returning id")).rows[0].id);
  await assert.rejects(db.query("update creatives set downloaded_at = now()"), /permission denied/);
  for (let i = 0; i < 5; i++) assert.equal((await db.query("select consume_download($1) ok", [ids[i]])).rows[0].ok, true);
  assert.equal((await db.query("select consume_download($1) ok", [ids[0]])).rows[0].ok, true, "re-download is free");
  assert.equal((await db.query("select consume_download($1) ok", [ids[5]])).rows[0].ok, false, "free credits exhausted");
  await db.query("update creatives set output = '{\"x\":1}' where id = $1", [ids[0]]);
  assert.equal((await db.query("select consume_download($1) ok", [ids[0]])).rows[0].ok, false, "edited design is billable");

  for (let i = 0; i < 15; i++) assert.equal((await db.query("select consume_ai() ok")).rows[0].ok, true);
  assert.equal((await db.query("select consume_ai() ok")).rows[0].ok, false);
  const s = (await db.query("select usage_summary() s")).rows[0].s;
  assert.equal(s.creditsUsed, 5);
  assert.equal(s.aiToday, 15);

  await as(B);
  assert.equal((await db.query("select * from brands")).rows.length, 0);
  assert.equal((await db.query("select * from creatives")).rows.length, 0);
  await assert.rejects(db.query("select consume_download($1)", [ids[1]]), /not found/);

  await db.exec("reset role; set role service_role; update organizations set plan = 'starter', period_start = now() - interval '40 days'");
  await as(A);
  assert.equal((await db.query("select consume_download($1) ok", [ids[5]])).rows[0].ok, true, "paid window counts only current month");
  await db.exec("reset role; set test.uid = ''; set role anon;");
  await db.query("insert into leads (kind, name, email, message) values ('contact','n','e@example.test','m')");
  await assert.rejects(db.query("select * from leads"), /permission denied/);
  await assert.rejects(db.query("select consume_ai()"), /permission denied/);
});
