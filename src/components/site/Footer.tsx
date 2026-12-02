import Link from "next/link";
import { footerColumns } from "@/lib/nav";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-foot pt-16 lg:pt-24">
      <div className="wrap grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-4 lg:col-span-1"><Logo /><p className="mt-4 max-w-xs text-muted">The AI platform that analyzes, predicts and produces advertising for business teams.</p></div>
        {footerColumns.map((g) => (
          <div key={g.title}>
            <p className="mb-4 font-display text-base">{g.title}</p>
            <ul className="space-y-3">{g.links.map(([l, h]) => <li key={h}><Link href={h} className="text-muted hover:text-brand">{l}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <div className="wrap mt-12 border-t border-panel py-7 text-center text-muted">© {new Date().getFullYear()} BannerBrain. All rights reserved.</div>
    </footer>
  );
}
