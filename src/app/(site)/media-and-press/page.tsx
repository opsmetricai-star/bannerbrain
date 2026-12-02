import { InfoPage } from "@/components/site/InfoPage";
export const metadata = { title: "Media & Press" };
export default function Page() {
  return <InfoPage h1="Media & Press" sub="Company facts and a direct line for journalists. We will list coverage here as it is published." gridTitle="Press kit" grid={[["🏷️", "Name", "Written as one word with two capitals: BannerBrain."], ["📝", "Short description", "BannerBrain is an AI workspace for creating, scoring and checking ad creatives."], ["🎨", "Brand colours", "Pink #ef2b70 and deep navy #0f082b."]]} form={{ kind: "contact", title: "Press enquiries", extra: "Publication and question" }} />;
}
