import type { Split } from "@/components/site/sections";
import type { VisualName } from "@/components/site/visuals";

export const homeBento: { title: string; text: string; visual: VisualName; href: string }[] = [
  { title: "Product Videos", text: "Turn a single product photo into a moving ad with captions, pacing and your brand colours.", visual: "video", href: "/product-videoshoot-ai" },
  { title: "Ad Creatives", text: "Produce conversion-minded ad designs in seconds, sized for any advertising placement.", visual: "creatives", href: "/ad-creatives" },
  { title: "Product Shoots", text: "Restage plain product photos into fashion and commerce imagery with AI scenes.", visual: "shoots", href: "/generate-product-photoshoots" },
  { title: "Creative Utility Suite", text: "Handle the fiddly jobs in one place: cut out backgrounds, upscale, enhance and resize in a few clicks.", visual: "utility", href: "/creative-utility-suite" },
  { title: "Creative Scoring AI", text: "Grade a creative before you advertise it and get specific, actionable ways to improve it.", visual: "scoring", href: "/creative-scoring" },
  { title: "Competitor Insight AI", text: "Read a rival's website, map their angles and find the gaps you can own.", visual: "competitor", href: "/competitor-insights-ai" },
];

export const homeSplits: Split[] = [
  { title: "Generate Ad Creatives Made to Perform", text: "Create on-brand ad creatives in seconds. AI writes the angles, our layout engine builds every size, and scoring tells you which concepts deserve budget first.", points: ["Several distinct concepts from one short brief", "Every ad asset sized for the platforms you use", "On-brand and fully editable output"], visual: "builder" },
  { eyebrow: "Built For E-Commerce Brands", title: "AI Product Photography in Moments", text: "Turn a simple product photo into studio-style imagery for listings and ads, without booking a shoot or waiting weeks for retouching.", points: ["Polished scenes from everyday product photos", "Describe any setting, surface or season"], visual: "ecom", flip: true },
  { eyebrow: "From Product Shot To Video Ad", title: "AI Video Ads for Products", text: "Turn product photos into motion ads for performance campaigns and social feeds. Produce several variations, each with a different hook, and test which one holds attention.", points: ["Upload a product photo and export a video", "Write your own prompt or let AI take the lead"], visual: "prompts" },
  { eyebrow: "Made for Small Businesses that Need Results Fast", title: "Turn Webpages into Ready-to-Run Ads", text: "Paste a product or landing page address. BannerBrain reads the offer, drafts headlines and assembles ad concepts you can edit and download.", points: ["No brief to write from scratch", "Languages and tones in one click", "Download in every common ad size"], visual: "instant", flip: true },
  { eyebrow: "Unlock Deeper Audience Insight", title: "AI Turns Data into Personas", text: "Describe your business or scan your site and receive structured buyer personas with motivations, objections, channels and ready-to-test hooks.", points: ["Personas saved to your workspace", "Hooks written for each audience"], visual: "persona" },
  { eyebrow: "Predict Performance and Brand Recall", title: "Scoring that Explains Itself", text: "Upload any ad image. AI estimates attention hotspots, grades clarity, brand presence and call to action, and lists the fixes worth making first.", points: ["Clear component-by-component grades", "Prioritised improvement tips"], visual: "scoring", flip: true },
  { eyebrow: "Discover What Competitors Are Saying", title: "Practical Ad Intelligence", text: "Point BannerBrain at a competitor's page to break down their offer, audience, proof and calls to action, then generate counter-angles for your brand.", points: ["Side-by-side positioning analysis", "Printable PDF-ready reports"], visual: "competitor" },
];

export const homeSteps: { title: string; text: string; visual: VisualName }[] = [
  { title: "Import your brand in seconds", text: "Add your logo, colours, voice and audience once. Every tool in your workspace draws from the same brand profile.", visual: "utility" },
  { title: "Select your ad type", text: "Choose a banner, a social post, a motion ad or copy only, then pick the placement sizes you need.", visual: "copy" },
  { title: "Generate your ads", text: "Review the concepts, adjust any line or colour, score them and download the ones you want to run.", visual: "builder" },
];

export const useCaseCards: [string, string, string, string][] = [
  ["🏡", "Estate agents", "Listings that move", "Turn each new property page into a set of ads with consistent branding, ready the same afternoon."],
  ["🛒", "Online shops", "More angles per product", "Try price, quality and gifting messages side by side without briefing a designer three times."],
  ["🎨", "Brand teams", "Consistency without policing", "Colours, logo and voice live in one profile, so quick-turn work still looks like yours. Reviewers spend their time on ideas instead of corrections."],
  ["🚀", "Founders", "Marketing before the first hire", "Draft personas, copy and creative in one sitting and put a first test live with confidence."],
  ["🤝", "Agencies", "Client work in parallel", "Keep separate brand profiles per client and move between them without mixing assets."],
  ["📣", "Social managers", "A calendar that fills itself", "Generate on-brand posts and captions for the week, then refine the ones with the strongest hooks."],
  ["🧪", "Growth testers", "Structured experiments", "Cross headlines with images to build clean variant sets, then import results to see what won."],
  ["🍔", "Restaurants", "Today's special, today", "Photograph a dish and have a vertical video and a feed ad before the lunch rush."],
  ["👗", "Fashion labels", "Looks without a studio day", "Preview garments on generated models and in new settings before committing to a shoot."],
  ["🧾", "Regulated sellers", "Fewer surprise rejections", "Run copy through the compliance checker to spot risky claims before a platform does."],
  ["🎓", "Course creators", "Launch week sorted", "Produce headline variations for every module and keep visual style steady across the launch."],
  ["🛠️", "Local services", "Look established", "Clean, readable ads with a clear call to action, even if design is not your trade."],
];
