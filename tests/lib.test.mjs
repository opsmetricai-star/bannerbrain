import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { checkCopy } from "../src/lib/compliance.ts";
import { analyse, parseCsv, sampleCsv } from "../src/lib/metrics.ts";
import { readPage } from "../src/lib/safe-fetch.ts";
import { planForAmount, verifySignature } from "../src/lib/stripe.ts";

test("metrics are computed exactly and fatigue is flagged", () => {
  const a = analyse(parseCsv(sampleCsv()));
  assert.equal(a.total.impressions, 120000);
  assert.equal(a.total.spend, 1200);
  assert.equal(a.total.roas, 4800 / 1200);
  assert.equal(a.creatives.find((c) => c.name === "Discount banner").fatigued, true);
  assert.throws(() => parseCsv("creative,date\na,2026-01-01"), /Missing columns/);
});
test("compliance rules", () => {
  const f = checkCopy("google", "Guaranteed results!", "50% off");
  assert.ok(f.some((x) => x.level === "fail" && x.rule === "Unprovable claims"));
  assert.ok(f.some((x) => x.level !== "pass" && x.rule === "Offer terms"));
});
test("url scanning refuses private addresses", async () => {
  for (const u of ["http://127.0.0.1/", "http://169.254.169.254/", "http://[::1]/", "http://[::ffff:10.0.0.1]/", "http://localhost/", "file:///etc/passwd", "http://2130706433/"])
    await assert.rejects(readPage(u), /public|reachable/i, u);
});
test("stripe signature and plan mapping", () => {
  const body = "{}", t = Math.floor(Date.now() / 1000);
  const sig = createHmac("sha256", "whsec_test").update(`${t}.${body}`).digest("hex");
  assert.equal(verifySignature(body, `t=${t},v1=${sig}`, "whsec_test"), true);
  assert.equal(verifySignature(body + " ", `t=${t},v1=${sig}`, "whsec_test"), false);
  assert.equal(verifySignature(body, `t=${t - 4000},v1=${sig}`, "whsec_test"), false);
  assert.deepEqual([4700, 5700, 9700, 1].map(planForAmount), ["starter", "plus", "pro", null]);
});
