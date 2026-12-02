import { LeadForm } from "@/components/site/LeadForm";
import { Cta, Faq } from "@/components/site/sections";
import { RoiCalculator } from "@/components/site/RoiCalculator";

export const metadata = { title: "ROI Calculator" };

export default function Page() {
  return (
    <>
      <section className="wrap py-14 text-center">
        <h1 className="mx-auto max-w-4xl text-4xl leading-tight text-brand lg:text-[58px] lg:leading-[64px]">See How Much Time &amp; Money BannerBrain Could Save Your Company</h1>
        <p className="lead mt-5">Answer three quick questions and get an instant <b>Return on Investment</b> estimate.</p>
      </section>
      <section className="wrap pb-16"><RoiCalculator /></section>
      <section className="wrap py-10">
        <h2 className="h2 mb-8 text-center">How our ROI calculator works</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {([["The formula", "ROI shows how many times the yearly subscription is covered: (estimated design cost − yearly plan fee) ÷ yearly plan fee."], ["What we compare", "The cost of paying a designer for the same number of creatives against twelve months of the smallest suitable plan."], ["How we estimate traditional cost", "We take the midpoint of your weekly range, convert it to a year, allow one hour per creative and multiply by an assumed hourly rate for your country."], ["Plan selection", "The upper end of your range sets the credits needed and your team size sets the seats. We pick the first plan that satisfies both."]] as const).map(([t, d]) => <div key={t} className="card p-7"><h3 className="text-xl">{t}</h3><p className="mt-3 text-muted">{d}</p></div>)}
        </div>
      </section>
      <section className="wrap grid items-center gap-10 py-14 lg:grid-cols-2">
        <div><h2 className="h2">Walk Through Your Numbers with Us</h2><p className="lead mt-4">Send us your results and use case. We will reply with clear next steps for rolling BannerBrain into your business.</p></div>
        <LeadForm kind="roi" title="Request an ROI review" button="Request review" />
      </section>
      <Faq items={[["Does the calculator include the subscription cost?", "Yes. Twelve months of the recommended plan are subtracted."], ["What if our volume changes?", "Change the weekly range, or ask us about a custom arrangement."], ["Where do the hourly rates come from?", "They are editorial assumptions for illustration. Substitute your own supplier costs when making decisions."]]} />
      <Cta />
    </>
  );
}
