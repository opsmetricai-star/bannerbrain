"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export function CookiePrefs() {
  const [show, setShow] = useState(false);
  useEffect(() => { try { if (!localStorage.getItem("bb-consent")) setShow(true); } catch {} }, []);
  const choose = (v: string) => { try { localStorage.setItem("bb-consent", v); } catch {} setShow(false); };
  if (!show) return <button onClick={() => setShow(true)} className="fixed bottom-4 left-0 z-40 cursor-pointer rounded-r-lg bg-ink px-4 py-3 text-xs font-semibold text-white">🍪 Preferences</button>;
  return (
    <div role="dialog" aria-label="Cookie preferences" className="card fixed bottom-4 right-4 z-[60] ml-4 max-w-[340px] border border-panel p-5 text-[13px] text-muted">
      BannerBrain uses essential cookies to keep you signed in. We do not run advertising trackers. Read our <Link href="/legal/cookies" className="text-brand underline">Cookies Policy</Link>.
      <div className="mt-4 flex gap-2"><button className="btn btn-primary !py-2.5" onClick={() => choose("ack")}>Got it</button><button className="btn btn-soft !py-2.5" onClick={() => choose("essential")}>Essential only</button></div>
    </div>
  );
}
