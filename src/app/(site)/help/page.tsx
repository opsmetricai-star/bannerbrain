import Link from "next/link";
import { Faq, homeFaq } from "@/components/site/sections";
export const metadata = { title: "Help Center" };
export default function Page() {
  return (
    <>
      <section className="wrap py-14 text-center"><h1 className="h2">Help Center</h1><div className="mt-10 grid gap-5 text-left sm:grid-cols-3">{([["Getting started", "Encode a brand, then generate the first campaign.", "/academy"], ["Billing", "Plans, credits and payment confirmation.", "/pricing"], ["Product guides", "Practical analysis on creative testing.", "/blog"]] as const).map(([t, d, h]) => <Link key={t} href={h} className="card p-7 hover:-translate-y-1"><h2 className="text-xl">{t}</h2><p className="mt-2 text-muted">{d}</p></Link>)}</div></section>
      <Faq items={[...homeFaq, ["When does my paid plan activate?", "After Stripe confirms payment to our server. Returning from checkout alone does not activate a plan."], ["Why would an image request fail?", "Image models have limited capacity. The tool reports the failure and uses no download credit."]]} />
    </>
  );
}
