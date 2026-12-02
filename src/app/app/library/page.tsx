"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Banner } from "@/components/app/Studio";
import { Empty, Note, Title } from "@/components/app/ui";
import { supabase } from "@/lib/supabase/client";
import { hrefFor, labels, type Creative } from "@/lib/creatives";

export default function Library() {
  const [items, setItems] = useState<Creative[] | null>(null);
  const [filter, setFilter] = useState("");
  const [error, setError] = useState("");
  const load = () => supabase().from("creatives").select("*").order("created_at", { ascending: false }).limit(100).then(({ data, error }) => { setItems((data as Creative[]) || []); setError(error?.message || ""); });
  useEffect(() => { load(); }, []);
  async function remove(c: Creative) {
    if (!confirm(`Delete "${c.title}" permanently?`)) return;
    const { error } = await supabase().from("creatives").delete().eq("id", c.id);
    if (error) return setError(error.message);
    if (c.output.path) await supabase().storage.from("assets").remove([c.output.path]);
    load();
  }
  const shown = items?.filter((i) => !filter || i.tool === filter);
  return (
    <>
      <Title title="Library" text="Everything your workspace has made."><select className="input !w-auto" value={filter} onChange={(e) => setFilter(e.target.value)} aria-label="Filter by type"><option value="">All types</option>{Object.entries(labels).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></Title>
      <Note text={error} />
      {!shown ? <Empty>Loading…</Empty> : shown.length === 0 ? <Empty>Nothing here yet.</Empty> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map((c) => <div key={c.id} className="panel flex flex-col">{c.output.design && <Banner d={c.output.design} className="mb-3 max-h-56 object-contain" />}<span className="chip self-start">{labels[c.tool] || c.tool}</span><p className="mt-2 font-semibold">{c.title}</p><p className="text-xs text-muted">{new Date(c.created_at).toLocaleString()}{c.score !== null && ` · score ${c.score}`}{c.downloaded_at && " · downloaded"}</p><div className="mt-auto flex justify-between pt-3"><Link href={hrefFor(c)} className="font-semibold text-brand">Open →</Link><button className="cursor-pointer text-red-700" onClick={() => remove(c)}>Delete</button></div></div>)}</div>}
    </>
  );
}
