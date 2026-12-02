import { InfoPage } from "@/components/site/InfoPage";
import { Bento, Heading } from "@/components/site/sections";
import { homeBento } from "@/content/home";
export const metadata = { title: "Enterprise" };
export default function Page() {
  return (
    <InfoPage h1="The All-in-One AI Platform for Larger Teams" sub="Bring creative production, scoring and research into one governed workspace, with volumes agreed around your needs."
      splits={[
        { title: "Assets You Can Account For", kicker: "Controlled Inputs", text: "Designs are composed from your uploads and prompts, so reviewers can trace where each element came from.", points: ["Private workspace storage", "Row-level data isolation"], visual: "templates" },
        { title: "On-Brand Output, Consistently", kicker: "Brand Profiles", text: "Store identity rules per brand and apply them to every generation.", points: ["Colours, logo, voice and audience"], visual: "builder" },
        { title: "Focused on Return", kicker: "Score Before Spend", text: "Put a repeatable quality check in front of media budget.", points: ["Reasons behind each grade", "Compliance pre-check"], visual: "scoring" },
        { title: "Competitor and Creative Intelligence", kicker: "Research", text: "Combine your performance exports with structured reads of competitor pages.", points: ["Printable reports", "Read-only sharing"], visual: "competitor" },
        { title: "Review Scores with Context", kicker: "Transparency", text: "Component grades and attention estimates help teams discuss creative with evidence.", visual: "insights" },
      ]}
      form={{ kind: "sales", title: "Talk to our sales team", button: "Contact sales", extra: "Tell us about your volume, seats and requirements" }}>
      <section className="bg-white py-16"><div className="wrap"><Heading title="Your all-in-one Marketing Engine" /><Bento items={homeBento} /></div></section>
    </InfoPage>
  );
}
