import { notFound } from "next/navigation";

const docs: Record<string, [string, [string, string][]]> = {
  terms: ["Terms of Service for Online Subscribers", [["Service", "BannerBrain provides software for creating and assessing advertising material."], ["Accounts", "You are responsible for your credentials and activity in your workspace."], ["Subscriptions and credits", "Paid plans are billed monthly through Stripe. Download credits reset each billing month and do not roll over."], ["Refunds and cancellation", "Contact support to cancel or request a refund. Requests are reviewed individually and subject to applicable law."], ["Content", "You must hold the rights to what you upload and must check generated output, including claims, before publishing."], ["No guarantee", "Scores, estimates and recommendations are informational and do not guarantee performance or platform approval."]]],
  "enterprise-terms": ["Terms of Service for Enterprises", [["Order forms", "Enterprise volumes, fees and service levels are set out in a signed order form, which prevails over these terms."], ["Data", "Customer data remains the customer's. Processing terms are agreed in writing."], ["Use", "Authorised users must comply with applicable advertising law."]]],
  privacy: ["Privacy Policy", [["What we collect", "Account details, workspace content you create or upload, usage records and form submissions."], ["Processors", "We use Supabase for data and authentication, Google Gemini for AI processing and Stripe for payments."], ["AI processing", "Prompts, selected images and page text are sent to the AI provider to produce results."], ["Your choices", "Contact us to access, correct or delete your data."]]],
  cookies: ["Cookies Policy", [["Essential cookies", "Used to keep you signed in securely."], ["Local storage", "Remembers your notice choice."], ["Advertising cookies", "We do not set advertising or cross-site tracking cookies."]]],
  notice: ["Legal Notice", [["Operator", "The legal entity, registered address and registration number must be added by the operator before launch."], ["Intellectual property", "BannerBrain and its site content belong to the operator."]]],
};

export const generateStaticParams = () => Object.keys(docs).map((doc) => ({ doc }));

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  const d = docs[(await params).doc];
  if (!d) notFound();
  return (<article className="mx-auto max-w-3xl px-4 py-14"><h1 className="h2">{d[0]}</h1><p className="mt-3 rounded-lg bg-amber-50 p-3 text-amber-800">Draft text. Have it reviewed by a qualified lawyer before relying on it.</p><div className="card mt-8 space-y-6 p-8">{d[1].map(([h, t]) => <section key={h}><h2 className="text-xl">{h}</h2><p className="mt-2 text-muted">{t}</p></section>)}</div></article>);
}
