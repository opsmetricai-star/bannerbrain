import { InfoPage } from "@/components/site/InfoPage";
export const metadata = { title: "About" };
export default function Page() {
  return <InfoPage h1="Advertising craft for teams of any size" sub="BannerBrain exists to make good creative production and honest pre-launch feedback available without a design department." gridTitle="What we care about" grid={[["🎯", "Useful over flashy", "Every feature should help you ship or judge an ad."], ["🔍", "Honest limits", "Scores are estimates and we say so."], ["🔐", "Your data stays yours", "Workspaces are isolated from one another."]]} />;
}
