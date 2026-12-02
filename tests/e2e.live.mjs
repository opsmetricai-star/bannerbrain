// End-to-end test against the connected Supabase project and a running server.
// Creates two throwaway accounts and removes everything it made. Start the server with
// STRIPE_WEBHOOK_SECRET=whsec_local_e2e, then: node --env-file=.env.local tests/e2e.live.mjs http://localhost:3100
import { createHmac, randomBytes, randomUUID } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";

const site = process.argv[2] || "http://localhost:3100";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL, anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const admin = createClient(url, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const run = randomBytes(4).toString("hex");
const users = [], files = [], events = [], leadMail = `e2e-lead-${run}@example.test`;
let failures = 0;
async function check(name, fn) {
  try { const note = await fn(); console.log("PASS", name, note ? `- ${note}` : ""); }
  catch (e) { failures++; console.log("FAIL", name, "-", e.message.slice(0, 220)); }
}
const must = (cond, msg) => { if (!cond) throw new Error(msg); };
const ok = (r) => { if (r.error) throw new Error(r.error.message); return r.data; };

async function account(tag) {
  const email = `e2e-${tag}-${run}@example.test`, password = randomBytes(18).toString("base64url");
  const user = ok(await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: `E2E ${tag}` } })).user;
  users.push(user.id);
  const jar = new Map();
  const db = createServerClient(url, anon, { cookies: { getAll: () => [...jar].map(([name, value]) => ({ name, value })), setAll: (l) => l.forEach(({ name, value }) => (value ? jar.set(name, value) : jar.delete(name))) } });
  ok(await db.auth.signInWithPassword({ email, password }));
  const org = ok(await db.rpc("my_org"));
  const http = (path, init = {}) => fetch(site + path, { redirect: "manual", ...init, headers: { cookie: [...jar].map(([k, v]) => `${k}=${v}`).join("; "), ...init.headers } });
  const tool = async (name, body) => { const r = await http(`/api/tools/${name}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) }); return { status: r.status, body: await r.json() }; };
  return { id: user.id, email, password, db, org, http, tool };
}
async function webhook(object, type = "checkout.session.completed", sign = true) {
  const id = `evt_e2e_${randomUUID()}`; events.push(id);
  const body = JSON.stringify({ id, type, created: Math.floor(Date.now() / 1000), data: { object } });
  const t = Math.floor(Date.now() / 1000);
  const sig = sign ? createHmac("sha256", "whsec_local_e2e").update(`${t}.${body}`).digest("hex") : "0".repeat(64);
  return fetch(`${site}/api/stripe/webhook`, { method: "POST", headers: { "stripe-signature": `t=${t},v1=${sig}` }, body });
}
const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAb0lEQVR4nO3PAQkAAAyEwO9feoshgnABdLep8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3IPanc8OLTqLCDAAAAAElFTkSuQmCC";

try {
  let a, b;
  await check("sign-up creates a workspace and sign-in works", async () => { a = await account("a"); b = await account("b"); must(a.org && b.org && a.org !== b.org, "separate workspaces expected"); });
  if (!a || !b) throw new Error("Cannot continue without accounts");
  await check("welcome notification and free plan", async () => { const u = ok(await a.db.rpc("usage_summary")); const n = ok(await a.db.from("notifications").select("*")); must(u.plan === "free" && u.credits === 5 && n.length === 1, JSON.stringify(u)); });
  await check("wrong password is refused", async () => { const c = createClient(url, anon, { auth: { persistSession: false } }); must((await c.auth.signInWithPassword({ email: a.email, password: "not-the-password" })).error, "accepted"); });

  await check("protected pages load when signed in", async () => {
    const paths = ["/app", "/app/brands", "/app/library", "/app/ad-creatives", "/app/instant-ads", "/app/copy", "/app/social", "/app/photoshoots", "/app/images", "/app/videos", "/app/ugc", "/app/personas", "/app/utilities", "/app/scoring", "/app/insights", "/app/competitors", "/app/compliance", "/app/templates", "/app/notifications", "/app/billing", "/app/settings", "/app/invoices"];
    for (const p of paths) { const r = await a.http(p); must(r.status === 200, `${p} returned ${r.status}`); }
    return `${paths.length} pages`;
  });
  await check("protected pages redirect when signed out", async () => { const r = await fetch(`${site}/app/billing`, { redirect: "manual" }); must(r.status === 307 && r.headers.get("location").includes("/login"), String(r.status)); });

  let brand;
  await check("brand saved, free brand limit enforced", async () => { brand = ok(await a.db.from("brands").insert({ name: "E2E Fern", description: "Reusable bottles" }).select().single()); must((await a.db.from("brands").insert({ name: "second" })).error?.message.includes("Brand limit"), "limit not enforced"); });
  let path;
  await check("private image upload", async () => { path = `${a.org}/${randomUUID()}.png`; ok(await a.db.storage.from("assets").upload(path, Buffer.from(png.split(",")[1], "base64"), { contentType: "image/png" })); files.push(path); ok(await a.db.from("assets").insert({ path })); ok(await a.db.storage.from("assets").download(path)); });

  let creative;
  const cases = [["ad-creatives", { brief: "Reusable bottle that keeps drinks cold", count: 2, brandId: brand?.id }], ["copy", { product: "Bookkeeping for freelancers" }], ["instant-ads", { url: "https://example.com" }], ["competitors", { url: "https://example.com" }], ["personas", { business: "Neighbourhood bakery" }], ["social", { idea: "Weekend sourdough" }], ["ugc", { product: "Foldable desk lamp" }], ["video", { brief: "Cold brew subscription" }], ["compliance", { platform: "meta", headline: "Guaranteed results", text: "Try it today" }], ["scoring", { image: png }], ["localize", { headline: "Fresh daily", subheadline: "", cta: "Order", languages: "French" }], ["insight-summary", { metrics: '[{"name":"A","roas":3}]' }]];
  for (const [name, input] of cases) await check(`AI ${name} runs and is saved`, async () => { const r = await a.tool(name, input); must(r.status === 200, `${r.status} ${r.body.error}`); const row = ok(await a.db.from("creatives").select("id").eq("id", r.body.id).single()); creative ||= row.id; });
  await check("AI image reports a clear result", async () => { const r = await a.tool("image", { prompt: "A bottle on stone" }); if (r.status === 200) { files.push(r.body.output.path); return "generated"; } must(r.status === 422 && /quota/i.test(r.body.error), `${r.status} ${r.body.error}`); return "blocked by Gemini quota, as before"; });
  const pdf = () => { const body = "BT /F1 12 Tf 20 750 Td (INVOICE INV-7  Acme Media LLC  Date 2026-11-30) Tj 0 -20 Td (Ads  qty 2  unit 50.00  amount 100.00) Tj 0 -20 Td (Subtotal 100.00  Tax 10.00  Total USD 110.00) Tj ET"; return "data:application/pdf;base64," + Buffer.from(`%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj\n4 0 obj<</Length ${body.length}>>stream\n${body}\nendstream endobj\n5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF`).toString("base64"); };
  await check("AI invoice extraction reads a PDF", async () => { const r = await a.tool("invoice", { file: pdf(), name: "test.pdf" }); must(r.status === 200, `${r.status} ${r.body.error}`); const o = r.body.output; must(o.total === 110 && o.subtotal === 100 && /acme/i.test(o.vendor), JSON.stringify(o).slice(0, 200)); const row = ok(await a.db.from("creatives").select("input").eq("id", r.body.id).single()); must(!row.input.file, "file was stored in input"); });
  await check("private address scan refused", async () => { const r = await a.tool("competitors", { url: "http://127.0.0.1/" }); must(r.status === 422, String(r.status)); });

  await check("another workspace cannot read or change data", async () => {
    for (const t of ["brands", "creatives", "assets"]) must(ok(await b.db.from(t).select("id")).length === 0, `${t} leaked`);
    ok(await b.db.from("brands").update({ name: "hijack" }).eq("id", brand.id));
    must(ok(await a.db.from("brands").select("name").single()).name === "E2E Fern", "brand was changed");
    must((await b.db.storage.from("assets").download(path)).error, "file leaked");
    must((await b.db.rpc("consume_download", { p_creative: creative })).error, "foreign download allowed");
  });
  await check("users cannot upgrade themselves", async () => { must((await a.db.from("organizations").update({ plan: "pro" }).eq("id", a.org)).error, "plan writable"); must((await a.db.from("usage_events").delete().eq("org_id", a.org)).error, "usage deletable"); });

  await check("download credits: 5 free, re-download free, 6th refused", async () => {
    const ids = [];
    for (let i = 0; i < 6; i++) ids.push(ok(await a.db.from("creatives").insert({ tool: "banner", title: `b${i}` }).select("id").single()).id);
    for (const id of ids.slice(0, 5)) must(ok(await a.db.rpc("consume_download", { p_creative: id })) === true, "credit refused early");
    must(ok(await a.db.rpc("consume_download", { p_creative: ids[0] })) === true, "re-download charged");
    must(ok(await a.db.rpc("consume_download", { p_creative: ids[5] })) === false, "6th allowed");
  });
  await check("AI daily limit enforced", async () => { let n = 0; while (n < 30 && ok(await a.db.rpc("consume_ai"))) n++; const r = await a.tool("copy", { product: "anything" }); must(r.status === 429, String(r.status)); });

  await check("report saved and shared by link, then revoked", async () => {
    const token = randomUUID();
    const rep = ok(await a.db.from("ad_reports").insert({ name: `E2E report ${run}`, rows: [{ creative: "A", date: "2026-11-01", impressions: 100, clicks: 5, spend: 10, conversions: 1, revenue: 30 }], share_token: token }).select("id").single());
    const page = await fetch(`${site}/share/${token}`); must(page.status === 200 && (await page.text()).includes(`E2E report ${run}`), "share page failed");
    ok(await a.db.from("ad_reports").update({ share_token: null }).eq("id", rep.id));
    must((await fetch(`${site}/share/${token}`)).status === 404, "link still works");
  });
  await check("template saved", async () => { ok(await a.db.from("templates").insert({ name: "t", data: { layout: "Split" } })); });
  await check("profile and workspace settings update", async () => { ok(await a.db.from("profiles").update({ full_name: "Renamed" }).eq("id", a.id)); ok(await a.db.from("organizations").update({ name: "E2E space" }).eq("id", a.org)); ok(await a.db.from("notifications").update({ read: true }).eq("read", false)); });

  await check("forged webhook rejected", async () => { const r = await webhook({ payment_status: "paid", amount_subtotal: 9700, client_reference_id: a.org }, "checkout.session.completed", false); must(r.status === 400, String(r.status)); must(ok(await a.db.rpc("usage_summary")).plan === "free", "upgraded"); });
  await check("signed webhook (simulated) activates Plus", async () => { const r = await webhook({ payment_status: "paid", amount_subtotal: 5700, client_reference_id: a.org, customer: "cus_e2e", subscription: `sub_e2e_${run}` }); must(r.status === 200, `${r.status} ${await r.text()}`); const u = ok(await a.db.rpc("usage_summary")); must(u.plan === "plus" && u.credits === 100, JSON.stringify(u)); });
  await check("team invite joins the paid workspace", async () => { ok(await a.db.from("invites").insert({ org_id: a.org, email: b.email })); must(ok(await b.db.rpc("accept_invite")) === true, "not accepted"); must(ok(await b.db.rpc("my_org")) === a.org, "not moved"); must(ok(await b.db.from("brands").select("id")).length === 1, "brand not visible to teammate"); });
  await check("cancellation returns to Free", async () => { const r = await webhook({ id: `sub_e2e_${run}`, status: "canceled" }, "customer.subscription.deleted"); must(r.status === 200, String(r.status)); must(ok(await a.db.rpc("usage_summary")).plan === "free", "still paid"); });
  await check("email confirmation link activates a new account", async () => { const email = `e2e-c-${run}@example.test`; const link = ok(await admin.auth.admin.generateLink({ type: "signup", email, password: randomBytes(18).toString("base64url") })); users.push(link.user.id); const r = await fetch(`${site}/auth/confirm?type=signup&token_hash=${link.properties.hashed_token}`, { redirect: "manual" }); must(r.status === 307 && new URL(r.headers.get("location"), site).pathname === "/app" && r.headers.get("set-cookie"), `${r.status} ${r.headers.get("location")}`); });
  await check("checkout sends signed-in users to Stripe", async () => { const r = await a.http("/checkout?plan=starter"); must(r.status === 307 && r.headers.get("location").startsWith("https://buy.stripe.com/"), `${r.status} ${r.headers.get("location")}`); const o = await fetch(`${site}/checkout?plan=pro`, { redirect: "manual" }); must(o.headers.get("location").includes("/signup"), "visitor not sent to sign up"); });
  await check("sign-out ends access", async () => { ok(await a.db.auth.signOut()); const r = await a.http("/app"); must(r.status === 307, String(r.status)); });
} finally {
  await check("cleanup of test accounts and data", async () => {
    if (files.length) ok(await admin.storage.from("assets").remove(files));
    if (events.length) ok(await admin.from("stripe_events").delete().in("id", events));
    ok(await admin.from("leads").delete().eq("email", leadMail));
    for (const id of users) ok(await admin.auth.admin.deleteUser(id));
    const left = ok(await admin.from("organizations").select("id").in("owner_id", users.length ? users : [randomUUID()]));
    must(left.length === 0, "workspaces remain");
    return `${users.length} accounts removed`;
  });
  console.log(failures ? `${failures} FAILED` : "ALL PASSED");
  process.exitCode = failures ? 1 : 0;
}
