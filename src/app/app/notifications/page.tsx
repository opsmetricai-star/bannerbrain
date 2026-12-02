"use client";
import { useEffect, useState } from "react";
import { useWorkspace } from "@/components/app/Shell";
import { Empty, Title } from "@/components/app/ui";
import { supabase } from "@/lib/supabase/client";

type N = { id: string; title: string; body: string; read: boolean; created_at: string };

export default function Notifications() {
  const { refresh } = useWorkspace();
  const [items, setItems] = useState<N[] | null>(null);
  const load = () => supabase().from("notifications").select("*").order("created_at", { ascending: false }).then(({ data }) => setItems((data as N[]) || []));
  useEffect(() => { load(); }, []);
  async function readAll() { await supabase().from("notifications").update({ read: true }).eq("read", false); load(); refresh(); }
  return (<><Title title="Notifications"><button className="btn btn-soft" onClick={readAll}>Mark all read</button></Title>{!items ? <Empty>Loading…</Empty> : items.length === 0 ? <Empty>No notifications.</Empty> : <div className="space-y-3">{items.map((n) => <div key={n.id} className={`panel ${n.read ? "opacity-60" : ""}`}><p className="font-semibold">{n.title}</p><p className="text-muted">{n.body}</p><p className="mt-1 text-xs text-muted">{new Date(n.created_at).toLocaleString()}</p></div>)}</div>}</>);
}
