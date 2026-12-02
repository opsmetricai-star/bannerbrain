import { analyze, type AdRow } from "@/lib/metrics";

export const pct = (v: number | null) => (v === null ? "n/a" : `${(v * 100).toFixed(2)}%`);
const usd = (v: number | null) => (v === null ? "n/a" : `$${v.toFixed(2)}`);
const x = (v: number | null) => (v === null ? "n/a" : `${v.toFixed(2)}×`);

export function Report({ rows }: { rows: AdRow[] }) {
  const a = analyze(rows);
  const max = Math.max(...a.days.map((d) => d.ctr ?? 0)) || 1;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">{([["Spend", usd(a.total.spend)], ["CTR", pct(a.total.ctr)], ["Cost per result", usd(a.total.cpa)], ["Return on ad spend", x(a.total.roas)]] as const).map(([k, v]) => <div key={k} className="panel"><p className="text-muted">{k}</p><p className="mt-1 font-display text-2xl">{v}</p></div>)}</div>
      <figure className="panel"><figcaption className="mb-3 font-semibold">Daily click-through rate</figcaption><div className="flex h-44 items-end gap-[2px]">{a.days.map((d) => <div key={d.date} title={`${d.date}: ${pct(d.ctr)}`} className="min-w-0 flex-1 rounded-t bg-brand hover:bg-ink" style={{ height: `${((d.ctr ?? 0) / max) * 100}%` }} />)}</div><div className="mt-1 flex justify-between text-xs text-muted"><span>{a.days[0]?.date}</span><span>peak {pct(max)}</span><span>{a.days.at(-1)?.date}</span></div></figure>
      <div className="panel overflow-x-auto"><table className="w-full min-w-[640px] text-right"><thead><tr className="text-muted"><th className="py-2 text-left">Creative</th><th>Spend</th><th>CTR</th><th>CPC</th><th>CPA</th><th>ROAS</th><th>CTR trend</th></tr></thead><tbody>{a.creatives.map((c) => <tr key={c.name} className="border-t border-panel"><td className="py-2.5 text-left font-semibold">{c.name} {c.aboveAverage && <span className="chip">above avg</span>} {c.fatigued && <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-bold uppercase text-amber-800">fatigue</span>}</td><td>{usd(c.spend)}</td><td>{pct(c.ctr)}</td><td>{usd(c.cpc)}</td><td>{usd(c.cpa)}</td><td>{x(c.roas)}</td><td>{c.ctrChange === null ? "n/a" : `${c.ctrChange > 0 ? "+" : ""}${(c.ctrChange * 100).toFixed(0)}%`}</td></tr>)}</tbody></table><p className="mt-2 text-xs text-muted">Fatigue: click-through in the later half of the dates is at least 20% below the earlier half.</p></div>
    </div>
  );
}
