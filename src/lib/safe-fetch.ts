import { lookup } from "node:dns/promises";
import { BlockList, isIP } from "node:net";

const blocked = new BlockList();
for (const [net, bits] of [["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12], ["192.0.0.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["224.0.0.0", 3]] as const) blocked.addSubnet(net, bits, "ipv4");
for (const [net, bits] of [["::", 96], ["fc00::", 7], ["fe80::", 10], ["ff00::", 8], ["64:ff9b::", 96], ["2002::", 16]] as const) blocked.addSubnet(net, bits, "ipv6");

async function assertPublic(url: URL) {
  if (!["http:", "https:"].includes(url.protocol) || url.username || (url.port && !["80", "443"].includes(url.port))) throw new UserError("Only public http(s) addresses are allowed.");
  const host = url.hostname.replace(/^\[|\]$/g, "");
  const addrs = isIP(host) ? [{ address: host, family: isIP(host) }] : await lookup(host, { all: true }).catch(() => { throw new UserError("That address could not be found."); });
  for (const a of addrs) if (blocked.check(a.address, a.family === 6 ? "ipv6" : "ipv4")) throw new UserError("That address is not publicly reachable.");
}

export class UserError extends Error {}

/** Fetch readable text from a public web page. Redirects are re-validated hop by hop. */
export async function readPage(input: string) {
  let url = new URL(input);
  for (let hop = 0; hop < 4; hop++) {
    await assertPublic(url);
    const res = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(12000), headers: { "user-agent": "BannerBrainBot/1.0", accept: "text/html" } }).catch(() => { throw new UserError("The page did not respond."); });
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) { url = new URL(res.headers.get("location")!, url); continue; }
    if (!res.ok || !/text\/(html|plain)/.test(res.headers.get("content-type") || "")) throw new UserError(`Could not read that page (status ${res.status}).`);
    const chunks: Uint8Array[] = []; let size = 0;
    for await (const c of res.body as unknown as AsyncIterable<Uint8Array>) { chunks.push(c); size += c.length; if (size > 1_500_000) break; }
    return { url: url.href, ...extract(Buffer.concat(chunks).toString("utf8")) };
  }
  throw new UserError("Too many redirects.");
}

export function extract(html: string) {
  const pick = (re: RegExp) => (html.match(re)?.[1] || "").replace(/\s+/g, " ").trim();
  const text = html.replace(/<(script|style|noscript|svg)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
  return { title: pick(/<title[^>]*>([\s\S]*?)<\/title>/i), description: pick(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']*)/i), text: text.slice(0, 9000) };
}
