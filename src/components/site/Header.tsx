"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { featureColumns, solutionGroups, type Group } from "@/lib/nav";
import { Icon } from "../Icon";
import { GoogleG, Logo } from "./Logo";

function MenuGroup({ g }: { g: Group }) {
  return (
    <div className="mb-6">
      <p className="mb-4 h-4 text-xs font-medium uppercase text-brand">{g.label}</p>
      <ul className="space-y-5">
        {g.items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="group flex gap-2.5">
              <span className="w-5 pt-0.5"><Icon name={i.icon} /></span>
              <span>
                <span className="font-display text-base group-hover:text-brand">{i.title}{i.badge && <span className="ml-2 rounded bg-brand-soft px-1.5 py-0.5 font-sans text-[10px] font-bold uppercase text-brand">{i.badge}</span>}</span>
                <span className="block text-[13px] text-ink-2">{i.text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState<"f" | "s" | null>(null);
  const [mobile, setMobile] = useState(false);
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);

  const trigger = (id: "f" | "s", label: string) => (
    <button onClick={() => setOpen(open === id ? null : id)} onMouseEnter={() => setOpen(id)} aria-expanded={open === id}
      className={`flex cursor-pointer items-center gap-2 rounded-lg px-4 py-3 ${open === id ? "bg-page" : ""}`}>
      {label}<span aria-hidden className={`size-1.5 border-b-2 border-r-2 border-current transition ${open === id ? "-rotate-[135deg]" : "-translate-y-0.5 rotate-45"}`} />
    </button>
  );
  const link = (href: string, label: string) => (
    <Link href={href} onMouseEnter={() => setOpen(null)} className={`rounded-lg px-3.5 py-3 hover:text-brand ${path === href ? "text-brand" : ""}`}>{label}</Link>
  );

  return (
    <>
      <div className="bg-ink px-4 py-3 text-center text-[13px] text-white">
        <b>AI-native advertising platform</b>: new workspaces include 5 download credits.<Link href="/signup" className="ml-3 whitespace-nowrap font-semibold underline">Sign up</Link>
      </div>
      <header className="sticky top-0 z-50 px-3 pt-3 lg:pt-4" onMouseLeave={() => setOpen(null)}>
        <div className="relative mx-auto max-w-[1250px]">
          <nav className="flex items-center justify-between rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_-22px_rgba(150,100,120,.45)] lg:px-6 xl:py-6">
            <Logo />
            <div className="hidden items-center text-sm font-medium xl:flex">
              {trigger("f", "Features")}{trigger("s", "Solutions")}{link("/enterprise", "Enterprise")}{link("/roi-calculator", "ROI Calculator")}{link("/pricing", "Pricing")}
            </div>
            <div className="hidden items-center gap-2 text-sm font-medium xl:flex">
              {link("/login", "Log in")}
              <Link href="/signup" className="btn btn-soft">Sign up</Link>
              <Link href="/signup?provider=google" className="btn btn-white">Sign up with <GoogleG /></Link>
            </div>
            <div className="flex gap-2 xl:hidden">
              <Link href="/signup" className="btn btn-soft whitespace-nowrap !px-4 !py-3">Sign up</Link>
              <button className="w-11 rounded-lg bg-page text-lg" onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile}><Icon name={mobile ? "close" : "menu"} className="size-5" /></button>
            </div>
          </nav>
          {open && (
            <div className={`absolute top-full hidden max-h-[72vh] overflow-y-auto rounded-2xl bg-white p-11 pb-5 shadow-2xl xl:block ${open === "f" ? "inset-x-0" : "left-[140px] w-[640px]"}`}>
              {open === "f" ? (
                <div className="grid grid-cols-4 gap-8">{featureColumns.map((col, i) => <div key={i}>{col.map((g) => <MenuGroup key={g.label} g={g} />)}</div>)}</div>
              ) : (
                <div className="grid grid-cols-[1fr_245px] gap-10">
                  <div>{solutionGroups.map((g) => <MenuGroup key={g.label} g={g} />)}</div>
                  <Link href="/client-stories/sample-playbook" className="mb-6 flex flex-col justify-between rounded-xl bg-ink p-6 text-white">
                    <span className="chip self-start !bg-white/10 !text-pink-300">Playbook</span>
                    <span className="font-display text-2xl leading-8">How a fashion brand can evaluate thirty ad concepts in a week</span>
                    <span><b className="font-display text-3xl">10×3</b><span className="block text-xs uppercase text-white/50">angles × formats</span></span>
                  </Link>
                </div>
              )}
            </div>
          )}
          {mobile && (
            <div className="absolute inset-x-0 top-full mt-2 max-h-[75vh] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl xl:hidden">
              <details className="border-b border-panel py-3"><summary className="flex justify-between text-base font-semibold">Features <span className="plus">+</span></summary><div className="grid gap-x-6 pt-4 sm:grid-cols-2">{featureColumns.flat().map((g, i) => <MenuGroup key={i} g={g} />)}</div></details>
              <details className="border-b border-panel py-3"><summary className="flex justify-between text-base font-semibold">Solutions <span className="plus">+</span></summary><div className="pt-4">{solutionGroups.map((g) => <MenuGroup key={g.label} g={g} />)}</div></details>
              {([["/enterprise", "Enterprise"], ["/roi-calculator", "ROI Calculator"], ["/pricing", "Pricing"], ["/login", "Log in"]] as const).map(([h, l]) => <Link key={h} href={h} className="block border-b border-panel py-3 text-base font-semibold">{l}</Link>)}
              <Link href="/signup?provider=google" className="btn btn-white mt-4 w-full border border-panel">Sign up with <GoogleG /></Link>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
