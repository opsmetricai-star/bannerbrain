import { notFound } from "next/navigation";
import { FeatureView } from "@/components/site/FeatureView";
import { features } from "@/content/pages";
import { available } from "@/lib/features";

type P = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(features).filter((k) => available(`/${k}`)).map((k) => ({ slug: k.split("/") }));

export async function generateMetadata({ params }: P) {
  const p = features[(await params).slug.join("/")];
  return p ? { title: p.title, description: p.sub } : {};
}

export default async function Page({ params }: P) {
  const key = (await params).slug.join("/");
  if (!features[key]) notFound();
  return <FeatureView slug={key} />;
}
