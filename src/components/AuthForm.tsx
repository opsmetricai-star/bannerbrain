"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import { configured, NOT_CONFIGURED } from "@/lib/supabase/env";
import { GoogleG, Logo } from "./site/Logo";

type Mode = "login" | "signup" | "forgot" | "reset";
const copy: Record<Mode, [string, string, string]> = {
  login: ["Log in to BannerBrain", "Access your team workspace.", "Log in"],
  signup: ["Create your workspace", "Includes 5 download credits. No card required.", "Create account"],
  forgot: ["Reset your password", "We will email you a recovery link.", "Send recovery link"],
  reset: ["Choose a new password", "Use at least 8 characters.", "Update password"],
};
const safeNext = (n: string | null) => (n && /^\/(?![\/\\])/.test(n) ? n : "/app");

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const q = useSearchParams();
  const next = safeNext(q.get("url") ? `/app/instant-ads?url=${encodeURIComponent(q.get("url")!)}` : q.get("next"));
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ ok?: boolean; text: string } | null>(configured ? (q.get("error") ? { text: "That link is invalid or has expired." } : null) : { text: NOT_CONFIGURED });
  const started = useRef(false);

  async function google() {
    if (!configured) return setMsg({ text: NOT_CONFIGURED });
    const { error } = await supabase().auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` } });
    if (error) setMsg({ text: error.message });
  }
  useEffect(() => { if (configured && q.get("provider") === "google" && !started.current) { started.current = true; google(); } });

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!configured) return setMsg({ text: NOT_CONFIGURED });
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") || ""), password = String(f.get("password") || "");
    setBusy(true); setMsg(null);
    const auth = supabase().auth;
    const slow = setTimeout(() => { setBusy(false); setMsg({ text: "This is taking longer than expected. Check your connection and try again." }); }, 15000);
    try {
      if (mode === "login") {
        const { error } = await auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.push(next); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await auth.signUp({ email, password, options: { data: { full_name: String(f.get("name") || "") }, emailRedirectTo: `${location.origin}/auth/callback?next=${encodeURIComponent(next)}` } });
        if (error) throw error;
        if (data.session) { router.push(next); router.refresh(); } else setMsg({ ok: true, text: "Check your inbox to confirm your email address." });
      } else if (mode === "forgot") {
        const { error } = await auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setMsg({ ok: true, text: "If that address has an account, a recovery link is on its way." });
      } else {
        const { error } = await auth.updateUser({ password });
        if (error) throw error;
        router.push("/app"); router.refresh();
      }
    } catch (err) { setMsg({ text: (err as Error).message }); }
    clearTimeout(slow);
    setBusy(false);
  }

  const [title, sub, action] = copy[mode];
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col p-6 sm:p-10">
        <Logo />
        <div className="m-auto w-full max-w-sm py-10">
          <h1 className="text-3xl">{title}</h1><p className="mt-2 text-muted">{sub}</p>
          {(mode === "login" || mode === "signup") && <><button onClick={google} className="btn btn-white mt-7 w-full border border-panel"><GoogleG /> {mode === "signup" ? "Sign up" : "Log in"} with Google</button><p className="my-5 text-center text-xs text-muted">or use email</p></>}
          <form onSubmit={submit} className={`space-y-4 ${mode === "forgot" || mode === "reset" ? "mt-7" : ""}`}>
            {mode === "signup" && <label className="block"><span className="label">Full name</span><input name="name" required maxLength={80} autoComplete="name" className="input" /></label>}
            {mode !== "reset" && <label className="block"><span className="label">Email</span><input name="email" type="email" required autoComplete="email" className="input" /></label>}
            {mode !== "forgot" && <label className="block"><span className="label">{mode === "reset" ? "New password" : "Password"}</span><input name="password" type="password" required minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} className="input" /></label>}
            <button className="btn btn-primary w-full" disabled={busy}>{busy ? "Please wait…" : action}</button>
          </form>
          {msg && <p role="alert" className={`mt-4 rounded-lg p-3 ${msg.ok ? "bg-brand-soft text-brand" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
          <div className="mt-6 space-y-2 text-center text-muted">
            {mode === "login" && <><p><Link href="/forgot-password" className="underline">Forgot your password?</Link></p><p>New here? <Link href={`/signup?next=${encodeURIComponent(next)}`} className="font-semibold text-brand">Create account</Link></p></>}
            {mode === "signup" && <><p>Already registered? <Link href={`/login?next=${encodeURIComponent(next)}`} className="font-semibold text-brand">Log in</Link></p><p className="text-xs">By continuing you accept the <Link href="/legal/terms" className="underline">terms</Link> and <Link href="/legal/privacy" className="underline">privacy policy</Link>.</p></>}
            {mode === "forgot" && <Link href="/login" className="underline">Back to log in</Link>}
          </div>
        </div>
      </div>
      <div className="hidden flex-col justify-center bg-ink p-14 text-white lg:flex"><h2 className="h2">The AI engine for advertising growth.</h2><ul className="mt-8 space-y-3 text-lg text-white/75"><li>AI generates campaigns from a single brief</li><li>Scoring predicts weak creative before spend</li><li>Compliance and invoice checks reduce risk</li></ul></div>
    </div>
  );
}
