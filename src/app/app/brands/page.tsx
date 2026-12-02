"use client";
import { useState } from "react";
import { useWorkspace, type Brand } from "@/components/app/Shell";
import { uploadAsset } from "@/components/app/Studio";
import { Empty, Note, Title } from "@/components/app/ui";
import { supabase } from "@/lib/supabase/client";

export default function Brands() {
  const { brands, orgId, usage, refresh } = useWorkspace();
  const [edit, setEdit] = useState<Partial<Brand> | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setError("");
    const f = new FormData(e.currentTarget);
    const logo = f.get("logo") as File; f.delete("logo");
    try {
      const row: Record<string, unknown> = Object.fromEntries(f);
      if (logo?.size) row.logo_path = await uploadAsset(orgId, logo, "logo", true);
      const sb = supabase();
      const r = edit?.id ? await sb.from("brands").update(row).eq("id", edit.id) : await sb.from("brands").insert(row);
      if (r.error) throw new Error(r.error.message);
      setEdit(null); await refresh();
    } catch (err) { setError((err as Error).message); }
    setBusy(false);
  }
  async function remove(b: Brand) {
    if (!confirm(`Delete the brand "${b.name}"?`)) return;
    const { error } = await supabase().from("brands").delete().eq("id", b.id);
    if (error) setError(error.message); else refresh();
  }
  const field = (name: keyof Brand, label: string, extra: React.InputHTMLAttributes<HTMLInputElement> = {}) => <label className="block"><span className="label">{label}</span><input name={name} className="input" maxLength={500} defaultValue={(edit?.[name] as string) || ""} {...extra} /></label>;
  return (
    <>
      <Title title="Brands" text={usage ? `${brands.length} of ${usage.brands} used` : ""}><button className="btn btn-primary" onClick={() => setEdit({})}>Add brand</button></Title>
      <Note text={error} />
      {edit && <form key={edit.id || "new"} onSubmit={submit} className="panel mb-6 grid gap-3 md:grid-cols-2">
        {field("name", "Name", { required: true, maxLength: 100 })}{field("website", "Website", { type: "url" })}{field("description", "What do you sell?")}{field("audience", "Audience")}{field("voice", "Voice", { placeholder: "friendly, premium, bold" })}
        <label className="block"><span className="label">Logo (PNG with transparency works best)</span><input name="logo" type="file" accept="image/png,image/jpeg,image/webp" className="input" /></label>
        {field("primary_color", "Accent colour", { type: "color", defaultValue: edit.primary_color || "#0f9f5f", className: "input !h-11 !p-1" })}{field("secondary_color", "Dark colour", { type: "color", defaultValue: edit.secondary_color || "#07231a", className: "input !h-11 !p-1" })}
        <div className="flex gap-2 md:col-span-2"><button className="btn btn-primary" disabled={busy}>{busy ? "Saving…" : "Save brand"}</button><button type="button" className="btn btn-soft" onClick={() => setEdit(null)}>Cancel</button></div>
      </form>}
      {brands.length === 0 ? <Empty>No brands yet.</Empty> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{brands.map((b) => <div key={b.id} className="panel"><div className="flex gap-2"><span className="size-8 rounded-lg" style={{ background: b.primary_color }} /><span className="size-8 rounded-lg" style={{ background: b.secondary_color }} /></div><h2 className="mt-3 text-xl">{b.name}</h2><p className="text-muted">{b.description || "No description"}</p><div className="mt-3 flex gap-4"><button className="cursor-pointer font-semibold text-brand" onClick={() => setEdit(b)}>Edit</button><button className="cursor-pointer text-red-700" onClick={() => remove(b)}>Delete</button></div></div>)}</div>}
    </>
  );
}
