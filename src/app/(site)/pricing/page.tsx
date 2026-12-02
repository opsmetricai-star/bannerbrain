import { Cta, Faq, Pricing } from "@/components/site/sections";
export const metadata = { title: "Pricing" };
export default function Page() {
  return (<><section className="px-4 pt-12 text-center"><h1 className="h1">AI capacity, priced for teams</h1><p className="lead mt-4">Every new workspace includes 5 download credits. Scale capacity as production volume grows.</p></section><Pricing /><Faq /><Cta /></>);
}
