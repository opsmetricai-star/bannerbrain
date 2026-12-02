"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { Empty, FilePick, fileToDataUrl, Note, saveBlob, Spinner, Title, useDownload, useTool } from "./ui";

type Item = { id: string; title: string; output: { path: string } };
const presets = { image: ["Flat lay on linen, soft morning light", "Bold studio colour backdrop", "Cosy lifestyle scene with plants"], photoshoot: ["White marble surface, soft window light", "Warm wooden desk with a houseplant", "Seamless white e-commerce backdrop"], fashion: ["Editorial street style, golden hour", "Clean studio catalogue, neutral grey", "Outdoor activewear campaign in a park"] };

function Preview({ item }: { item: Item }) {
  const [src, setSrc] = useState("");
  const [err, setErr] = useState("");
  const download = useDownload();
  useEffect(() => { supabase().storage.from("assets").createSignedUrl(item.output.path, 3600).then(({ data }) => setSrc(data?.signedUrl || "")); }, [item.output.path]);
  async function save() {
    const problem = await download(item.id); if (problem) return setErr(problem);
    const { data } = await supabase().storage.from("assets").download(item.output.path);
    if (data) saveBlob(data, item.output.path.split("/").pop()!);
  }
  return <figure className="panel !p-3">{src ? <img src={src} alt={item.title} className="w-full rounded-lg" /> : <div className="aspect-square animate-pulse rounded-lg bg-page" />}<figcaption className="mt-2 flex items-center justify-between gap-2"><span className="truncate text-xs text-muted">{item.title}</span><button className="btn btn-soft !px-3 !py-1.5 text-xs" onClick={save}>Download</button></figcaption><Note text={err} /></figure>;
}

export function ImageTool({ initial, title, text }: { initial: "image" | "photoshoot"; title: string; text: string }) {
  const q = useSearchParams();
  const [mode, setMode] = useState<"image" | "photoshoot" | "fashion">(q.get("mode") === "fashion" ? "fashion" : initial);
  const [ref, setRef] = useState("");
  const [prompt, setPrompt] = useState("");
  const [items, setItems] = useState<Item[]>([]);
  const { run, busy, error, setError } = useTool();
  const load = () => supabase().from("creatives").select("id,title,output").eq("tool", "image").order("created_at", { ascending: false }).limit(9).then(({ data }) => setItems((data as Item[]) || []));
  useEffect(() => { load(); }, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (mode !== "image" && !ref) return setError("Upload a product or garment photo first.");
    const r = await run("image", { prompt, mode, aspect: new FormData(e.currentTarget).get("aspect"), image: ref });
    if (r) load();
  }
  return (
    <>
      <Title title={title} text={text} />
      <p className="mb-4 rounded-lg bg-amber-50 p-3 text-amber-800">AI image generation needs image-model quota on the connected Gemini key. If it is unavailable you will see an error and nothing is downloaded or charged.</p>
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <form onSubmit={submit} className="panel space-y-3 self-start">
          {initial === "photoshoot" && <label className="block"><span className="label">Shoot type</span><select className="input" value={mode} onChange={(e) => setMode(e.target.value as "photoshoot")}><option value="photoshoot">Product photoshoot</option><option value="fashion">Fashion photoshoot</option></select></label>}
          <FilePick label={mode === "image" ? "Reference image (optional)" : "Product photo"} onPick={async (f) => setRef(await fileToDataUrl(f))} />
          {ref && <img src={ref} alt="Reference" className="max-h-40 rounded-lg" />}
          <label className="block"><span className="label">Scene description</span><textarea className="input" rows={4} required minLength={3} maxLength={2000} value={prompt} onChange={(e) => setPrompt(e.target.value)} /></label>
          <div className="flex flex-wrap gap-1.5">{presets[mode].map((p) => <button type="button" key={p} className="cursor-pointer rounded bg-page px-2 py-1 text-xs" onClick={() => setPrompt(p)}>{p}</button>)}</div>
          <label className="block"><span className="label">Aspect ratio</span><select name="aspect" className="input">{["1:1", "4:5", "9:16", "16:9"].map((a) => <option key={a}>{a}</option>)}</select></label>
          <button className="btn btn-primary w-full" disabled={busy}>Generate</button>
        </form>
        <div className="min-w-0"><Note text={error} />{busy && <Spinner label="Rendering image…" />}{!busy && items.length === 0 && <Empty>Generated images will appear here.</Empty>}<div className="mt-3 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{items.map((i) => <Preview key={i.id} item={i} />)}</div></div>
      </div>
    </>
  );
}
