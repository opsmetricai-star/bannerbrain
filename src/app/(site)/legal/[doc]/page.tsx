import { notFound } from "next/navigation";

const docs: Record<string, [string, [string, string][]]> = {
  terms: ["Terms of Service for Online Subscribers", [["Service", "BannerBrain provides software for creating and assessing advertising material."], ["Accounts", "You are responsible for your credentials and activity in your workspace."], ["Subscriptions and credits", "Paid plans are billed monthly through Stripe. Download credits reset each billing month and do not roll over."], ["Refunds and cancellation", "Cancellation and refunds are subject to applicable law and the terms presented at Stripe checkout."], ["Content", "You must hold the rights to what you upload and must check generated output, including claims, before publishing."], ["No guarantee", "Scores, estimates and recommendations are informational and do not guarantee performance or platform approval."]]],
  privacy: ["Privacy Policy", [["What we collect", "Account details, workspace content you create or upload and usage records."], ["Processors", "We use Supabase for data and authentication, Groq or Google Gemini for AI processing and Stripe for payments."], ["AI processing", "Prompts, selected images and page text are sent to the AI provider to produce results."], ["Your choices", "Workspace content can be edited or deleted inside the product."]]],
  cookies: ["Cookies Policy", [["Essential cookies", "Used to keep you signed in securely."], ["Advertising cookies", "We do not set advertising or cross-site tracking cookies."]]],
};

export const generateStaticParams = () => Object.keys(docs).map((doc) => ({ doc }));

export default async function Page({ params }: { params: Promise<{ doc: string }> }) {
  const d = docs[(await params).doc];
  if (!d) notFound();
  return (<article className="mx-auto max-w-3xl px-4 py-14"><h1 className="h2">{d[0]}</h1><div className="card mt-8 space-y-6 p-8">{d[1].map(([h, t]) => <section key={h}><h2 className="text-xl">{h}</h2><p className="mt-2 text-muted">{t}</p></section>)}</div></article>);
}
