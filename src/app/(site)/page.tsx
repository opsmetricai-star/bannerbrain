import { Bento, CtaButtons, Cta, Faq, Heading, Marquee, Pricing, QuoteWall, SplitCard, Steps } from "@/components/site/sections";
import { Icon } from "@/components/Icon";
import { Visual } from "@/components/site/visuals";
import { homeBento, homeSplits, homeSteps, useCaseCards } from "@/content/home";

export default function Home() {
  return (
    <>
      <section className="rise flex flex-col px-4 pt-8 text-center lg:pt-14">
        <h1 className="h1">The AI engine for<br />advertising growth</h1>
        <p className="lead mx-auto mt-6 max-w-3xl lg:!text-xl">BannerBrain analyzes your market, generates campaigns, predicts weak creative and helps your team decide what earns budget.</p>
        <div className="mt-8"><div className="hidden sm:block"><CtaButtons center primaryFirst={false} /></div><div className="sm:hidden"><CtaButtons center /></div></div>
        <p className="order-first mb-8 flex flex-wrap sm:order-none sm:mb-0 sm:mt-8 items-center justify-center gap-3 text-base text-muted">
          <span className="flex -space-x-2" aria-hidden>{(["chart", "target", "users", "bolt"] as const).map((e) => <span key={e} className="grid size-8 place-items-center rounded-full border-2 border-white bg-brand-soft text-brand"><Icon name={e} /></span>)}</span>
          <span>Built for <b>marketing teams, operators and agencies</b></span>
        </p>
      </section>

      <section className="py-12">
        <p className="mb-6 text-center text-muted">AI-composed creative for <b>high-value placements</b>, including:</p>
        <Marquee items={["Meta Feed", "Instagram Stories", "TikTok", "Google Display", "LinkedIn", "Pinterest", "YouTube", "X Ads"]} className="font-display text-2xl text-muted/70" />
        <div className="wrap mt-12"><Visual name="hero" /></div>
      </section>

      <section className="px-4 py-16 text-center lg:py-24">
        <h2 className="h2 mx-auto max-w-3xl">AI Analyzes Your Website and Builds the Campaign</h2>
        <form action="/signup" className="card mx-auto mt-10 flex max-w-2xl flex-col gap-3 !rounded-2xl p-3 sm:flex-row">
          <label htmlFor="scan" className="sr-only">Website address</label>
          <input id="scan" name="url" required type="url" aria-describedby="scan" placeholder="https://yourwebsite.com" className="input flex-1 !border-0 !text-base" />
          <button className="btn btn-primary">Sign up</button>
        </form>
      </section>

      <section className="bg-white py-16 lg:py-24">
        <div className="wrap">
          <Heading title="One AI System for the Entire Creative Operation" text="Generation, prediction, intelligence and compliance work from the same brand context, cutting cost and cycle time." />
          <Bento items={homeBento} />
          <div className="mt-12"><CtaButtons center /></div>
        </div>
      </section>

      <div className="pt-10">{homeSplits.map((s) => <SplitCard key={s.title} s={s} />)}</div>
      <Steps title="From Brief to Decision in Three Steps" steps={homeSteps} />

      <section className="wrap py-12 text-center">
        <Heading title="Built into Your Operating Stack" text="Bring in product imagery, webpages and performance exports. Take out decisions and production-ready assets." />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{([["image", "PNG and WebM export"], ["chart", "CSV performance import"], ["search", "AI webpage analysis"], ["card", "Secure Stripe billing"]] as const).map(([i, t]) => <div key={t} className="card p-8"><Icon name={i} className="size-9 text-brand" /><p className="mt-4 font-display text-xl">{t}</p></div>)}</div>
      </section>

      <QuoteWall title="Deployed Where Marketing Drives the Business" text="BannerBrain gives every business team the production capacity and analytical judgment of a far larger organization." cards={useCaseCards} />
      <Pricing />
      <Faq />
      <Cta />
    </>
  );
}
