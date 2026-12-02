"use client";
import Link from "next/link";
import { useState } from "react";
import { estimateRoi, hourlyRates, teamBuckets, volumeBuckets } from "@/lib/roi";

export function RoiCalculator() {
  const [country, setCountry] = useState("");
  const [team, setTeam] = useState("");
  const [vol, setVol] = useState("");
  const r = country && team && vol ? estimateRoi(country, Number(team), Number(vol)) : null;
  const money = (n: number) => `$${n.toLocaleString("en-US")}`;
  const select = (label: string, value: string, set: (v: string) => void, options: [string, string][]) => (
    <label className="block"><span className="label">{label}</span><select className="input" value={value} onChange={(e) => set(e.target.value)}><option value="">Please select</option>{options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></label>
  );
  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="card space-y-6 !rounded-xl p-6 sm:p-8">
        <h3 className="border-b border-panel pb-4 text-xl">Calculate your Return on Investment</h3>
        {select("Country of operation", country, setCountry, Object.keys(hourlyRates).map((c) => [c, c]))}
        {select("Number of team members who will use BannerBrain", team, setTeam, teamBuckets.map((t) => [String(t.seats), t.label]))}
        {select("How many creatives do you need per week on average?", vol, setVol, volumeBuckets.map((v, i) => [String(i), v.label]))}
        <p className="text-xs text-muted">Estimates only, based on assumed designer rates and one hour per creative. They are not a promise of savings.</p>
      </div>
      <div className="text-center" aria-live="polite">
        <h2 className="h3">Your Return on Investment with BannerBrain</h2>
        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          {([["Cost savings", r ? money(r.savings) : "$--"], ["Time saved", r ? `${r.hours.toLocaleString("en-US")} h` : "-- hours"], ["ROI", r ? `${r.roi.toFixed(1)}×` : "--"]] as const).map(([a, b]) => <div key={a} className="card !rounded-xl p-5"><p className="text-muted">{a}</p><p className="mt-2 font-display text-3xl">{b}</p></div>)}
        </div>
        <p className="mt-2 text-xs text-muted">Currency in USD · annual estimates</p>
        <div className="card mt-6 !rounded-xl !bg-ink p-8 text-white">
          <p className="text-white/70">Your recommended plan</p>
          <p className="mt-2 font-display text-4xl">{r ? `${r.plan.name} · $${r.plan.price}/mo` : "$ -- /m"}</p>
          <p className="mt-3 text-sm text-white/70">{!r ? "Complete the details on the left to see a plan." : r.covers ? "Covers your seats and creative volume." : "Your volume exceeds our standard plans. Ask us about Enterprise."}</p>
          <Link href="/signup" className="btn btn-primary mt-5">Try for free now</Link>
        </div>
      </div>
    </div>
  );
}
