"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { platforms } from "@/lib/compliance";
import { supabase } from "@/lib/supabase/client";
import { Empty, Note, Output, Spinner, Title, useTool } from "./ui";

type Field = { name: string; label: string; type?: "textarea" | "url"; options?: [string, string][]; required?: boolean; def?: string; placeholder?: string };
const lang: Field = { name: "language", label: "Language", def: "English" };
const opts = (...v: string[]): [string, string][] => v.map((x) => [x, x]);

export const forms: Record<string, { title: string; text: string; button: string; fields: Field[] }> = {
  "instant-ads": { title: "Instant Ads", text: "Paste a public page and get ad concepts grounded in it.", button: "Scan and generate", fields: [{ name: "url", label: "Page address", type: "url", required: true, placeholder: "https://yourshop.com/product" }, lang] },
  copy: { title: "Texts & Headlines", text: "Framework-based ad copy variants.", button: "Write copy", fields: [{ name: "product", label: "Product and offer", type: "textarea", required: true }, { name: "framework", label: "Framework", options: opts("Mixed", "AIDA", "PAS", "BAB") }, { name: "platform", label: "Platform", options: opts("Meta", "Google", "TikTok", "LinkedIn") }, { name: "url", label: "Landing page (optional)", type: "url" }, lang] },
  social: { title: "Social Posts", text: "On-brand posts with captions and hashtags.", button: "Create posts", fields: [{ name: "idea", label: "What is the post about?", type: "textarea", required: true }, { name: "network", label: "Network", options: opts("Instagram", "Facebook", "LinkedIn", "TikTok", "Pinterest", "X") }, { name: "industry", label: "Industry style", options: opts("Retail", "Food and drink", "Fashion", "Wellness", "Technology", "Property", "Education", "Local services") }, lang] },
  ugc: { title: "UGC Video Studio", text: "Creator-style scripts, shot lists and captions.", button: "Plan video", fields: [{ name: "product", label: "Product and audience", type: "textarea", required: true }, { name: "format", label: "Format", options: opts("Talking head", "Show and tell", "Fashion try-on") }, { name: "seconds", label: "Length (seconds)", options: opts("15", "30", "45") }, lang] },
  personas: { title: "Buyer Personas", text: "AI hypotheses about who buys and why.", button: "Build personas", fields: [{ name: "business", label: "Describe the business", type: "textarea", required: true }, { name: "url", label: "Website (optional)", type: "url" }] },
  competitors: { title: "Competitor Insights", text: "Positioning analysis of a public competitor page. No traffic or spend estimates.", button: "Analyze page", fields: [{ name: "url", label: "Competitor page", type: "url", required: true, placeholder: "https://competitor.com" }] },
  compliance: { title: "Compliance Checker", text: "Fixed rule checks plus an AI review. Guidance only.", button: "Check ad", fields: [{ name: "platform", label: "Platform", options: Object.entries(platforms).map(([k, v]) => [k, v.label]) }, { name: "headline", label: "Headline", required: true }, { name: "text", label: "Primary text", type: "textarea", required: true }, { name: "sector", label: "Sector (optional)" }] },
};

type Saved = { id: string; title: string; created_at: string; output: Record<string, unknown> };

export function FormTool({ tool }: { tool: string }) {
  const cfg = forms[tool];
  const q = useSearchParams();
  const { run, busy, error } = useTool();
  const [result, setResult] = useState<Record<string, unknown> | null>(null);
  const [history, setHistory] = useState<Saved[]>([]);
  const load = () => supabase().from("creatives").select("id,title,created_at,output").eq("tool", tool).order("created_at", { ascending: false }).limit(8).then(({ data }) => setHistory((data as Saved[]) || []));
  useEffect(() => { load(); const id = q.get("id"); if (id) supabase().from("creatives").select("output").eq("id", id).single().then(({ data }) => data && setResult(data.output)); }, [tool]); // eslint-disable-line react-hooks/exhaustive-deps

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setResult(null);
    const r = await run(tool, Object.fromEntries(new FormData(e.currentTarget)));
    if (r) { setResult(r.output); load(); }
  }
  const items = (result?.concepts || result?.variants || result?.posts) as Record<string, string>[] | undefined;
  return (
    <>
      <Title title={cfg.title} text={cfg.text}>{result && <button className="btn btn-soft no-print" onClick={() => print()}>Print / save PDF</button>}</Title>
      <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
        <div className="no-print space-y-4">
          <form onSubmit={submit} className="panel space-y-3">
            {cfg.fields.map((f) => <label key={f.name} className="block"><span className="label">{f.label}</span>
              {f.options ? <select name={f.name} className="input">{f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
                : f.type === "textarea" ? <textarea name={f.name} required={f.required} rows={4} maxLength={2000} className="input" />
                : <input name={f.name} type={f.type || "text"} required={f.required} defaultValue={q.get(f.name) || f.def} placeholder={f.placeholder} className="input" />}</label>)}
            <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Working…" : cfg.button}</button>
          </form>
          {history.length > 0 && <div className="panel"><p className="mb-2 font-semibold">Recent</p>{history.map((h) => <button key={h.id} className="block w-full cursor-pointer truncate py-1.5 text-left text-muted hover:text-brand" onClick={() => setResult(h.output)}>{h.title}</button>)}</div>}
        </div>
        <div className="min-w-0">
          <Note text={error} />
          {busy ? <Spinner /> : !result ? <Empty>Your results will appear here and are saved automatically.</Empty> : (
            <div className="space-y-4">
              <Output value={result} />
              {items && <div className="panel no-print"><p className="mb-2 font-semibold">Design a banner from a result</p><div className="flex flex-wrap gap-2">{items.map((c, i) => <Link key={i} className="btn btn-soft !px-3 !py-2" href={`/app/ad-creatives?${new URLSearchParams({ headline: c.headline || "", sub: c.subheadline || c.primaryText || "", cta: c.cta || "" })}`}>{c.headline}</Link>)}</div></div>}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
