import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, type Article } from "@/content/articles";
import { Cta } from "./sections";
import { Shot } from "./visuals";

export function ArticleList({ section, title, text }: { section: Article["section"]; title: string; text: string }) {
  return (
    <>
      <section className="wrap py-14"><h1 className="h1 text-center">{title}</h1><p className="lead mt-4 text-center">{text}</p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">{articles.filter((a) => a.section === section).map((a, i) => <Link key={a.slug} href={`/${section}/${a.slug}`} className="card overflow-hidden transition hover:-translate-y-1"><Shot kind={(["chair", "phones", "plant"] as const)[i % 3]} scene={(["mint", "forest", "lime"] as const)[i % 3]} className="aspect-video w-full !rounded-none" /><div className="p-6"><h2 className="text-2xl">{a.title}</h2><p className="mt-2 text-muted">{a.summary}</p></div></Link>)}</div>
      </section>
      <Cta />
    </>
  );
}

export function ArticleView({ section, slug }: { section: Article["section"]; slug: string }) {
  const a = articles.find((x) => x.section === section && x.slug === slug);
  if (!a) notFound();
  return (<><article className="mx-auto max-w-3xl px-4 py-14"><Link href={`/${section}`} className="text-brand">← Back</Link><h1 className="h2 mt-4">{a.title}</h1><p className="lead mt-4">{a.summary}</p><div className="card mt-8 space-y-7 p-8">{a.body.map(([h, t]) => <div key={h}><h2 className="text-2xl">{h}</h2><p className="mt-2 text-base text-muted">{t}</p></div>)}</div></article><Cta /></>);
}
