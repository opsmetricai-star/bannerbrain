// Read-only check that the connected Supabase project has the schema. Run: node --env-file=.env.local tests/supabase.check.mjs
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.SUPABASE_SERVICE_ROLE_KEY, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const get = (p, k = key) => fetch(url + p, { headers: { apikey: k, authorization: `Bearer ${k}` } });
for (const t of ["plan_limits", "profiles", "organizations", "memberships", "brands", "creatives", "usage_events", "ad_reports", "templates", "leads"]) {
  const r = await get(`/rest/v1/${t}?select=*&limit=1`); console.log(t, r.status, r.ok ? "ok" : (await r.json()).message);
}
const b = await get("/storage/v1/bucket"); console.log("buckets", b.status, (await b.json()).map?.((x) => x.id));
const s = await (await get("/auth/v1/settings", anon)).json(); console.log("email signup", s.external?.email, "google", s.external?.google, "autoconfirm", s.mailer_autoconfirm);
