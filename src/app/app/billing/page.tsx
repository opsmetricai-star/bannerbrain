"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useWorkspace } from "@/components/app/Shell";
import { Title } from "@/components/app/ui";
import { paidPlans } from "@/lib/plans";
import { supabase } from "@/lib/supabase/client";

function Billing() {
  const { usage, orgId, email, refresh } = useWorkspace();
  const wanted = useSearchParams().get("plan");
  const [log, setLog] = useState<{ id: number; kind: string; created_at: string }[]>([]);
  useEffect(() => { supabase().from("usage_events").select("id,kind,created_at").order("created_at", { ascending: false }).limit(15).then(({ data }) => setLog(data || [])); }, []);
  const checkout = (link: string) => `${link}?${new URLSearchParams({ client_reference_id: orgId, prefilled_email: email })}`;
  return (
    <>
      <Title title="Billing & usage" text="Plans activate only after Stripe confirms payment to our server."><button className="btn btn-soft" onClick={refresh}>Refresh status</button></Title>
      {usage && <div className="panel mb-6 grid gap-4 sm:grid-cols-4">{[["Current plan", usage.plan], ["Subscription", usage.status], ["Credits", `${usage.creditsUsed} / ${usage.credits}`], ["AI requests today", `${usage.aiToday} / ${usage.aiPerDay}`]].map(([k, v]) => <div key={k}><p className="text-muted">{k}</p><p className="font-display text-2xl capitalize">{v}</p></div>)}</div>}
      <div className="grid gap-4 lg:grid-cols-3">{paidPlans.map((p) => <div key={p.id} className={`panel flex flex-col ${wanted === p.id || (!wanted && p.popular) ? "!border-brand ring-2 ring-brand-soft" : ""}`}><h2 className="text-2xl">{p.name}</h2><p className="mt-1 text-muted">{p.blurb}</p><p className="my-4"><span className="font-display text-4xl">${p.price}</span> /month</p><ul className="mb-5 space-y-1.5"><li>✓ {p.credits} download credits</li><li>✓ {p.brands} brand(s)</li><li>✓ {p.users} seat(s)</li><li>✓ {p.aiPerDay} AI requests a day</li></ul>{usage?.plan === p.id ? <span className="btn btn-soft mt-auto">Current plan</span> : usage && usage.plan !== "free" ? <a href="/contact" className="btn btn-soft mt-auto">Contact us to switch</a> : <a href={checkout(p.link!)} className="btn btn-primary mt-auto">Upgrade to {p.name}</a>}</div>)}</div>
      <p className="mt-3 text-xs text-muted">To cancel or change an active subscription, contact support so you are not billed twice.</p>
      <div className="panel mt-6"><h2 className="mb-2 text-xl">Recent usage</h2>{log.length === 0 ? <p className="text-muted">No usage yet.</p> : log.map((l) => <p key={l.id} className="flex justify-between border-t border-panel py-2"><span>{l.kind === "ai" ? "AI request" : "Download credit"}</span><span className="text-muted">{new Date(l.created_at).toLocaleString()}</span></p>)}</div>
    </>
  );
}
export default function Page() { return <Suspense><Billing /></Suspense>; }
