"use client";
import { useEffect, useRef, useState } from "react";
import { uploadAsset, useStorageImage } from "@/components/app/Studio";
import { useWorkspace } from "@/components/app/Shell";
import { FilePick, Note, saveBlob, Title, useDownload, useTool } from "@/components/app/ui";
import { drawBanner, sizes, type Design, type SizeName } from "@/lib/banner";
import { supabase } from "@/lib/supabase/client";

type Beat = { caption: string; sub: string };
const motions = ["Slow zoom", "Drift", "Pop in"] as const;

export default function Videos() {
  const { brand, orgId } = useWorkspace();
  const { run, busy, error, setError } = useTool();
  const download = useDownload();
  const [beats, setBeats] = useState<Beat[]>([{ caption: "Launch faster", sub: "Campaign creative in minutes" }, { caption: "Spend smarter", sub: "Score every concept first" }, { caption: "Scale what works", sub: "Act on verified results" }]);
  const [cta, setCta] = useState("Shop now");
  const [size, setSize] = useState<SizeName>("Story 1080×1920");
  const [motion, setMotion] = useState<(typeof motions)[number]>("Slow zoom");
  const [seconds, setSeconds] = useState(9);
  const [imagePath, setImagePath] = useState("");
  const [savedId, setSavedId] = useState("");
  const [recording, setRecording] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const img = useStorageImage(imagePath), logo = useStorageImage(brand?.logo_path);
  const start = useRef(0);

  useEffect(() => { setSavedId(""); start.current = performance.now(); }, [beats, cta, size, motion, seconds, imagePath, brand]);
  useEffect(() => {
    let raf = 0;
    const tick = (now: number) => {
      const t = (Math.max(0, now - start.current) / 1000) % seconds;
      const span = seconds / beats.length, i = Math.min(beats.length - 1, Math.floor(t / span)), p = (t - i * span) / span;
      const d: Design = { headline: beats[i].caption, subheadline: beats[i].sub, cta: i === beats.length - 1 ? cta : "", layout: "Overlay", size, primary: brand?.primary_color || "#ef2b70", secondary: brand?.secondary_color || "#0f082b", brandName: brand?.name || "" };
      const zoom = motion === "Slow zoom" ? 1 + (t / seconds) * 0.18 : motion === "Pop in" ? 1.12 - Math.min(1, p * 4) * 0.1 : 1.1;
      if (canvas.current) drawBanner(canvas.current, d, img, logo, { zoom, reveal: Math.min(1, p * 4), dx: motion === "Drift" ? Math.sin((t / seconds) * Math.PI * 2) * 4 : 0 });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [beats, cta, size, motion, seconds, img, logo, brand]);

  async function write(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const r = await run<{ beats: Beat[]; cta: string }>("video", Object.fromEntries(new FormData(e.currentTarget)));
    if (r && r.output.beats.length) { setBeats(r.output.beats.slice(0, 4)); setCta(r.output.cta); }
  }
  async function exportVideo() {
    setError("");
    if (typeof MediaRecorder === "undefined" || !MediaRecorder.isTypeSupported("video/webm")) return setError("This browser cannot record WebM video. Try Chrome, Edge or Firefox.");
    let id = savedId;
    if (!id) {
      const r = await supabase().from("creatives").insert({ tool: "motion", title: beats[0].caption, output: { beats, cta, size, motion, seconds, imagePath }, brand_id: brand?.id ?? null }).select("id").single();
      if (r.error) return setError(r.error.message);
      id = r.data.id; setSavedId(id);
    }
    const problem = await download(id); if (problem) return setError(problem);
    setRecording(true);
    start.current = performance.now();
    const rec = new MediaRecorder(canvas.current!.captureStream(30), { mimeType: "video/webm", videoBitsPerSecond: 6_000_000 });
    const chunks: Blob[] = [];
    rec.ondataavailable = (e) => chunks.push(e.data);
    rec.onstop = () => { saveBlob(new Blob(chunks, { type: "video/webm" }), "bannerbrain-video.webm"); setRecording(false); };
    rec.start();
    setTimeout(() => rec.stop(), seconds * 1000);
  }

  return (
    <>
      <Title title="Video Studio" text="Motion ads composed from your photo, AI captions and brand colors." />
      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <form onSubmit={write} className="panel grid gap-3 sm:grid-cols-[1fr_120px_auto] sm:items-end"><label><span className="label">Brief</span><input name="brief" required minLength={3} className="input" /></label><label><span className="label">Language</span><input name="language" defaultValue="English" className="input" /></label><button className="btn btn-primary !py-2.5" disabled={busy}>{busy ? "Writing…" : "Write captions"}</button></form>
          <Note text={error} />
          <div className="panel space-y-3">
            <FilePick label="Product or fashion photo" onPick={async (f) => { try { setImagePath(await uploadAsset(orgId, f, f.name)); } catch (e) { setError((e as Error).message); } }} />
            {beats.map((b, i) => <div key={i} className="grid gap-2 sm:grid-cols-2">{(["caption", "sub"] as const).map((k) => <input key={k} aria-label={`Scene ${i + 1} ${k}`} className="input" maxLength={80} value={b[k]} onChange={(e) => setBeats(beats.map((x, j) => (j === i ? { ...x, [k]: e.target.value } : x)))} />)}</div>)}
            <div className="grid gap-3 sm:grid-cols-4">
              <label><span className="label">Button</span><input className="input" value={cta} onChange={(e) => setCta(e.target.value)} /></label>
              <label><span className="label">Format</span><select className="input" value={size} onChange={(e) => setSize(e.target.value as SizeName)}>{Object.keys(sizes).map((s) => <option key={s}>{s}</option>)}</select></label>
              <label><span className="label">Motion</span><select className="input" value={motion} onChange={(e) => setMotion(e.target.value as "Drift")}>{motions.map((s) => <option key={s}>{s}</option>)}</select></label>
              <label><span className="label">Seconds</span><select className="input" value={seconds} onChange={(e) => setSeconds(Number(e.target.value))}>{[6, 9, 12, 15].map((s) => <option key={s}>{s}</option>)}</select></label>
            </div>
            <button className="btn btn-primary" onClick={exportVideo} disabled={recording}>{recording ? "Recording… keep this tab open" : "Export WebM video"}</button>
          </div>
        </div>
        <div className="panel self-start bg-page"><canvas ref={canvas} className="mx-auto max-h-[640px] max-w-full rounded-lg" aria-label="Video preview" /></div>
      </div>
    </>
  );
}
