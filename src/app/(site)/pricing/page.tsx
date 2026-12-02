import { Cta, Faq, Pricing } from "@/components/site/sections";
export const metadata = { title: "Pricing" };
export default function Page() {
  return (<><section className="px-4 pt-12 text-center"><h1 className="h1">Simple, honest pricing</h1><p className="lead mt-4">Start free with 5 download credits. Upgrade when your testing picks up.</p></section><Pricing /><Faq /><Cta /></>);
}
