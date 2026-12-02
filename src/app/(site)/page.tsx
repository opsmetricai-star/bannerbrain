import { Bento, CtaButtons, Cta, Faq, Heading, Marquee, Pricing, QuoteWall, SplitCard, Steps } from "@/components/site/sections";
import { Visual } from "@/components/site/visuals";
import { homeBento, homeSplits, homeSteps, useCaseCards } from "@/content/home";

export default function Home() {
  return (
    <>
      <section className="rise flex flex-col px-4 pt-8 text-center lg:pt-14">
        <h1 className="h1">The smarter AI tool<br />for advertising</h1>
        <p className="lead mx-auto mt-6 max-w-3xl lg:!text-xl">Generate ad banners, copy, photoshoots and videos built to hold their own against your competitors.</p>
        <div className="mt-8"><div className="hidden sm:block"><CtaButtons center primaryFirst={false} /></div><div className="sm:hidden"><CtaButtons center /></div></div>
        <p className="order-first mb-8 flex flex-wrap sm:order-none sm:mb-0 sm:mt-8 items-center justify-center gap-3 text-base text-muted">
          <span className="flex -space-x-2" aria-hidden>{["🛍️", "🧑‍💻", "🌱", "👩‍🎨"].map((e) => <span key={e} className="grid size-8 place-items-center rounded-full border-2 border-white bg-brand-soft">{e}</span>)}</span>
          <span>Made for <b>shops, marketers, agencies</b> and founders</span>
        </p>
      </section>

      <section className="py-12">
        <p className="mb-6 text-center text-muted">Creatives sized for the <b>placements you actually buy</b>, including:</p>
        <Marquee items={["Meta Feed", "Instagram Stories", "TikTok", "Google Display", "LinkedIn", "Pinterest", "YouTube", "X Ads"]} className="font-display text-2xl text-muted/70" />
        <div className="wrap mt-12"><Visual name="hero" /></div>
      </section>

      <section className="px-4 py-16 text-center lg:py-24">
        <h2 className="h2 mx-auto max-w-3xl">Scan Your Website and Turn It into AI-Built Ads</h2>
        <form action="/app/instant-ads" className="card mx-auto mt-10 flex max-w-2xl flex-col gap-3 !rounded-2xl p-3 sm:flex-row">
          <label htmlFor="scan" className="sr-only">Website address</label>
          <input id="scan" name="url" required type="url" placeholder="https://yourwebsite.com" className="input flex-1 !border-0 !text-base" />
          <button className="btn btn-primary">Generate your ads now</button>
        </form>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="wrap">
          <Heading title="Your All-in-One Marketing Engine" text="From ad creatives and product photoshoots to competitor research and creative scoring, everything you need to grow your marketing sits in one workspace." />
          <Bento items={homeBento} />
          <div className="mt-12"><CtaButtons center /></div>
        </div>
      </section>

      <div className="pt-10">{homeSplits.map((s) => <SplitCard key={s.title} s={s} />)}</div>
      <Steps title="3 easy steps to studio-quality ads" steps={homeSteps} />

      <section className="wrap py-12 text-center">
        <Heading title="Fits the Way You Already Work" text="No lock-in and no special file formats. Bring product photos and performance exports in, and take finished assets out." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{([["🖼️", "PNG & WebM export"], ["📑", "CSV performance import"], ["🔗", "Website URL scanning"], ["💳", "Secure Stripe billing"]] as const).map(([i, t]) => <div key={t} className="card p-8"><span className="text-4xl">{i}</span><p className="mt-4 font-display text-xl">{t}</p></div>)}</div>
      </section>

      <QuoteWall title="Built for Every Kind of Marketer Using AI Ad Creative" text="Good advertising should not depend on having a design department. BannerBrain gives small teams the range of a much larger one." cards={useCaseCards} />
      <Pricing />
      <Faq />
      <Cta />
    </>
  );
}
