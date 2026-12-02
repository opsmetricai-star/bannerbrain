import type { IconName } from "@/components/Icon";
import { available } from "./features";

export type Item = { href: string; title: string; text: string; icon: IconName; badge?: string };
export type Group = { label: string; items: Item[] };

const columns: Group[][] = [
  [{ label: "Generate", items: [
    { href: "/ad-creatives", title: "Ad Creatives", text: "AI concepts built for response", icon: "spark" },
    { href: "/generate-product-photoshoots", title: "Product Photoshoots", text: "AI scenes from product photos", icon: "image" },
    { href: "/fashion-videoshoot", title: "Fashion Videoshoots", text: "Motion ads from fashion stills", icon: "video" },
    { href: "/fashion-photoshoots", title: "Fashion Photoshoots", text: "AI model imagery for apparel", icon: "image" },
    { href: "/ai-images", title: "AI Image Generation", text: "Original visuals on brief", icon: "image" },
    { href: "/generate-texts-headlines", title: "Texts & Headlines", text: "AI copy on proven frameworks", icon: "text" },
  ] }],
  [{ label: " ", items: [
    { href: "/ai-ugc-videos", title: "UGC Video Studio", text: "AI scripts and storyboards", icon: "video" },
    { href: "/ai-videos", title: "AI Video Maker", text: "Motion ads from text and images", icon: "video" },
    { href: "/product-videoshoot-ai", title: "Product Videoshoots", text: "Product clips from one photo", icon: "video" },
    { href: "/instant-ads", title: "Instant Ads", text: "AI reads a URL and drafts ads", icon: "bolt" },
    { href: "/creative-utility-suite", title: "Creative Utility Suite", text: "Cutouts, upscaling and resizing", icon: "grid" },
    { href: "/buyer-personas", title: "Buyer Personas", text: "AI models of your buyers", icon: "users" },
    { href: "/ai-social-media-post-generator", title: "Social Post Generator", text: "On-brand posts and captions", icon: "text" },
  ] }],
  [{ label: "Analyze", items: [
    { href: "/creative-insights", title: "Creative Insights", text: "Rank performance and detect fatigue", icon: "chart" },
    { href: "/competitor-insights-ai", title: "Competitor Insights", text: "AI analysis of rival positioning", icon: "search" },
    { href: "/compliance-checker", title: "Compliance Checker", text: "Flag policy risk before review", icon: "check" },
    { href: "/invoice-extraction", title: "Invoice Extraction", text: "AI turns invoices into data", icon: "doc" },
  ] }],
  [
    { label: "Predict", items: [{ href: "/creative-scoring", title: "Creative Scoring", text: "AI grades creative before spend", icon: "target" }] },
    { label: "Automate", items: [{ href: "/custom-templates", title: "Custom Templates", text: "Produce variants at scale", icon: "grid" }] },
    { label: "BannerBrain Pro", items: [{ href: "/why-go-pro", title: "Why Go Pro", text: "More volume, brands and seats", icon: "bolt" }] },
  ],
];

export const featureColumns = columns.map((c) => c.map((g) => ({ ...g, items: g.items.filter((i) => available(i.href)) })));

export const solutionGroups: Group[] = [
  { label: "BannerBrain for", items: [
    { href: "/use-case/small-business", title: "Small Business", text: "Enterprise-grade output, lean teams", icon: "home" },
    { href: "/use-case/e-commerce", title: "E-Commerce", text: "Creative coverage for every SKU", icon: "card" },
    { href: "/use-case/agencies", title: "Agencies", text: "Scale client delivery", icon: "users" },
  ] },
  { label: "Estimate impact", items: [{ href: "/roi-calculator", title: "ROI Calculator", text: "Model production savings", icon: "chart" }] },
];

export const footerColumns: { title: string; links: [string, string][] }[] = [
  { title: "Platform", links: [["Ad Creatives", "/ad-creatives"], ["Creative Scoring", "/creative-scoring"], ["Creative Insights", "/creative-insights"], ["Invoice Extraction", "/invoice-extraction"]] },
  { title: "Solutions", links: [["Agencies", "/use-case/agencies"], ["E-Commerce", "/use-case/e-commerce"], ["Small Business", "/use-case/small-business"], ["Enterprise", "/enterprise"]] },
  { title: "Resources", links: [["Pricing", "/pricing"], ["ROI Calculator", "/roi-calculator"], ["Academy", "/academy"], ["Help Center", "/help"]] },
  { title: "Company", links: [["About", "/about"], ["Blog", "/blog"], ["Terms", "/legal/terms"], ["Privacy", "/legal/privacy"], ["Cookies", "/legal/cookies"]] },
];
