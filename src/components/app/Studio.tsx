"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { drawBanner, layouts, sizes, type Design, type SizeName } from "@/lib/banner";
import { supabase } from "@/lib/supabase/client";
import { useWorkspace } from "./Shell";
import { Empty, FilePick, fileToDataUrl, loadImage, Note, saveBlob, Spinner, Title, useDownload, useTool } from "./ui";

export type Concept = { angle: string; headline: string; subheadline: string; cta: string; imagePrompt?: string };

export function useStorageImage(path?: string | null) {
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  useEffect(() => {
    let live = true; setImg(null);
    if (path) supabase().storage.from("assets").download(path).then(async ({ data }) => { if (data) { const i = await loadImage(URL.createObjectURL(data)); if (live) setImg(i); } });
    return () => { live = false; };
  }, [path]);
  return img;
}

export async function uploadAsset(orgId: string, file: Blob, name: string, keepAlpha = false) {
  const type = keepAlpha ? "image/png" : "image/jpeg";
  const blob = await (await fetch(await fileToDataUrl(file, 1600, type))).blob();
  const path = `${orgId}/${crypto.randomUUID()}.${keepAlpha ? "png" : "jpg"}`;
  const sb = supabase();
  const up = await sb.storage.from("assets").upload(path, blob, { contentType: type });
  if (up.error) throw new Error(up.error.message);
  const row = await sb.from("assets").insert({ path, name: name.slice(0, 100) });
  if (row.error) throw new Error(row.error.message);
  return path;
}

export function Banner({ d, className = "", canvasRef }: { d: Design; className?: string; canvasRef?: React.RefObject<HTMLCanvasElement | null> }) {
  const own = useRef<HTMLCanvasElement>(null);
  const ref = canvasRef || own;
  const img = useStorageImage(d.imagePath), logo = useStorageImage(d.logoPath);
  useEffect(() => { const paint = () => ref.current && drawBanner(ref.current, d, img, logo); paint(); document.fonts.load("700 40px \"Cal Sans\"").then(paint, paint); }, [d, img, logo, ref]);
  return <canvas ref={ref} className={`h-auto w-full rounded-lg ${className}`} aria-label={`Banner preview: ${d.headline}`} />;
}

export function Studio() {
  const q = useSearchParams();
  const { brand, orgId, refresh } = useWorkspace();
  const { run, busy, error, setError } = useTool();
  const download = useDownload();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [concepts, setConcepts] = useState<Concept[]>([]);
  const [design, setDesign] = useState<Design | null>(null);
  const [savedId, setSavedId] = useState("");
  const [dirty, setDirty] = useState(true);
  const [ok, setOk] = useState("");

  const base = (c: Concept): Design => ({ headline: c.headline, subheadline: c.subheadline, cta: c.cta, layout: "Split", size: "Square 1080×1080", primary: brand?.primary_color || "#0f9f5f", secondary: brand?.secondary_color || "#07231a", brandName: brand?.name || "", logoPath: brand?.logo_path || undefined, imagePath: design?.imagePath });
  const open = (c: Concept, i: number) => { setDesign({ ...base(c), layout: layouts[i % layouts.length] }); setSavedId(""); setDirty(true); setOk(""); };

  useEffect(() => {
    const id = q.get("id");
    if (id) supabase().from("creatives").select("*").eq("id", id).single().then(({ data }) => {
      if (!data) return setError("That creative was not found.");
      if (data.output.design) { setDesign(data.output.design); setSavedId(id); setDirty(false); }
      else if (data.output.concepts) setConcepts(data.output.concepts);
    });
    else if (q.get("headline")) setDesign(base({ angle: "", headline: q.get("headline")!, subheadline: q.get("sub") || "", cta: q.get("cta") || "Learn more" }));
  }, [q]); // eslint-disable-line react-hooks/exhaustive-deps

  async function generate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = await run<{ concepts: Concept[] }>("ad-creatives", Object.fromEntries(new FormData(e.currentTarget)));
    if (r) { setConcepts(r.output.concepts); setDesign(null); }
  }
  const set = (patch: Partial<Design>) => { setDesign((d) => d && { ...d, ...patch }); setDirty(true); setOk(""); };

  async function save() {
    if (!design) return "";
    if (savedId && !dirty) return savedId;
    const sb = supabase();
    const row = { title: design.headline.slice(0, 80) || "Banner", output: { design } };
    const r = savedId ? await sb.from("creatives").update(row).eq("id", savedId).select("id").single() : await sb.from("creatives").insert({ ...row, tool: "banner", brand_id: brand?.id ?? null }).select("id").single();
    if (r.error) { setError(r.error.message); return ""; }
    setSavedId(r.data.id); setDirty(false); return r.data.id as string;
  }
  async function exportPng() {
    setError("");
    const id = await save(); if (!id) return;
    const problem = await download(id); if (problem) return setError(problem);
    canvas.current!.toBlob((b) => b && saveBlob(b, `bannerbrain-${id.slice(0, 8)}.png`));
    setOk("Downloaded.");
  }

  return (
    <>
      <Title title="Ad Creatives" text="Brief once, choose a concept, fine-tune and download." />
      <form onSubmit={generate} className="panel grid gap-4 md:grid-cols-[1fr_130px_130px_auto] md:items-end">
        <label><span className="label">Brief</span><input name="brief" required minLength={3} maxLength={2000} defaultValue={q.get("brief") || ""} className="input" placeholder="Product, offer and the reason to act" /></label>
        <label><span className="label">Language</span><input name="language" defaultValue="English" className="input" /></label>
        <label><span className="label">Concepts</span><select name="count" defaultValue="4" className="input">{[2, 4, 6, 8].map((n) => <option key={n}>{n}</option>)}</select></label>
        <button className="btn btn-primary !py-2.5" disabled={busy}>✦ Generate</button>
      </form>
      <Note text={error} />
      {busy && <div className="mt-6"><Spinner label="Writing concepts…" /></div>}
      {concepts.length > 0 && <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{concepts.map((c, i) => <button key={i} onClick={() => open(c, i)} className="panel cursor-pointer !p-2 text-left hover:border-brand"><Banner d={{ ...base(c), layout: layouts[i % layouts.length] }} /><p className="mt-2 px-1 text-xs font-semibold text-brand">{c.angle}</p><p className="px-1 text-xs text-muted">Edit this concept →</p></button>)}</div>}
      {design ? (
        <div className="mt-8 grid gap-6 lg:grid-cols-[340px_1fr]">
          <div className="panel space-y-3">
            {(["headline", "subheadline", "cta", "brandName"] as const).map((k) => <label key={k} className="block"><span className="label capitalize">{k === "cta" ? "Button text" : k === "brandName" ? "Brand label" : k}</span><input className="input" maxLength={140} value={design[k]} onChange={(e) => set({ [k]: e.target.value })} /></label>)}
            <div className="grid grid-cols-2 gap-3">
              <label><span className="label">Layout</span><select className="input" value={design.layout} onChange={(e) => set({ layout: e.target.value as Design["layout"] })}>{layouts.map((l) => <option key={l}>{l}</option>)}</select></label>
              <label><span className="label">Size</span><select className="input" value={design.size} onChange={(e) => set({ size: e.target.value as SizeName })}>{Object.keys(sizes).map((l) => <option key={l}>{l}</option>)}</select></label>
              <label><span className="label">Accent</span><input type="color" className="input !h-11 !p-1" value={design.primary} onChange={(e) => set({ primary: e.target.value })} /></label>
              <label><span className="label">Dark</span><input type="color" className="input !h-11 !p-1" value={design.secondary} onChange={(e) => set({ secondary: e.target.value })} /></label>
            </div>
            <FilePick label="Product image" onPick={async (f) => { try { set({ imagePath: await uploadAsset(orgId, f, f.name) }); refresh(); } catch (e) { setError((e as Error).message); } }} />
            <div className="flex flex-wrap gap-2 pt-2"><button className="btn btn-primary" onClick={exportPng}>Download PNG</button><button className="btn btn-soft" onClick={async () => { if (await save()) setOk("Saved to your library."); }}>Save</button></div>
            <p className="text-xs text-muted">A download uses 1 credit. Unchanged designs re-download free.</p>
            <Note ok text={ok} />
          </div>
          <div className="panel grid place-items-center bg-page"><div className="w-full" style={{ maxWidth: Math.min(640, (620 * sizes[design.size][0]) / sizes[design.size][1]) }}><Banner d={design} canvasRef={canvas} /></div></div>
        </div>
      ) : !busy && concepts.length === 0 && <div className="mt-6"><Empty><p>Describe your offer above to generate concepts.</p></Empty></div>}
    </>
  );
}
