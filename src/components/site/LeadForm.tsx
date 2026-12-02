"use client";
import { useState } from "react";

export function LeadForm({ kind, title, button = "Send", extra }: { kind: "contact" | "sales" | "affiliate" | "agency" | "roi"; title: string; button?: string; extra?: string }) {
  const [state, setState] = useState<{ busy?: boolean; ok?: boolean; msg?: string }>({});
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState({ busy: true });
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ kind, ...Object.fromEntries(new FormData(form)) }) });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) return setState({ ok: false, msg: j.error || "Something went wrong. Please try again." });
      form.reset();
      setState({ ok: true, msg: "Thanks, your message has been received." });
    } catch { setState({ ok: false, msg: "Network error. Please try again." }); }
  }
  return (
    <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
      <h2 className="text-2xl">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <label><span className="label">Name</span><input name="name" required maxLength={100} className="input" /></label>
        <label><span className="label">Work email</span><input name="email" type="email" required maxLength={200} className="input" /></label>
      </div>
      <label className="block"><span className="label">Company</span><input name="company" maxLength={150} className="input" /></label>
      <label className="block"><span className="label">{extra || "How can we help?"}</span><textarea name="message" required rows={4} maxLength={3000} className="input" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button className="btn btn-primary w-full" disabled={state.busy}>{state.busy ? "Sending…" : button}</button>
      {state.msg && <p role="status" className={state.ok ? "text-brand" : "text-red-600"}>{state.msg}</p>}
    </form>
  );
}
