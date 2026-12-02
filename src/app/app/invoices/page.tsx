"use client";
import { useEffect, useState } from "react";
import { Empty, fileToDataUrl, Note, saveBlob, Spinner, Title, useTool } from "@/components/app/ui";
import { invoicesToCsv, validateInvoice, type Invoice, type Line } from "@/lib/invoice";
import { supabase } from "@/lib/supabase/client";

type Saved = { id: string; title: string; output: Invoice };
const dataUrl = (f: File) => new Promise<string>((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = () => no(new Error("The file could not be read.")); r.readAsDataURL(f); });

export default function Invoices() {
  const [list, setList] = useState<Saved[]>([]);
  const [current, setCurrent] = useState<Saved | null>(null);
  const [saved, setSaved] = useState("");
  const { run, busy, error, setError } = useTool();
  const load = () => supabase().from("creatives").select("id,title,output").eq("tool", "invoice").order("created_at", { ascending: false }).limit(100).then(({ data, error }) => { if (error) setError(error.message); setList((data as Saved[]) || []); });
  useEffect(() => { load(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function extract(file: File) {
    setError(""); setSaved("");
    try {
      const pdf = file.type === "application/pdf";
      if (pdf && file.size > 3_000_000) return setError("Upload a PDF of 3 MB or less.");
      const r = await run<Invoice>("invoice", { file: pdf ? await dataUrl(file) : await fileToDataUrl(file, 2000), name: file.name.slice(0, 150) });
      if (r) { setCurrent({ id: r.id, title: r.title, output: r.output }); load(); }
    } catch (e) { setError((e as Error).message); }
  }
  const set = (patch: Partial<Invoice>) => { setSaved(""); setCurrent((c) => c && { ...c, output: { ...c.output, ...patch } }); };
  const setLine = (n: number, patch: Partial<Line>) => set({ lines: current!.output.lines.map((l, i) => (i === n ? { ...l, ...patch } : l)) });
  async function save() {
    const { error } = await supabase().from("creatives").update({ output: current!.output }).eq("id", current!.id);
    if (error) return setError(error.message);
    setSaved("Changes saved."); load();
  }
  async function remove() {
    if (!confirm("Delete this invoice permanently?")) return;
    const { error } = await supabase().from("creatives").delete().eq("id", current!.id);
    if (error) return setError(error.message);
    setCurrent(null); load();
  }
  const csv = (rows: Invoice[], name: string) => saveBlob(new Blob([invoicesToCsv(rows)], { type: "text/csv" }), name);
  const inv = current?.output;
  const issues = inv ? validateInvoice(inv) : [];

  return (
    <>
      <Title title="Invoice Extraction" text="Gemini reads media, agency and supplier invoices. Deterministic checks verify the arithmetic.">{list.length > 0 && <button className="btn btn-soft" onClick={() => csv(list.map((x) => x.output), "invoices.csv")}>Export all as CSV</button>}</Title>
      <div className="grid gap-6 lg:grid-cols-[300px_1fr]">
        <div className="space-y-4">
          <div className="panel"><label className="block"><span className="label">Invoice file (PDF, PNG, JPEG or WebP)</span><input type="file" className="input" disabled={busy} accept="application/pdf,image/png,image/jpeg,image/webp" onChange={(e) => { const f = e.target.files?.[0]; if (f) extract(f); e.target.value = ""; }} /></label></div>
          {list.length > 0 && <div className="panel"><p className="mb-2 font-semibold">Extracted invoices</p>{list.map((x) => <button key={x.id} className={`flex w-full cursor-pointer justify-between gap-2 py-1.5 text-left hover:text-brand ${current?.id === x.id ? "text-brand" : ""}`} onClick={() => { setCurrent(x); setSaved(""); }}><span className="truncate">{x.output.vendor || x.title}</span><span className="whitespace-nowrap">{x.output.currency} {x.output.total.toFixed(2)}</span></button>)}</div>}
        </div>
        <div className="min-w-0 space-y-4">
          <Note text={error} />
          {busy ? <Spinner label="Reading the invoice" /> : !inv ? <Empty>Upload an invoice to extract its vendor, dates, line items and totals.</Empty> : (
            <>
              <div className={`rounded-xl p-4 ${issues.length ? "bg-amber-50 text-amber-900" : "bg-brand-soft text-ink"}`}>{issues.length ? <><b>{issues.length} item(s) need review</b><ul className="mt-1 list-disc pl-5">{issues.map((i) => <li key={i}>{i}</li>)}</ul></> : <b>All arithmetic checks passed.</b>}</div>
              <div className="panel grid gap-3 sm:grid-cols-3">{(["vendor", "invoiceNumber", "currency", "issueDate", "dueDate"] as const).map((k) => <label key={k}><span className="label capitalize">{k.replace(/([A-Z])/g, " $1")}</span><input className="input" value={inv[k]} onChange={(e) => set({ [k]: e.target.value })} /></label>)}</div>
              <div className="panel overflow-x-auto"><table className="w-full min-w-[560px] text-left"><thead><tr className="text-muted"><th className="pb-2">Description</th><th>Quantity</th><th>Unit price</th><th>Amount</th></tr></thead><tbody>{inv.lines.map((l, n) => <tr key={n}><td className="pr-2 pt-2"><input aria-label="Description" className="input" value={l.description} onChange={(e) => setLine(n, { description: e.target.value })} /></td>{(["quantity", "unitPrice", "amount"] as const).map((k) => <td key={k} className="w-28 pr-2 pt-2"><input aria-label={k} type="number" step="any" className="input" value={l[k]} onChange={(e) => setLine(n, { [k]: Number(e.target.value) })} /></td>)}</tr>)}</tbody></table></div>
              <div className="panel grid gap-3 sm:grid-cols-3">{(["subtotal", "tax", "total"] as const).map((k) => <label key={k}><span className="label capitalize">{k}</span><input type="number" step="any" className="input" value={inv[k]} onChange={(e) => set({ [k]: Number(e.target.value) })} /></label>)}</div>
              <div className="flex flex-wrap gap-2"><button className="btn btn-primary" onClick={save}>Save changes</button><button className="btn btn-soft" onClick={() => csv([inv], `invoice-${current!.id.slice(0, 8)}.csv`)}>Export CSV</button><button className="btn text-red-700" onClick={remove}>Delete</button></div>
              <Note ok text={saved} />
            </>
          )}
        </div>
      </div>
    </>
  );
}
