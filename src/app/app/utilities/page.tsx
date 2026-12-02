"use client";
import { useState } from "react";
import { FilePick, fileToDataUrl, loadImage, Note, Title, useDownload, useTool } from "@/components/app/ui";
import { sizes } from "@/lib/banner";
import { imageGeneration } from "@/lib/features";
import { removeBackground, sharpen } from "@/lib/image-ops";
import { supabase } from "@/lib/supabase/client";

type Op = "remove" | "upscale" | "resize" | "enhance";
const ops: [Op, string, string][] = [["remove", "Background Remover", "Plain backdrops, runs in your browser. Free."], ["upscale", "Image Upscaler", "2× or 3× resample with sharpening. Free."], ["resize", "Placement Resizer", "Crop to any ad size. Free."], ["enhance", "Face Enhancer", "AI enhancement. Needs image-model quota."]];

export default function Utilities() {
  const [op, setOp] = useState<Op>("remove");
  const [file, setFile] = useState<File | null>(null);
  const [out, setOut] = useState("");
  const [value, setValue] = useState(40);
  const [factor, setFactor] = useState(2);
  const [size, setSize] = useState<keyof typeof sizes>("Square 1080×1080");
  const [busy, setBusy] = useState(false);
  const ai = useTool();
  const download = useDownload();
  const [aiId, setAiId] = useState("");

  async function apply() {
    if (!file) return ai.setError("Choose an image first.");
    ai.setError(""); setBusy(true); setOut(""); setAiId("");
    try {
      if (op === "enhance") {
        const r = await ai.run<{ path: string }>("image", { prompt: "Improve sharpness and lighting.", mode: "enhance", image: await fileToDataUrl(file) });
        if (r) { const { data } = await supabase().storage.from("assets").createSignedUrl(r.output.path, 3600); setOut(data?.signedUrl || ""); setAiId(r.id); }
        return;
      }
      const img = await loadImage(URL.createObjectURL(file));
      const c = document.createElement("canvas");
      if (op === "resize") {
        [c.width, c.height] = sizes[size];
        const k = Math.max(c.width / img.width, c.height / img.height);
        c.getContext("2d")!.drawImage(img, (c.width - img.width * k) / 2, (c.height - img.height * k) / 2, img.width * k, img.height * k);
      } else {
        const limit = op === "upscale" ? 4096 / factor : 2000;
        const k = Math.min(1, limit / Math.max(img.width, img.height)), m = op === "upscale" ? factor : 1;
        c.width = Math.round(img.width * k * m); c.height = Math.round(img.height * k * m);
        const g = c.getContext("2d")!; g.imageSmoothingQuality = "high"; g.drawImage(img, 0, 0, c.width, c.height);
        const d = g.getImageData(0, 0, c.width, c.height);
        if (op === "remove") removeBackground(d.data, c.width, c.height, value); else d.data.set(sharpen(d.data, c.width, c.height, 0.25));
        g.putImageData(d, 0, 0);
      }
      setOut(c.toDataURL("image/png"));
    } catch (e) { ai.setError((e as Error).message); }
    finally { setBusy(false); }
  }
  async function save() {
    if (aiId) { const p = await download(aiId); if (p) return ai.setError(p); }
    const a = document.createElement("a"); a.href = aiId ? URL.createObjectURL(await (await fetch(out)).blob()) : out; a.download = `bannerbrain-${op}.png`; a.click();
  }
  return (
    <>
      <Title title="Creative Utility Suite" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{ops.filter(([id]) => imageGeneration || id !== "enhance").map(([id, t, d]) => <button key={id} onClick={() => { setOp(id); setOut(""); }} className={`panel cursor-pointer text-left ${op === id ? "!border-brand ring-2 ring-brand-soft" : ""}`}><b className="font-display text-lg">{t}</b><span className="mt-1 block text-xs text-muted">{d}</span></button>)}</div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[320px_1fr]">
        <div className="panel space-y-3 self-start">
          <FilePick label="Image" onPick={(f) => { setFile(f); setOut(""); }} />
          {op === "remove" && <label className="block"><span className="label">Tolerance: {value}</span><input type="range" min={5} max={150} value={value} onChange={(e) => setValue(Number(e.target.value))} className="w-full accent-brand" /></label>}
          {op === "upscale" && <label className="block"><span className="label">Scale</span><select className="input" value={factor} onChange={(e) => setFactor(Number(e.target.value))}><option value={2}>2×</option><option value={3}>3×</option></select></label>}
          {op === "resize" && <label className="block"><span className="label">Placement</span><select className="input" value={size} onChange={(e) => setSize(e.target.value as keyof typeof sizes)}>{Object.keys(sizes).map((s) => <option key={s}>{s}</option>)}</select></label>}
          <button className="btn btn-primary w-full" onClick={apply} disabled={busy || ai.busy}>{busy || ai.busy ? "Processing…" : "Apply"}</button>
        </div>
        <div className="panel grid min-h-80 place-items-center"><div className="w-full text-center"><Note text={ai.error} />{out ? <><img src={out} alt="Result" className="checker mx-auto max-h-[520px] rounded-lg" /><button className="btn btn-primary mt-4" onClick={save}>Download PNG</button></> : <p className="text-muted">The result appears here.</p>}</div></div>
      </div>
    </>
  );
}
