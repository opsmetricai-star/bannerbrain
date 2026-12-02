import { InfoPage } from "@/components/site/InfoPage";
export const metadata = { title: "About" };
export default function Page() {
  return <InfoPage h1="The AI Operating Layer for Advertising Teams" sub="BannerBrain analyzes, generates, scores and audits advertising work so business teams ship faster and decide with evidence." gridTitle="Operating principles" grid={[["target", "Outcomes first", "Every capability must improve revenue, cost, speed, risk or decision quality."], ["search", "Verified over assumed", "Calculations are deterministic and AI estimates are labeled."], ["check", "Governed by design", "Workspaces are isolated and access controlled."]]} />;
}
