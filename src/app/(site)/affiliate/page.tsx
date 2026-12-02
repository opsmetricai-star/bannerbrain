import { InfoPage } from "@/components/site/InfoPage";
export const metadata = { title: "Affiliate Program" };
export default function Page() {
  return (
    <InfoPage h1="The BannerBrain Affiliate Program" sub="Tell your audience about a tool you actually use. Register interest and we will share terms before you commit to anything."
      gridTitle="Why partner with us?" grid={[["🤝", "A genuine ambassador role", "Represent a practical product for marketers and shop owners."], ["💰", "Clear commission terms", "Rates are confirmed in writing before the programme opens to you."], ["📈", "A tool that is easy to show", "Short demos translate well into content."], ["🔁", "Subscription product", "Monthly plans make recurring arrangements possible."], ["🧰", "Marketing material", "We will provide approved descriptions and screenshots."], ["💬", "Direct contact", "Ask questions through the form and get a real answer."]]}
      splits={[{ title: "How Joining Works", kicker: "Three Steps", text: "Apply, review the written terms, then share your link once it has been issued.", points: ["Apply with the form below", "Agree terms", "Promote honestly and disclose the relationship"], visual: "social" }]}
      form={{ kind: "affiliate", title: "Apply to the affiliate programme", button: "Apply", extra: "Where would you promote BannerBrain?" }} />
  );
}
