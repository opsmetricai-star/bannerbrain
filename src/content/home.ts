import type { IconName } from "@/components/Icon";
import type { Split } from "@/components/site/sections";
import type { VisualName } from "@/components/site/visuals";
import { available, imageGeneration } from "@/lib/features";

const bento: { title: string; text: string; visual: VisualName; href: string }[] = [
  { title: "Product Videos", text: "AI writes the narrative and BannerBrain animates your product photo into a video ad, cutting production from days to minutes.", visual: "video", href: "/product-videoshoot-ai" },
  { title: "Ad Creatives", text: "AI turns one brief into distinct, testable concepts with headlines, calls to action and placement-ready layouts.", visual: "creatives", href: "/ad-creatives" },
  { title: "Product Shoots", text: "AI image models restage product photos into commerce and fashion scenes without booking a studio.", visual: "shoots", href: "/generate-product-photoshoots" },
  { title: "Creative Utility Suite", text: "Automate production chores: background removal, upscaling and placement resizing in one workflow.", visual: "utility", href: "/creative-utility-suite" },
  { title: "Creative Scoring AI", text: "AI analyzes each creative, predicts weak points and ranks the fixes before media budget is committed.", visual: "scoring", href: "/creative-scoring" },
  { title: "Competitor Insight AI", text: "AI reads a rival's page, maps its positioning and identifies the openings your team can claim.", visual: "competitor", href: "/competitor-insights-ai" },
];

export const homeBento = bento.map((b) => available(b.href) ? b : { title: "Invoice Extraction", text: "AI reads media and supplier invoices and flags arithmetic exceptions before payment.", visual: "invoice" as const, href: "/invoice-extraction" });

const splits: Split[] = [
  { title: "AI that Produces Ad Creative at Scale", text: "BannerBrain generates concepts from a brief, composes every placement size and scores the drafts, so teams fund the strongest ideas first.", points: ["Multiple distinct angles from a single brief", "Every core placement size", "Brand-governed and fully editable"], visual: "builder" },
  { eyebrow: "Built for E-Commerce Operators", title: "AI Product Photography, Without the Studio", text: "Image models convert standard product photos into campaign scenes, reducing shoot costs and shortening launch cycles.", points: ["Scenes generated from your product photos", "Direct any setting, surface or season"], visual: "ecom", flip: true },
  { eyebrow: "From Product Shot to Video Ad", title: "AI-Directed Video for Performance Teams", text: "AI writes the hooks and sequence, then BannerBrain renders motion ads you can test against one another.", points: ["One photo, multiple message variants", "Exportable video files"], visual: "prompts" },
  { eyebrow: "Speed as a Competitive Advantage", title: "From Webpage to Campaign Concepts", text: "AI analyzes a product or landing page, extracts the offer and drafts ads grounded in what the page states.", points: ["No manual creative brief", "Multilingual output", "Placement-ready downloads"], visual: "instant", flip: true },
  { eyebrow: "Audience Intelligence", title: "AI Turns Context into Buyer Personas", text: "Models infer motivations, objections, channels and hooks, giving teams testable audience hypotheses in minutes.", points: ["Saved to the shared workspace", "Hooks mapped to each persona"], visual: "persona" },
  { eyebrow: "Predict Before You Spend", title: "Scoring that Explains Its Judgment", text: "AI estimates attention, grades clarity, brand presence and call to action, then prioritizes what to change.", points: ["Component-level grades", "Ranked recommendations"], visual: "scoring", flip: true },
  { eyebrow: "Competitive Intelligence", title: "Decide Where to Attack", text: "AI breaks down a competitor's offer, audience and proof, then proposes counter-positions for your next campaign.", points: ["Structured positioning analysis", "Printable reports for decision-makers"], visual: "competitor" },
];

export const homeSplits = splits.filter((s) => imageGeneration || s.visual !== "ecom");

export const homeSteps: { title: string; text: string; visual: VisualName }[] = [
  { title: "Encode your brand", text: "Define identity, voice and audience once. Every AI workflow in the workspace applies them.", visual: "utility" },
  { title: "Set the objective", text: "Choose banners, posts, video or copy, then select the placements that matter to the campaign.", visual: "copy" },
  { title: "Generate, score and ship", text: "AI produces the options, scoring ranks them and your team approves what goes to market.", visual: "builder" },
];

export const useCaseCards: [IconName, string, string, string][] = [
  ["home", "Real estate teams", "Listings to campaigns", "AI converts each property page into consistent ad sets the same day."],
  ["card", "Online retailers", "More angles per SKU", "Test price, quality and gifting narratives side by side."],
  ["grid", "Brand teams", "Governed consistency", "Identity rules travel with every generation, so reviewers focus on strategy."],
  ["bolt", "Startups", "Go to market faster", "Personas, copy and creative assembled in one working session."],
  ["users", "Agencies", "Parallel client delivery", "Separate brand profiles keep client work cleanly divided."],
  ["text", "Social teams", "A fuller content calendar", "AI drafts posts and captions that editors refine and approve."],
  ["chart", "Growth teams", "Disciplined experimentation", "Cross headlines with images, then import results to identify winners."],
  ["target", "Restaurant groups", "Same-day promotions", "Photograph a dish and publish video and feed creative before service."],
  ["image", "Fashion labels", "Lower sampling cost", "Turn lookbook stills into video concepts before committing budget."],
  ["check", "Regulated sellers", "Reduced review risk", "Rules and AI flag risky claims before a platform does."],
  ["doc", "Finance operations", "Invoices into data", "Gemini extracts line items and totals, and arithmetic checks flag exceptions."],
  ["search", "Strategy teams", "Evidence for decisions", "Competitor analyzes and performance reports in one record."],
];
