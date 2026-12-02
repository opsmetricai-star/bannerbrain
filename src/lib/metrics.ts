/** Exact, deterministic ad performance maths. */
export type AdRow = { creative: string; date: string; impressions: number; clicks: number; spend: number; conversions: number; revenue: number };
const COLS = ["creative", "date", "impressions", "clicks", "spend", "conversions", "revenue"] as const;

function splitLine(line: string) {
  const out: string[] = []; let cur = "", q = false;
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (c === '"') { if (q && line[i + 1] === '"') { cur += '"'; i++; } else q = !q; }
    else if (c === "," && !q) { out.push(cur); cur = ""; }
    else cur += c;
  }
  out.push(cur);
  return out.map((s) => s.trim());
}

export function parseCsv(csv: string): AdRow[] {
  const lines = csv.replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) throw new Error("The file has no data rows.");
  if (lines.length > 5001) throw new Error("Please upload 5,000 rows or fewer.");
  const head = splitLine(lines[0]).map((h) => h.toLowerCase());
  const missing = COLS.filter((c) => !head.includes(c));
  if (missing.length) throw new Error(`Missing columns: ${missing.join(", ")}`);
  return lines.slice(1).map((l, i) => {
    const cells = splitLine(l);
    const get = (c: string) => cells[head.indexOf(c)] ?? "";
    const num = (c: string) => { const raw = get(c).replace(/[$,\s]/g, ""); const n = Number(raw); if (raw === "" || !Number.isFinite(n) || n < 0) throw new Error(`Row ${i + 2}: "${c}" must be a non-negative number.`); return n; };
    if (!get("creative") || Number.isNaN(Date.parse(get("date")))) throw new Error(`Row ${i + 2}: creative name and a valid date are required.`);
    return { creative: get("creative"), date: new Date(get("date")).toISOString().slice(0, 10), impressions: num("impressions"), clicks: num("clicks"), spend: num("spend"), conversions: num("conversions"), revenue: num("revenue") };
  });
}

const div = (a: number, b: number) => (b ? a / b : null);
function totals(rows: AdRow[]) {
  const s = rows.reduce((t, r) => ({ impressions: t.impressions + r.impressions, clicks: t.clicks + r.clicks, spend: t.spend + r.spend, conversions: t.conversions + r.conversions, revenue: t.revenue + r.revenue }), { impressions: 0, clicks: 0, spend: 0, conversions: 0, revenue: 0 });
  return { ...s, ctr: div(s.clicks, s.impressions), cpc: div(s.spend, s.clicks), cpa: div(s.spend, s.conversions), roas: div(s.revenue, s.spend) };
}

export function analyze(rows: AdRow[]) {
  const total = totals(rows);
  const names = [...new Set(rows.map((r) => r.creative))];
  const creatives = names.map((name) => {
    const own = rows.filter((r) => r.creative === name);
    const dates = [...new Set(own.map((r) => r.date))].sort();
    let change: number | null = null;
    if (dates.length >= 4) {
      const cut = dates[Math.floor(dates.length / 2)];
      const early = totals(own.filter((r) => r.date < cut)).ctr, late = totals(own.filter((r) => r.date >= cut)).ctr;
      if (early && late !== null) change = (late - early) / early;
    }
    const t = totals(own);
    return { name, ...t, ctrChange: change, fatigued: change !== null && change <= -0.2, aboveAverage: (t.ctr ?? 0) > (total.ctr ?? 0) };
  }).sort((a, b) => (b.roas ?? 0) - (a.roas ?? 0) || (b.ctr ?? 0) - (a.ctr ?? 0));
  const days = [...new Set(rows.map((r) => r.date))].sort().map((date) => ({ date, ...totals(rows.filter((r) => r.date === date)) }));
  return { total, creatives, days };
}

export const sampleCsv = () => {
  const out = ["creative,date,impressions,clicks,spend,conversions,revenue"];
  for (let d = 1; d <= 10; d++) {
    const date = `2026-11-${String(d).padStart(2, "0")}`;
    out.push(`Benefit headline,${date},4000,${100 + d * 2},40,6,240`, `Discount banner,${date},5000,${160 - d * 9},55,5,170`, `Lifestyle photo,${date},3000,60,25,2,70`);
  }
  return out.join("\n");
};
