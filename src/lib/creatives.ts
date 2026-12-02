import type { Design } from "./banner";

export type Creative = { id: string; tool: string; title: string; score: number | null; downloaded_at: string | null; created_at: string; output: { design?: Design; path?: string } };
export const labels: Record<string, string> = { invoice: "Invoice", banner: "Banner", "ad-creatives": "Concepts", "instant-ads": "Instant ads", copy: "Ad copy", social: "Social posts", personas: "Personas", ugc: "UGC plan", video: "Video captions", motion: "Motion video", competitors: "Competitor", compliance: "Compliance", scoring: "Score", image: "Image", localize: "Translation", "insight-summary": "Recommendations" };

export function hrefFor(c: Creative) {
  if (["banner", "ad-creatives"].includes(c.tool)) return `/app/ad-creatives?id=${c.id}`;
  if (["instant-ads", "copy", "social", "personas", "ugc", "competitors", "compliance"].includes(c.tool)) return `/app/${c.tool}?id=${c.id}`;
  return `/app/${({ invoice: "invoices", image: "images", motion: "videos", video: "videos", scoring: "scoring", localize: "templates", "insight-summary": "insights" } as Record<string, string>)[c.tool] || "library"}`;
}
