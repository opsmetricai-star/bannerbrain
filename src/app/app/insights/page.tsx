"use client";
import { useEffect, useState } from "react";
import { Empty, Note, Output, saveBlob, Title, useTool } from "@/components/app/ui";
import { Report } from "@/components/Report";
import { analyse, parseCsv, sampleCsv, type AdRow } from "@/lib/metrics";
import { supabase } from "@/lib/supabase/client";

type Row = { id: string; name: string; rows: AdRow[]; share_token: string | null };

export default function Insights() {
  const [reports, setReports] = useState<Row[]>([]);
  const [current, setCurrent] = useState<Row | null>(null);
  const [advice, setAdvice] = useState<unknown>(null);
  const { run, busy, error, setError } = useTool();
  const load = () => supabase().from("ad_reports").select("*").order("created_at", { ascending: false }).then(({ data }) => { setReports((data as Row[]) || []); setCurrent((c) => c || (data?.[0] as Row) || null); });
  useEffect(() => { load(); }, []);

  async function upload(name: string, csv: string) {
    setError("");
    try {
      const rows = parseCsv(csv);
      const r = await supabase().from("ad_reports").insert({ name: name.slice(0, 100), rows }).select("*").single();
      if (r.error) throw new Error(r.error.message);
      setCurrent(r.data as Row); setAdvice(null); load();
    } catch (e) { setError((e as Error).message); }
  }
  async function patch(share_token: string | null) {
    const r = await supabase().from("ad_reports").update({ share_token }).eq("id", current!.id).select("*").single();
    if (r.error) return setError(r.error.message);
    setCurrent(r.data as Row); load();
  }
  async function advise() {
    const a = analyse(current!.rows);
    const r = await run("insight-summary", { metrics: JSON.stringify({ account: a.total, creatives: a.creatives.slice(0, 25) }).slice(0, 8000) });
    if (r) setAdvice(r.output);
  }
  async function remove() {
    if (!confirm("Delete this report permanently?")) return;
    await supabase().from("ad_reports").delete().eq("id", current!.id); setCurrent(null); setAdvice(null); load();
  }
  return (
    <>
      <Title title="Creative Insights" text="Import a CSV export from your ad platform."><button className="btn btn-soft no-print" onClick={() => saveBlob(new Blob([sampleCsv()], { type: "text/csv" }), "sample-ads.csv")}>Sample CSV</button></Title>
      <div className="no-print panel grid gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_auto] lg:items-end">
        <label><span className="label">Upload CSV</span><input type="file" accept=".csv,text/csv" className="input" onChange={async (e) => { const f = e.target.files?.[0]; if (f) { if (f.size > 1_000_000) return setError("Keep files under 1 MB."); upload(f.name, await f.text()); } e.target.value = ""; }} /></label>
        <label><span className="label">Saved reports</span><select className="input" value={current?.id || ""} onChange={(e) => { setCurrent(reports.find((r) => r.id === e.target.value) || null); setAdvice(null); }}><option value="">Select…</option>{reports.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}</select></label>
        <button className="btn btn-soft" onClick={() => upload("Sample data", sampleCsv())}>Load sample data</button>
      </div>
      <Note text={error} />
      {!current ? <div className="mt-4"><Empty>Columns needed: creative, date, impressions, clicks, spend, conversions, revenue.</Empty></div> : <div className="mt-4 space-y-4">
        <div className="no-print flex flex-wrap gap-2"><button className="btn btn-primary" onClick={advise} disabled={busy}>{busy ? "Thinking…" : "AI recommendations"}</button><button className="btn btn-soft" onClick={() => print()}>Print / PDF</button>{current.share_token ? <><button className="btn btn-soft" onClick={() => navigator.clipboard.writeText(`${location.origin}/share/${current.share_token}`)}>Copy share link</button><button className="btn btn-soft" onClick={() => patch(null)}>Revoke link</button></> : <button className="btn btn-soft" onClick={() => patch(crypto.randomUUID())}>Create share link</button>}<button className="btn text-red-700" onClick={remove}>Delete</button></div>
        {current.share_token && <p className="no-print break-all text-xs text-muted">Anyone with this link can view: /share/{current.share_token}</p>}
        <h2 className="text-2xl">{current.name}</h2>
        <Report rows={current.rows} />
        {advice ? <div className="panel"><Output value={advice} /></div> : null}
      </div>}
    </>
  );
}
