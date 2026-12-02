import { createHmac, timingSafeEqual } from "node:crypto";

export function verifySignature(payload: string, header: string, secret: string, now = Date.now() / 1000) {
  const parts = header.split(",").map((p) => p.split("="));
  const t = parts.find(([k]) => k === "t")?.[1];
  if (!t || Math.abs(now - Number(t)) > 300) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${t}.${payload}`).digest("hex"));
  return parts.some(([k, v]) => k === "v1" && v?.length === expected.length && timingSafeEqual(Buffer.from(v), expected));
}

export const planForAmount = (cents: number) => ({ 4700: "starter", 5700: "plus", 9700: "pro" } as const)[cents as 4700 | 5700 | 9700] ?? null;
