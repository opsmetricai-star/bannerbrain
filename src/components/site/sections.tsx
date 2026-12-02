import Link from "next/link";
import { comparison, paidPlans } from "@/lib/plans";
import { GoogleG } from "./Logo";
import { Visual, type VisualName } from "./visuals";

export function CtaButtons({ center = false, primaryFirst = true }: { center?: boolean; primaryFirst?: boolean }) {
  const p = <Link key="p" href="/signup" className="btn btn-primary btn-lg">Try For Free Now <span aria-hidden>❖</span></Link>;
  const g = <Link key="g" href="/signup?provider=google" className="btn btn-white btn-lg"><GoogleG /> Start Free With Google</Link>;
  return <div className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${center ? "items-stretch sm:items-center sm:justify-center" : ""}`}>{primaryFirst ? [p, g] : [g, p]}</div>;
}

export type Split = { eyebrow?: string; kicker?: string; title: string; text: string; points?: string[]; visual: VisualName; flip?: boolean };

export function SplitCard({ s }: { s: Split }) {
  return (
    <section className="wrap py-8 lg:py-14">
      {s.eyebrow && <h2 className="h2 mx-auto mb-10 max-w-3xl text-center">{s.eyebrow}</h2>}
      <div className="card grid overflow-hidden lg:grid-cols-2 lg:py-16">
        <div className={`flex flex-col justify-center p-6 sm:p-10 lg:px-16 lg:py-0 ${s.flip ? "lg:order-2" : ""}`}>
          {s.kicker && <p className="eyebrow mb-1">{s.kicker}</p>}
          <h3 className="h2">{s.title}</h3>
          <p className="lead mt-5">{s.text}</p>
          {s.points && <ul className="mt-6 space-y-3">{s.points.map((p) => <li key={p} className="flex gap-3 text-base text-muted"><span className="font-bold text-brand">✓</span>{p}</li>)}</ul>}
          <div className="mt-8"><CtaButtons primaryFirst /></div>
        </div>
        <div className={`flex min-h-[360px] flex-col justify-center bg-page p-5 sm:p-10 ${s.flip ? "lg:order-1 lg:rounded-r-3xl" : "lg:rounded-l-3xl"}`}><Visual name={s.visual} /></div>
      </div>
    </section>
  );
}

export function Heading({ kicker, title, text }: { kicker?: string; title: string; text?: string }) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center lg:mb-14">
      {kicker && <p className="eyebrow mb-2">{kicker}</p>}
      <h2 className="h2">{title}</h2>
      {text && <p className="lead mx-auto mt-5 max-w-2xl">{text}</p>}
    </div>
  );
}

export function Bento({ items }: { items: { title: string; text: string; visual: VisualName; href: string }[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((i) => (
        <Link key={i.title} href={i.href} className="group flex flex-col rounded-2xl border-2 border-panel bg-white p-1 shadow-[0_18px_30px_-20px_rgba(90,150,120,.5)] transition hover:-translate-y-1 hover:border-brand/40">
          <div className="relative h-[290px] overflow-hidden rounded-xl bg-gradient-to-b from-page/60 to-white p-4"><Visual name={i.visual} /><div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-white" /></div>
          <div className="p-5"><h3 className="h3">{i.title}</h3><p className="lead mt-3 !text-base">{i.text}</p></div>
        </Link>
      ))}
    </div>
  );
}

export function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const row = [...items, ...items, ...items, ...items];
  return <div className="overflow-hidden"><div className="marquee">{row.map((x, i) => <span key={i} className={`whitespace-nowrap px-8 ${className}`}>{x}</span>)}</div></div>;
}

export function Steps({ title, steps }: { title: string; steps: { title: string; text: string; visual: VisualName }[] }) {
  return (
    <section className="wrap py-16 lg:py-24">
      <Heading title={title} />
      <ol className="space-y-6">
        {steps.map((s, i) => (
          <li key={s.title} className="card grid items-center gap-8 p-6 sm:p-10 lg:grid-cols-2 lg:p-14">
            <div><span className="grid size-12 place-items-center rounded-xl bg-brand-soft font-display text-xl text-brand">{i + 1}</span><h2 className="h3 mt-5">{s.title}</h2><p className="lead mt-4">{s.text}</p></div>
            <div className="rounded-2xl bg-page p-5"><Visual name={s.visual} /></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function QuoteWall({ title, text, cards }: { title: string; text: string; cards: [string, string, string, string][] }) {
  return (
    <section className="wrap py-16">
      <Heading title={title} />
      <div className="card mb-6 p-8 text-center lg:p-12"><p className="mx-auto max-w-4xl font-display text-2xl leading-snug lg:text-4xl">{text}</p></div>
      <div className="gap-6 sm:columns-2 lg:columns-4">
        {cards.map(([emoji, who, head, body]) => (
          <article key={who} className="card mb-6 break-inside-avoid p-6">
            <span className="grid size-12 place-items-center rounded-full bg-brand-soft text-2xl">{emoji}</span>
            <h3 className="mt-4 text-xl">{who}</h3>
            <p className="mt-3 font-semibold">{head}</p>
            <p className="mt-2 text-muted">{body}</p>
            <p className="mt-5 border-t border-panel pt-3 text-xs text-muted">Example use case</p>
          </article>
        ))}
      </div>
      <p className="mt-6 text-center"><Link href="/signup" className="btn btn-primary btn-lg">Try For Free Now</Link></p>
    </section>
  );
}

export function Ribbon() {
  return <div className="bg-ink py-3 text-white"><Marquee items={["✦ NEW WORKSPACES GET 5 FREE DOWNLOAD CREDITS", "✦ CANCEL MONTHLY PLANS ANY TIME"]} className="text-xs font-bold tracking-wide" /></div>;
}

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-24 py-10">
      <Ribbon />
      <div className="wrap pt-16">
        <Heading kicker="Fast Results, Sensible Spend" title="Pricing that Pulls Its Weight" text="Whether you are a startup, an agency or a larger team, plans are built so the work you save shows up quickly. Estimate your own numbers with the ROI calculator." />
        <p className="mx-auto mb-8 w-max rounded-xl bg-white p-1.5"><span className="inline-block rounded-lg bg-ink px-6 py-2.5 font-bold text-white">Monthly billing</span></p>
        <div className="grid gap-6 lg:grid-cols-3">
          {paidPlans.map((p) => (
            <div key={p.id} className={`card relative flex flex-col p-8 ${p.popular ? "ring-2 ring-brand" : ""}`}>
              {p.popular && <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand px-4 py-1 text-xs font-bold text-white">Most Popular</span>}
              <h3 className="text-2xl">{p.name} Plan</h3>
              <p className="mt-3 min-h-12 text-muted">{p.blurb}</p>
              <p className="mt-6 text-xs font-bold uppercase text-muted">Great for</p>
              <ul className="mt-2 min-h-14">{p.goodFor.map((g) => <li key={g}><span className="text-brand">✓</span> {g}</li>)}</ul>
              <p className="mt-4 rounded-lg bg-page p-3"><span className="block text-xs text-muted">Monthly credits</span><b>{p.credits} credits / month</b></p>
              <p className="mt-6"><span className="font-display text-5xl">${p.price}</span><span className="text-muted"> /month</span></p>
              <Link href={`/app/billing?plan=${p.id}`} className={`btn mt-6 w-full ${p.popular ? "btn-primary" : "btn-soft"}`}>Choose {p.name}</Link>
              <p className="mt-3 text-center text-xs text-muted">Billed monthly through Stripe</p>
            </div>
          ))}
        </div>
        <div className="card mt-6 flex flex-col items-start justify-between gap-4 !bg-ink p-8 text-white md:flex-row md:items-center">
          <div><h3 className="text-2xl">Enterprise plan</h3><p className="mt-2 text-white/70">Custom credit volumes, seat counts and onboarding for larger organisations.</p></div>
          <Link href="/enterprise#contact-sales" className="btn btn-primary">Talk to sales</Link>
        </div>
        <div className="card mt-10 overflow-x-auto p-4 sm:p-8">
          <table className="w-full min-w-[520px] text-left">
            <thead><tr><th className="py-3 font-display text-lg">Compare plans</th>{paidPlans.map((p) => <th key={p.id} className="px-3 text-center font-display text-lg">{p.name}</th>)}</tr></thead>
            <tbody>{comparison.map(([name, vals]) => <tr key={name} className="border-t border-panel"><td className="py-3.5">{name}</td>{vals.map((v, i) => <td key={i} className="text-center font-semibold">{v === true ? <span className="text-brand">✓</span> : v}</td>)}</tr>)}</tbody>
          </table>
          <p className="mt-4 text-xs text-muted">*AI image generation depends on availability and quota at our model provider.</p>
        </div>
        <p className="mt-6 text-center text-muted">Curious how quickly BannerBrain could pay for itself? <Link href="/roi-calculator" className="text-brand underline">Estimate your return here</Link>.</p>
      </div>
      <div className="mt-14"><Ribbon /></div>
    </section>
  );
}

export const homeFaq: [string, string][] = [
  ["What is a “credit”?", "A credit is spent when you download a finished creative. Plans include a monthly allowance that resets each month. Previewing and editing designs does not spend credits."],
  ["What are “brands”?", "A brand stores your name, logo, colours, voice and audience. Every tool reads it, so output stays recognisably yours."],
  ["Can I generate without limit?", "AI requests have a generous daily cap that depends on your plan. This protects service quality. Editing layouts in the studio is not capped."],
  ["Which images can I use?", "Upload your own product photos and logos, or generate images with AI where your plan and our model provider's quota allow."],
  ["What does the text generator do?", "It writes headlines, primary text and calls to action using established frameworks such as AIDA, PAS and BAB, guided by your brand profile."],
  ["What is in Creative Insights?", "Upload a CSV export from your ad platform and BannerBrain calculates CTR, cost per result and return, ranks creatives and flags signs of fatigue."],
  ["How many people can use one account?", "Starter includes one seat, Plus three and Pro ten. Invite teammates from Settings."],
  ["How do I cancel or ask for a refund?", "Contact us through the support form with your account email. Refund requests are reviewed individually, subject to the subscriber terms."],
  ["Do you connect directly to ad platforms?", "Not yet. You can download correctly sized files for each placement and import performance data by CSV."],
];

export function Faq({ items = homeFaq }: { items?: [string, string][] }) {
  return (
    <section className="wrap py-16 lg:py-24">
      <Heading title="FAQ" text="Your questions, answered. The details you need to get more from BannerBrain." />
      <div className="mx-auto max-w-3xl space-y-3">
        {items.map(([q, a]) => <details key={q} className="card !rounded-xl p-5"><summary className="flex justify-between gap-4"><h3 className="text-lg">{q}</h3><span className="plus text-2xl leading-6 text-brand transition">+</span></summary><p className="mt-3 text-muted">{a}</p></details>)}
        <p className="pt-4 text-center text-muted">More answers live in the <Link href="/help" className="text-brand underline">Help Center</Link>.</p>
      </div>
    </section>
  );
}

export function Cta() {
  return (
    <section className="wrap pb-20 pt-6">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-16 text-center text-white lg:py-28">
        <div className="absolute -left-24 -top-24 size-80 rounded-full bg-brand/40 blur-3xl" /><div className="absolute -bottom-32 -right-16 size-96 rounded-full bg-emerald-300/25 blur-3xl" />
        <div className="relative"><h2 className="h2 mx-auto max-w-2xl">Your next winning ad is a few clicks away</h2><p className="mx-auto mt-4 max-w-xl text-white/70">Set up a brand, generate a batch and score it before you spend a cent on media.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link href="/signup" className="btn btn-primary btn-lg">Try For Free Now</Link><Link href="/app/ad-creatives" className="btn btn-white btn-lg">Generate Ad Creatives</Link></div></div>
      </div>
    </section>
  );
}
