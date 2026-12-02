/** Deterministic ad copy checks. Limits are recommended display lengths and may change. */
export const platforms = {
  meta: { label: "Meta (Facebook / Instagram)", headline: 40, text: 125, description: 30 },
  google: { label: "Google Ads (responsive search)", headline: 30, text: 90, description: 90 },
  tiktok: { label: "TikTok", headline: 40, text: 100, description: 100 },
  linkedin: { label: "LinkedIn", headline: 70, text: 150, description: 100 },
} as const;
export type Platform = keyof typeof platforms;
export type Finding = { level: "fail" | "warn" | "pass"; rule: string; detail: string };

export function checkCopy(platform: Platform, headline: string, text: string): Finding[] {
  const lim = platforms[platform];
  const all = `${headline} ${text}`;
  const out: Finding[] = [];
  const add = (bad: boolean, level: "fail" | "warn", rule: string, detail: string, ok: string) => out.push(bad ? { level, rule, detail } : { level: "pass", rule, detail: ok });
  add([...headline].length > lim.headline, platform === "google" ? "fail" : "warn", "Headline length", `${[...headline].length} characters; recommended maximum is ${lim.headline}.`, `${[...headline].length}/${lim.headline} characters.`);
  add([...text].length > lim.text, platform === "google" ? "fail" : "warn", "Primary text length", `${[...text].length} characters; recommended maximum is ${lim.text}.`, `${[...text].length}/${lim.text} characters.`);
  add((all.match(/\b[A-Z]{4,}\b/g)?.length ?? 0) > 1, "warn", "Excessive capitals", "Several fully capitalised words may be rejected.", "Capitalisation looks normal.");
  add(/[!?]{2,}/.test(all) || (platform === "google" && headline.includes("!")), "warn", "Punctuation", "Repeated punctuation, or an exclamation mark in a Google headline, is often disallowed.", "Punctuation is fine.");
  add(/\b(guaranteed?|100% (safe|effective)|risk[- ]free|cures?|miracle|get rich)\b/i.test(all), "fail", "Unprovable claims", "Guarantees, cures and risk-free promises are commonly rejected.", "No high-risk guarantee wording found.");
  add(/\b(are you|do you have|your)\b[^.?!]{0,30}\b(overweight|depress\w*|debt|diabet\w*|religion|criminal|disabled|pregnan\w*)\b/i.test(all), "fail", "Personal attributes", "Do not assert or imply a viewer's sensitive attributes.", "No personal-attribute phrasing found.");
  add(/(\d+\s?% off|\bfree\b|\bsale\b|\bdiscount\b)/i.test(all) && !/(terms|t&c|conditions|ends|until)/i.test(all), "warn", "Offer terms", "Offers usually need terms or an end date nearby or on the landing page.", "No unqualified offer detected.");
  add(/\b(#1|number one|best in the world|cheapest)\b/i.test(all), "warn", "Superlatives", "Superlative claims need verifiable support.", "No unsupported superlatives found.");
  return out;
}
