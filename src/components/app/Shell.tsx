"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { available } from "@/lib/features";
import { supabase } from "@/lib/supabase/client";
import { Icon, type IconName } from "../Icon";
import { Logo } from "../site/Logo";

export type Brand = { id: string; name: string; website: string; description: string; audience: string; voice: string; primary_color: string; secondary_color: string; logo_path: string | null };
export type Usage = { plan: string; status: string; credits: number; brands: number; seats: number; aiPerDay: number; creditsUsed: number; aiToday: number };
type Ctx = { orgId: string; email: string; brands: Brand[]; brand: Brand | null; setBrandId: (id: string) => void; usage: Usage | null; unread: number; refresh: () => Promise<void> };
const C = createContext<Ctx | null>(null);
export const useWorkspace = () => useContext(C)!;

const nav: [string, [string, string, IconName][]][] = [
  ["Workspace", [["/app", "Dashboard", "home"], ["/app/brands", "Brands", "grid"], ["/app/library", "Library", "folder"]]],
  ["Generate", [["/app/ad-creatives", "Ad Creatives", "spark"], ["/app/instant-ads", "Instant Ads", "bolt"], ["/app/copy", "Texts & Headlines", "text"], ["/app/social", "Social Posts", "text"], ["/app/photoshoots", "Photoshoots", "image"], ["/app/images", "AI Images", "image"], ["/app/videos", "Video Studio", "video"], ["/app/ugc", "UGC Studio", "video"], ["/app/personas", "Buyer Personas", "users"], ["/app/utilities", "Utility Suite", "grid"]]],
  ["Analyze and predict", [["/app/scoring", "Creative Scoring", "target"], ["/app/insights", "Creative Insights", "chart"], ["/app/competitors", "Competitors", "search"], ["/app/compliance", "Compliance", "check"], ["/app/invoices", "Invoice Extraction", "doc"]]],
  ["Automate", [["/app/templates", "Templates", "grid"]]],
  ["Account", [["/app/notifications", "Notifications", "bell"], ["/app/billing", "Billing & Usage", "card"], ["/app/settings", "Settings", "gear"]]],
];

export function Shell({ orgId, email, children }: { orgId: string; email: string; children: React.ReactNode }) {
  const path = usePathname();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [brandId, setBrandId] = useState("");
  const [usage, setUsage] = useState<Usage | null>(null);
  const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false);
  const refresh = useCallback(async () => {
    const sb = supabase();
    const [b, u, n] = await Promise.all([sb.from("brands").select("*").order("created_at"), sb.rpc("usage_summary"), sb.from("notifications").select("id", { count: "exact", head: true }).eq("read", false)]);
    setBrands((b.data as Brand[]) || []); setUsage(u.data as Usage); setUnread(n.count || 0);
    setBrandId((cur) => cur || b.data?.[0]?.id || "");
  }, []);
  useEffect(() => { refresh(); }, [refresh]);
  useEffect(() => { setOpen(false); }, [path]);
  const brand = brands.find((b) => b.id === brandId) || null;
  const left = usage ? Math.max(0, usage.credits - usage.creditsUsed) : null;

  return (
    <C.Provider value={{ orgId, email, brands, brand, setBrandId, usage, unread, refresh }}>
      <div className="min-h-screen lg:grid lg:grid-cols-[248px_1fr]">
        <aside className={`${open ? "block" : "hidden"} fixed inset-0 top-[62px] z-40 overflow-y-auto bg-white p-4 lg:sticky lg:top-0 lg:block lg:h-screen lg:border-r lg:border-panel`}>
          <div className="mb-5 hidden px-2 lg:block"><Logo /></div>
          {nav.map(([group, items]) => <div key={group} className="mb-4"><p className="mb-1 px-3 text-[11px] font-bold uppercase text-brand">{group}</p>{items.filter(([h]) => available(h)).map(([h, l, i]) => <Link key={h} href={h} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 font-medium ${path === h ? "bg-brand-soft text-brand" : "hover:bg-page"}`}><Icon name={i} className="size-4" />{l}{h === "/app/notifications" && unread > 0 && <span className="ml-auto rounded-full bg-brand px-2 text-[11px] text-white">{unread}</span>}</Link>)}</div>)}
          <form action="/auth/signout" method="post"><button className="btn btn-soft w-full">Log out</button></form>
        </aside>
        <div className="min-w-0">
          <header className="sticky top-0 z-50 flex h-[62px] items-center gap-3 border-b border-panel bg-white px-4 lg:px-8">
            <button className="rounded-lg bg-page px-3 py-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}><Icon name={open ? "close" : "menu"} className="size-5" /></button>
            <img src="/icon.svg" alt="BannerBrain" width={28} height={28} className="lg:hidden" />
            <label className="flex min-w-0 items-center gap-2"><span className="hidden text-muted sm:inline">Brand</span>
              <select className="input !w-auto max-w-[110px] !py-1.5 sm:max-w-[170px]" value={brandId} onChange={(e) => setBrandId(e.target.value)}><option value="">No brand</option>{brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}</select></label>
            <Link href="/app/billing" className="ml-auto whitespace-nowrap rounded-lg bg-page px-3 py-2 text-xs font-semibold">{left === null ? "…" : `${left} credits left`}</Link>
            {usage?.plan === "free" && <Link href="/app/billing" className="btn btn-primary hidden !py-2 sm:inline-flex">Upgrade</Link>}
            <span className="hidden max-w-[180px] truncate text-muted xl:inline">{email}</span>
          </header>
          <div className="mx-auto max-w-[1200px] p-4 lg:p-8">{children}</div>
        </div>
      </div>
    </C.Provider>
  );
}
