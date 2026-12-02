// Offline check of the Groq request: PDF text extraction, image routing and response validation.
import { test } from "node:test";
import assert from "node:assert/strict";
import { tools } from "../src/lib/tools.ts";

const body = "BT /F1 12 Tf 20 750 Td (INVOICE INV-7 Acme Media LLC total USD 110.00) Tj ET";
const pdf = "data:application/pdf;base64," + Buffer.from(`%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj\n4 0 obj<</Length ${body.length}>>stream\n${body}\nendstream endobj\n5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\ntrailer<</Root 1 0 R>>\n%%EOF`).toString("base64");

test("groq: invoice PDF is sent as text and the reply is validated", async () => {
  process.env.GROQ_API_KEY = "test";
  const invoice = { vendor: "Acme", invoiceNumber: "INV-7", issueDate: "2026-11-30", dueDate: "", currency: "USD", lines: [], subtotal: 100, tax: 10, total: 110 };
  const sent = [];
  const real = globalThis.fetch;
  globalThis.fetch = async (_u, init) => { sent.push(JSON.parse(init.body)); return new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify(invoice) } }] })); };
  try {
    const r = await tools.invoice.run(tools.invoice.schema.parse({ file: pdf }), null);
    assert.equal(r.output.total, 110);
    assert.match(sent[0].messages[1].content, /Acme Media LLC/);
    await tools.invoice.run(tools.invoice.schema.parse({ file: "data:image/png;base64,iVBORw0KGgo=" }), null);
    assert.equal(sent[1].model, "qwen/qwen3.8-27b");
    assert.equal(sent[1].messages[1].content[1].type, "image_url");
  } finally { globalThis.fetch = real; delete process.env.GROQ_API_KEY; }
});
