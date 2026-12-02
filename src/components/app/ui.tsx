"use client";
import { useState } from "react";
import { useWorkspace } from "./Shell";
import { supabase } from "@/lib/supabase/client";

export const Title = ({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-3xl">{title}</h1>{text && <p className="mt-1 text-muted">{text}</p>}</div>{children}</div>
);
export const Note = ({ text, ok }: { text: string; ok?: boolean }) => (text ? <p role="alert" className={`my-3 rounded-lg p-3 ${ok ? "bg-brand-soft text-brand" : "bg-red-50 text-red-700"}`}>{text}</p> : null);
export const Empty = ({ children }: { children: React.ReactNode }) => <div className="panel grid min-h-56 place-items-center text-center text-muted">{children}</div>;
export const Spinner = ({ label = "Working…" }: { label?: string }) => <div role="status" className="panel grid min-h-56 place-items-center"><div className="text-center"><div className="mx-auto size-9 animate-spin rounded-full border-4 border-panel border-t-brand" /><p className="mt-3 text-muted">{label}</p></div></div>;

/** Calls an AI workflow and refreshes usage afterwards. */
export function useTool() {
  const { brand, refresh } = useWorkspace();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function run<T = Record<string, unknown>>(tool: string, input: Record<string, unknown>) {
    setBusy(true); setError("");
    try {
      const res = await fetch(`/api/tools/${tool}`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...input, brandId: brand?.id }) });
      const j = await res.json().catch(() => ({ error: res.status === 413 ? "That image is too large." : "The server did not respond correctly." }));
      if (!res.ok) { setError(j.error || "Request failed."); return null; }
      return j as { id: string; title: string; output: T };
    } catch { setError("Network error. Please try again."); return null; }
    finally { setBusy(false); refresh(); }
  }
  return { run, busy, error, setError };
}

/** Spends one credit for a creative (free if unchanged since last download). */
export function useDownload() {
  const { refresh } = useWorkspace();
  return async (creativeId: string) => {
    const { data, error } = await supabase().rpc("consume_download", { p_creative: creativeId });
    refresh();
    if (error) return error.message;
    return data ? "" : "You have no download credits left. Upgrade on the Billing page.";
  };
}

export function saveBlob(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}

/** Reads a user image and downsizes it so requests stay small. */
export async function fileToDataUrl(file: Blob, max = 1280, type = "image/jpeg") {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  const g = c.getContext("2d")!;
  if (type === "image/jpeg") { g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height); }
  g.drawImage(bmp, 0, 0, c.width, c.height);
  return c.toDataURL(type, 0.86);
}

export const loadImage = (src: string) => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error("Image failed to load")); i.src = src; });

export function FilePick({ label, onPick }: { label: string; onPick: (f: File) => void }) {
  return <label className="block"><span className="label">{label}</span><input type="file" accept="image/png,image/jpeg,image/webp" className="input" onChange={(e) => { const f = e.target.files?.[0]; if (f) onPick(f); }} /></label>;
}

/** Renders structured AI output of any shape. */
export function Output({ value }: { value: unknown }) {
  if (value === null || value === undefined) return null;
  if (typeof value !== "object") return <span>{String(value)}</span>;
  if (Array.isArray(value)) {
    if (value.every((v) => typeof v !== "object")) return <ul className="list-disc space-y-1 pl-5">{value.map((v, i) => <li key={i}>{String(v)}</li>)}</ul>;
    return <div className="grid gap-4 md:grid-cols-2">{value.map((v, i) => <article key={i} className="panel min-w-0"><Output value={v} /><CopyButton text={flat(v)} /></article>)}</div>;
  }
  return <dl className="space-y-3">{Object.entries(value).map(([k, v]) => <div key={k}><dt className="text-[11px] font-bold uppercase text-brand">{k.replace(/([A-Z])/g, " $1")}</dt><dd className="mt-0.5 break-words"><Output value={v} /></dd></div>)}</dl>;
}
const flat = (v: unknown): string => (typeof v !== "object" || v === null ? String(v) : Object.values(v).map(flat).join("\n"));
function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  return <button className="no-print mt-3 cursor-pointer text-xs font-semibold text-brand" onClick={async () => { await navigator.clipboard.writeText(text); setDone(true); setTimeout(() => setDone(false), 1500); }}>{done ? "Copied ✓" : "Copy"}</button>;
}
