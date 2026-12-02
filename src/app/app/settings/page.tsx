"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useWorkspace } from "@/components/app/Shell";
import { Note, Title } from "@/components/app/ui";
import { supabase } from "@/lib/supabase/client";

type Member = { user_id: string; role: string; email?: string };

export default function Settings() {
  const { orgId, email, usage } = useWorkspace();
  const [me, setMe] = useState("");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [members, setMembers] = useState<Member[]>([]);
  const [invites, setInvites] = useState<{ id: string; email: string }[]>([]);
  const [msg, setMsg] = useState({ text: "", ok: false });
  async function load() {
    const sb = supabase();
    const { data: u } = await sb.auth.getUser(); const id = u.user?.id || ""; setMe(id);
    const [p, o, m, i, profiles] = await Promise.all([sb.from("profiles").select("full_name").eq("id", id).single(), sb.from("organizations").select("name").single(), sb.from("memberships").select("user_id,role"), sb.from("invites").select("id,email"), sb.from("profiles").select("id,email")]);
    setName(p.data?.full_name || ""); setOrg(o.data?.name || ""); setInvites(i.data || []);
    setMembers((m.data || []).map((x) => ({ ...x, email: profiles.data?.find((q) => q.id === x.user_id)?.email })));
  }
  useEffect(() => { load(); }, []);
  const owner = members.find((m) => m.user_id === me)?.role === "owner";
  const done = (error: { message: string } | null, ok: string) => { setMsg(error ? { text: error.message, ok: false } : { text: ok, ok: true }); load(); };
  const form = (fn: (f: FormData) => Promise<void>) => async (e: React.FormEvent<HTMLFormElement>) => { e.preventDefault(); const el = e.currentTarget; await fn(new FormData(el)); if (el.dataset.reset) el.reset(); };
  return (
    <>
      <Title title="Settings" text={email} />
      <Note {...msg} />
      <div className="grid gap-6 lg:grid-cols-2">
        <form className="panel space-y-3" onSubmit={form(async () => done((await supabase().from("profiles").update({ full_name: name }).eq("id", me)).error, "Profile saved."))}><h2 className="text-xl">Profile</h2><label className="block"><span className="label">Full name</span><input className="input" value={name} maxLength={80} onChange={(e) => setName(e.target.value)} /></label><button className="btn btn-primary">Save</button></form>
        <form className="panel space-y-3" onSubmit={form(async () => done((await supabase().from("organizations").update({ name: org }).eq("id", orgId)).error, "Workspace saved."))}><h2 className="text-xl">Workspace</h2><label className="block"><span className="label">Name</span><input className="input" value={org} required maxLength={120} disabled={!owner} onChange={(e) => setOrg(e.target.value)} /></label><button className="btn btn-primary" disabled={!owner}>Save</button></form>
        <div className="panel space-y-3"><h2 className="text-xl">Team {usage && <span className="text-sm text-muted">({members.length}/{usage.seats} seats)</span>}</h2>
          {members.map((m) => <p key={m.user_id} className="flex justify-between gap-2"><span className="truncate">{m.email || m.user_id} <span className="chip">{m.role}</span></span>{owner && m.user_id !== me && <button className="cursor-pointer text-red-700" onClick={async () => { if (confirm("Remove this member from the workspace?")) done((await supabase().from("memberships").delete().eq("user_id", m.user_id)).error, "Member removed."); }}>Remove</button>}</p>)}
          {invites.map((i) => <p key={i.id} className="flex justify-between gap-2 text-muted"><span>{i.email} (invited)</span><button className="cursor-pointer text-red-700" onClick={async () => done((await supabase().from("invites").delete().eq("id", i.id)).error, "Invite cancelled.")}>Cancel</button></p>)}
          {owner && usage && members.length + invites.length < usage.seats ? <form data-reset="1" className="flex gap-2" onSubmit={form(async (f) => done((await supabase().from("invites").insert({ org_id: orgId, email: String(f.get("email")).toLowerCase() })).error, "Invite recorded. Ask them to sign up with that email; no email is sent automatically."))}><input name="email" type="email" required placeholder="colleague@company.com" className="input" /><button className="btn btn-soft">Invite</button></form> : <p className="text-xs text-muted">{owner ? <>All seats are in use. <Link href="/app/billing" className="text-brand underline">Upgrade for more</Link>.</> : "Only the owner can invite."}</p>}
        </div>
        <form data-reset="1" className="panel space-y-3" onSubmit={form(async (f) => done((await supabase().auth.updateUser({ password: String(f.get("password")) })).error, "Password updated."))}><h2 className="text-xl">Password</h2><input name="password" type="password" minLength={8} required autoComplete="new-password" aria-label="New password" className="input" /><button className="btn btn-primary">Change password</button></form>
      </div>
    </>
  );
}
