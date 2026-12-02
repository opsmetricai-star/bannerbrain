import Link from "next/link";
import { features } from "@/content/pages";
import { Cta, CtaButtons, Faq, homeFaq, Pricing, SplitCard } from "./sections";
import { Visual } from "./visuals";

export function FeatureView({ slug }: { slug: string }) {
  const p = features[slug];
  return (
    <>
      <section className="wrap rise grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
        <div className="text-center lg:text-left">
          <p className="eyebrow mb-3">{p.title}</p>
          <h1 className="text-[38px] leading-[1.1] lg:text-6xl">{p.h1}</h1>
          <p className="lead mt-6">{p.sub}</p>
          <div className="mt-8 flex justify-center lg:justify-start"><CtaButtons /></div>
          <p className="mt-5"><Link href={p.tool} className="font-semibold text-brand underline">Open this tool in your workspace →</Link></p>
        </div>
        <div className="card min-w-0 p-4 sm:p-6"><div className="rounded-2xl bg-page p-4"><Visual name={p.hero === "hero" ? "gallery" : p.hero} /></div><p className="pt-3 text-center text-[11px] text-muted">Illustrative interface with sample content</p></div>
      </section>
      {p.rows.map(([kicker, title, text, points, visual], i) => <SplitCard key={title} s={{ kicker, title, text, points: points.split("|"), visual, flip: i % 2 === 1 }} />)}
      <section className="wrap py-14">
        <h2 className="h2 mb-10 text-center">What You Can Make with BannerBrain</h2>
        <div className="card p-5 sm:p-8"><Visual name="gallery" /></div>
      </section>
      <Pricing />
      <Faq items={[...p.faq, ...homeFaq]} />
      <Cta />
    </>
  );
}
