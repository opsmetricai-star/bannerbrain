"use client";
import { useEffect, useState } from "react";
import { Empty, FilePick, fileToDataUrl, Note, Spinner, Title, useTool } from "@/components/app/ui";
import { Ring } from "@/components/site/visuals";
import { supabase } from "@/lib/supabase/client";

type Score = { overall: number; clarity: number; hierarchy: number; brandPresence: number; callToAction: number; emotionalPull: number; summary: string; tips: { tip: string; estimatedPoints: number }[]; attention: { label: string; x: number; y: number; radius: number; strength: number }[] };

export default function Scoring() {
  const [image, setImage] = useState("");
  const [result, setResult] = useState<Score | null>(null);
  const [overlay, setOverlay] = useState(true);
  const [history, setHistory] = useState<{ id: string; title: string; score: number; output: Score }[]>([]);
  const { run, busy, error, setError } = useTool();
  const load = () => supabase().from("creatives").select("id,title,score,output").eq("tool", "scoring").order("created_at", { ascending: false }).limit(10).then(({ data }) => setHistory((data as never) || []));
  useEffect(() => { load(); }, []);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!image) return setError("Upload a creative first.");
    const r = await run<Score>("scoring", { image, context: new FormData(e.currentTarget).get("context") });
    if (r) { setResult(r.output); load(); }
  }
  return (
    <>
      <Title title="Creative Scoring" text="AI judgement to compare drafts. Scores do not guarantee performance." />
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <div className="space-y-4">
          <form onSubmit={submit} className="panel space-y-3">
            <FilePick label="Ad creative" onPick={async (f) => { setImage(await fileToDataUrl(f)); setResult(null); }} />
            <label className="block"><span className="label">Context (optional)</span><input name="context" maxLength={200} className="input" placeholder="Goal, audience, placement" /></label>
            <button className="btn btn-primary w-full" disabled={busy}>Score creative</button>
          </form>
          {image && <div className="panel"><div className="relative overflow-hidden rounded-lg"><img src={image} alt="Creative being scored" className="w-full" />{overlay && result?.attention.map((a, i) => <span key={i} title={a.label} className="absolute aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${a.x}%`, top: `${a.y}%`, width: `${a.radius * 2}%`, background: `radial-gradient(circle, rgba(255,70,0,${a.strength / 130}), rgba(255,220,0,${a.strength / 250}), transparent 70%)` }} />)}</div>{result && <label className="mt-3 flex gap-2 text-xs"><input type="checkbox" checked={overlay} onChange={(e) => setOverlay(e.target.checked)} /> Show estimated attention (not eye-tracking)</label>}</div>}
        </div>
        <div className="min-w-0 space-y-4">
          <Note text={error} />
          {busy ? <Spinner label="Assessing your creative…" /> : !result ? <Empty>Upload a creative to see its score.</Empty> : <>
            <div className="panel flex flex-wrap items-center gap-6"><p className="font-display text-6xl text-brand">{result.overall}<span className="text-2xl text-muted">/100</span></p><p className="min-w-52 flex-1 text-muted">{result.summary}</p></div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5"><Ring label="Clarity" value={result.clarity} /><Ring label="Hierarchy" value={result.hierarchy} /><Ring label="Brand" value={result.brandPresence} /><Ring label="Action" value={result.callToAction} /><Ring label="Emotion" value={result.emotionalPull} /></div>
            <div className="panel"><h2 className="mb-3 text-xl">Improvements</h2>{result.tips.map((t) => <p key={t.tip} className="flex justify-between gap-3 border-t border-panel py-3"><span>{t.tip}</span><b className="whitespace-nowrap text-brand">+{t.estimatedPoints} est.</b></p>)}</div>
          </>}
          {history.length > 0 && <div className="panel"><h2 className="mb-2 text-xl">History</h2>{history.map((h) => <button key={h.id} onClick={() => { setResult(h.output); setImage(""); }} className="flex w-full cursor-pointer justify-between gap-3 py-1.5 text-left hover:text-brand"><span className="truncate">{h.title}</span><b>{h.score}</b></button>)}</div>}
        </div>
      </div>
    </>
  );
}
