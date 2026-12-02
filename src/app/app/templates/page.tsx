"use client";
import { Icon } from "@/components/Icon";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useWorkspace } from "@/components/app/Shell";
import { Banner, uploadAsset } from "@/components/app/Studio";
import { Empty, FilePick, Note, Title, useTool } from "@/components/app/ui";
import { layouts, sizes, type Design, type SizeName } from "@/lib/banner";
import { supabase } from "@/lib/supabase/client";

type Tpl = { id: string; name: string; data: Pick<Design, "layout" | "size" | "primary" | "secondary" | "cta"> };

export default function Templates() {
  const { brand, orgId } = useWorkspace();
  const [list, setList] = useState<Tpl[]>([]);
  const [tpl, setTpl] = useState<Tpl["data"]>({ layout: "Split", size: "Square 1080×1080", primary: "#ef2b70", secondary: "#0f082b", cta: "Shop now" });
  const [headlines, setHeadlines] = useState("Fresh stock just landed\nMade to last longer");
  const [images, setImages] = useState<string[]>([]);
  const [grid, setGrid] = useState<Design[]>([]);
  const [msg, setMsg] = useState("");
  const [languages, setLanguages] = useState("French, Spanish");
  const { run, busy, error, setError } = useTool();
  const load = () => supabase().from("templates").select("*").order("created_at", { ascending: false }).then(({ data }) => setList((data as Tpl[]) || []));
  useEffect(() => { load(); }, []);
  useEffect(() => { if (brand) setTpl((t) => ({ ...t, primary: brand.primary_color, secondary: brand.secondary_color })); }, [brand]);

  const lines = () => headlines.split("\n").map((s) => s.trim()).filter(Boolean).slice(0, 8);
  const make = (headline: string, subheadline = "", cta = tpl.cta, imagePath?: string): Design => ({ ...tpl, headline, subheadline, cta, imagePath, brandName: brand?.name || "", logoPath: brand?.logo_path || undefined });
  const batch = () => setGrid(lines().flatMap((h) => (images.length ? images : [undefined]).map((img) => make(h, brand?.audience ? `Made for ${brand.audience}`.slice(0, 90) : "", tpl.cta, img))).slice(0, 24));
  async function localize() {
    const h = lines()[0]; if (!h) return setError("Add a headline first.");
    const r = await run<{ translations: { headline: string; subheadline: string; cta: string }[] }>("localize", { headline: h, subheadline: "", cta: tpl.cta, languages });
    if (r) setGrid(r.output.translations.map((t) => make(t.headline, t.subheadline, t.cta, images[0])));
  }
  async function saveTemplate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form = e.currentTarget;
    const r = await supabase().from("templates").insert({ name: String(new FormData(form).get("name")).slice(0, 80), data: tpl });
    if (r.error) return setError(r.error.message);
    form.reset(); load();
  }
  async function keep(d: Design) {
    const r = await supabase().from("creatives").insert({ tool: "banner", title: d.headline.slice(0, 80), output: { design: d }, brand_id: brand?.id ?? null }).select("id").single();
    if (r.error) return setError(r.error.message);
    setMsg(r.data.id);
  }
  return (
    <>
      <Title title="Custom Templates" text="Save a layout, then cross headlines with images or translate it." />
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <div className="space-y-4">
          <div className="panel space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <label><span className="label">Layout</span><select className="input" value={tpl.layout} onChange={(e) => setTpl({ ...tpl, layout: e.target.value as Design["layout"] })}>{layouts.map((l) => <option key={l}>{l}</option>)}</select></label>
              <label><span className="label">Size</span><select className="input" value={tpl.size} onChange={(e) => setTpl({ ...tpl, size: e.target.value as SizeName })}>{Object.keys(sizes).map((l) => <option key={l}>{l}</option>)}</select></label>
              <label><span className="label">Accent</span><input type="color" className="input !h-11 !p-1" value={tpl.primary} onChange={(e) => setTpl({ ...tpl, primary: e.target.value })} /></label>
              <label><span className="label">Dark</span><input type="color" className="input !h-11 !p-1" value={tpl.secondary} onChange={(e) => setTpl({ ...tpl, secondary: e.target.value })} /></label>
            </div>
            <label className="block"><span className="label">Button text</span><input className="input" value={tpl.cta} onChange={(e) => setTpl({ ...tpl, cta: e.target.value })} /></label>
            <form onSubmit={saveTemplate} className="flex gap-2"><input name="name" required placeholder="Template name" className="input" /><button className="btn btn-soft !px-4">Save</button></form>
          </div>
          {list.length > 0 && <div className="panel">{list.map((t) => <div key={t.id} className="flex justify-between gap-2 py-1.5"><button className="cursor-pointer truncate hover:text-brand" onClick={() => setTpl(t.data)}>{t.name}</button><button aria-label={`Delete ${t.name}`} className="cursor-pointer text-red-700" onClick={async () => { if (confirm("Delete this template?")) { await supabase().from("templates").delete().eq("id", t.id); load(); } }}><Icon name="close" /></button></div>)}</div>}
          <div className="panel space-y-3">
            <label className="block"><span className="label">Headlines (one per line)</span><textarea rows={4} className="input" value={headlines} onChange={(e) => setHeadlines(e.target.value)} /></label>
            <FilePick label={`Images (${images.length} added)`} onPick={async (f) => { try { const p = await uploadAsset(orgId, f, f.name); setImages((i) => [...i, p].slice(-4)); } catch (e) { setError((e as Error).message); } }} />
            <button className="btn btn-primary w-full" onClick={batch}>Build variant grid</button>
            <label className="block"><span className="label">Translate first headline into</span><input className="input" value={languages} onChange={(e) => setLanguages(e.target.value)} /></label>
            <button className="btn btn-soft w-full" onClick={localize} disabled={busy}>{busy ? "Translating…" : "Localize with AI"}</button>
          </div>
        </div>
        <div className="min-w-0">
          <Note text={error} />
          {msg && <p className="mb-3 rounded-lg bg-brand-soft p-3 text-brand">Saved. <Link className="underline" href={`/app/ad-creatives?id=${msg}`}>Open in studio to download</Link></p>}
          {grid.length === 0 ? <Empty>Variants appear here.</Empty> : <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{grid.map((d, i) => <div key={i} className="panel !p-2"><Banner d={d} /><button className="btn btn-soft mt-2 w-full !py-2" onClick={() => keep(d)}>Save to library</button></div>)}</div>}
        </div>
      </div>
    </>
  );
}
