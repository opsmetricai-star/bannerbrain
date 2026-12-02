"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useWorkspace } from "@/components/app/Shell";
import { Icon, type IconName } from "@/components/Icon";
import { Empty, Title } from "@/components/app/ui";
import { hrefFor, labels, type Creative } from "@/lib/creatives";
import { supabase } from "@/lib/supabase/client";

const quick: [string, IconName, string, string][] = [["/app/ad-creatives", "spark", "Ad Creatives", "Generate concepts and banners"], ["/app/instant-ads", "bolt", "Instant Ads", "AI builds ads from a URL"], ["/app/scoring", "target", "Creative Scoring", "Predict weak points"], ["/app/insights", "chart", "Creative Insights", "Decide what to scale"], ["/app/competitors", "search", "Competitors", "Analyze rival positioning"], ["/app/invoices", "doc", "Invoice Extraction", "Turn invoices into data"]];

export default function Dashboard() {
  const { usage, brands } = useWorkspace();
  const [recent, setRecent] = useState<Creative[] | null>(null);
  const [total, setTotal] = useState(0);
  useEffect(() => { supabase().from("creatives").select("*", { count: "exact" }).order("created_at", { ascending: false }).limit(6).then(({ data, count }) => { setRecent((data as Creative[]) || []); setTotal(count || 0); }); }, []);
  const meter = (label: string, used: number, max: number) => <div className="panel"><p className="text-muted">{label}</p><p className="mt-1 font-display text-3xl">{used}<span className="text-lg text-muted"> / {max}</span></p><div className="mt-3 h-2 rounded bg-page"><div className="h-2 rounded bg-brand" style={{ width: `${Math.min(100, (used / (max || 1)) * 100)}%` }} /></div></div>;
  return (
    <>
      <Title title="Dashboard" text={usage ? `${usage.plan[0].toUpperCase()}${usage.plan.slice(1)} plan` : "Loading your workspace…"} />
      {usage && brands.length === 0 && <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-ink p-5 text-white"><p><b className="font-display text-xl">Start with your brand.</b><br /><span className="text-white/70">Every tool uses it to stay on-brand.</span></p><Link href="/app/brands" className="btn btn-primary">Add brand</Link></div>}
      {usage && <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{meter("Download credits used", usage.creditsUsed, usage.credits)}{meter("AI requests today", usage.aiToday, usage.aiPerDay)}{meter("Brands", brands.length, usage.brands)}<div className="panel"><p className="text-muted">Items created</p><p className="mt-1 font-display text-3xl">{total}</p></div></div>}
      <h2 className="mb-3 mt-8 text-xl">Start a workflow</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{quick.map(([h, i, t, d]) => <Link key={h} href={h} className="panel flex gap-4 transition hover:-translate-y-0.5 hover:border-brand"><span className="grid size-12 place-items-center rounded-xl bg-brand-soft text-brand"><Icon name={i} className="size-6" /></span><span><b className="font-display text-lg">{t}</b><span className="block text-muted">{d}</span></span></Link>)}</div>
      <h2 className="mb-3 mt-8 text-xl">Recent work</h2>
      {!recent ? <Empty>Loading…</Empty> : recent.length === 0 ? <Empty>Your recent work will show up here.</Empty> : <div className="panel !p-2">{recent.map((c) => <Link key={c.id} href={hrefFor(c)} className="flex items-center justify-between gap-3 rounded-lg p-3 hover:bg-page"><span className="min-w-0 truncate"><span className="chip mr-3">{labels[c.tool] || c.tool}</span>{c.title}</span><span className="whitespace-nowrap text-xs text-muted">{new Date(c.created_at).toLocaleDateString()}</span></Link>)}</div>}
    </>
  );
}
