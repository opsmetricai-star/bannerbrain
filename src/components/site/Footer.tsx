import Link from "next/link";
import { footerColumns } from "@/lib/nav";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-foot pt-16 lg:pt-28">
      <div className="wrap grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr_1.2fr]">
        <div className="col-span-2 md:col-span-4 lg:col-span-1">
          <Logo />
          <p className="mt-6 inline-block rounded-lg border border-panel bg-white px-3 py-2">🌐 English</p>
          <p className="mt-6 font-display text-lg">Need help?</p>
          <p className="text-muted">Reach us through the <Link className="text-brand underline" href="/contact">contact form</Link></p>
        </div>
        {footerColumns.map((col, i) => (
          <div key={i}>{col.map((g) => (
            <div key={g.title} className="mb-8">
              <p className="mb-4 font-display text-base">{g.title}</p>
              <ul className="space-y-3">{g.links.map(([l, h]) => <li key={h}><Link href={h} className="text-muted hover:text-brand">{l}</Link></li>)}</ul>
            </div>
          ))}</div>
        ))}
      </div>
      <div className="wrap mt-10 border-t border-panel py-7 text-center text-muted">© {new Date().getFullYear()} BannerBrain | All rights reserved.</div>
    </footer>
  );
}
