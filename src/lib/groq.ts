import { extractText, getDocumentProxy } from "unpdf";
import type { ImagePart } from "./ai.ts";
import { UserError } from "./safe-fetch.ts";

const URL = "https://api.groq.com/openai/v1/chat/completions";

/** Groq accepts text and images, so PDFs are converted to text first. */
async function pdfText(p: ImagePart) {
  const doc = await getDocumentProxy(new Uint8Array(Buffer.from(p.data, "base64"))).catch(() => { throw new UserError("That PDF could not be opened."); });
  if (doc.numPages > 10) throw new UserError("Upload a PDF of 10 pages or fewer.");
  const { text } = await extractText(doc, { mergePages: true });
  if (text.trim().length < 20) throw new UserError("This PDF contains no readable text. Upload a PNG or JPEG scan instead.");
  return text.slice(0, 20000);
}

export async function groqJson(system: string, prompt: string, schema: unknown, files: ImagePart[]) {
  const images = files.filter((f) => f.mimeType.startsWith("image/"));
  let text = prompt;
  for (const f of files) if (f.mimeType === "application/pdf") text += `\n<document>\n${await pdfText(f)}\n</document>`;
  text += `\nReply with one JSON object that matches this JSON Schema:\n${JSON.stringify(schema)}`;
  const models = images.length
    ? [process.env.GROQ_VISION_MODEL || "qwen/qwen3.8-27b"]
    : (process.env.GROQ_TEXT_MODELS || "openai/gpt-oss-120b,openai/gpt-oss-20b,qwen/qwen3.8-27b").split(",");
  const content = images.length ? [{ type: "text", text }, ...images.map((i) => ({ type: "image_url", image_url: { url: `data:${i.mimeType};base64,${i.data}` } }))] : text;
  return models.map((m) => ({
    model: m.trim(),
    run: async () => {
      const res = await fetch(URL, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${process.env.GROQ_API_KEY}` }, signal: AbortSignal.timeout(55000), body: JSON.stringify({ model: m.trim(), messages: [{ role: "system", content: system }, { role: "user", content }], response_format: { type: "json_object" } }) });
      const json = await res.json().catch(() => ({}));
      return { status: res.status, error: json?.error?.message as string | undefined, text: json?.choices?.[0]?.message?.content as string | undefined };
    },
  }));
}
