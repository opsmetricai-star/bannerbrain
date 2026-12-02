import { LeadForm } from "@/components/site/LeadForm";
export const metadata = { title: "Contact" };
export default function Page() {
  return (<section className="mx-auto max-w-2xl px-4 py-16"><h1 className="h2 mb-4 text-center">Contact and support</h1><p className="lead mb-10 text-center">Questions about billing, refunds or a feature? Write to us.</p><LeadForm kind="contact" title="Send a message" /></section>);
}
