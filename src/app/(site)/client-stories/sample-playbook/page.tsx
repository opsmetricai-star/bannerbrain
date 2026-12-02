import { InfoPage } from "@/components/site/InfoPage";
export const metadata = { title: "Sample playbook" };
export default function Page() {
  return <InfoPage h1="Playbook: thirty ad concepts for a fashion brand in one week" sub="An illustrative operating model for AI-driven creative testing. It does not describe a customer or a measured result."
    splits={[
      { title: "The Challenge", kicker: "Scenario", text: "A fashion brand must launch two collections with constrained design capacity and test budget.", visual: "fashion" },
      { title: "The Approach", kicker: "Ten Angles, Three Formats", text: "Draft ten angles in the copy studio, cross them with three layouts, score the batch and shortlist the strongest six.", points: ["One brand profile", "Batch from a template", "Compliance check before launch"], visual: "templates" },
      { title: "Measuring It", kicker: "Results", text: "After launch, import the platform export and compare each concept with the account average.", visual: "insights" },
    ]} />;
}
