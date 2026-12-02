export type Item = { href: string; title: string; text: string; icon: string; badge?: string };
export type Group = { label: string; items: Item[] };

export const featureColumns: Group[][] = [
  [{ label: "Generate", items: [
    { href: "/ad-creatives", title: "Ad Creatives", text: "Design conversion-minded banners", icon: "🚀" },
    { href: "/generate-product-photoshoots", title: "Product Photoshoots", text: "Restage product photos for commerce", icon: "🍸", badge: "Renewed" },
    { href: "/fashion-videoshoot", title: "Fashion Videoshoots", text: "Set fashion stills in motion", icon: "▶️" },
    { href: "/fashion-photoshoots", title: "Fashion Photoshoots", text: "Place garments on AI models", icon: "👕" },
    { href: "/ai-images", title: "AI Image Generation", text: "Original visuals from a prompt", icon: "🖼️" },
    { href: "/generate-texts-headlines", title: "Texts & Headlines", text: "Ad copy built on proven frameworks", icon: "✍️" },
  ] }],
  [{ label: " ", items: [
    { href: "/ai-ugc-videos", title: "UGC Video Studio", text: "Creator-style scripts and storyboards", icon: "🙂", badge: "New" },
    { href: "/ai-videos", title: "AI Video Maker", text: "Motion ads from text and images", icon: "🎬", badge: "New" },
    { href: "/product-videoshoot-ai", title: "Product Videoshoots", text: "Turn one photo into a product clip", icon: "📹" },
    { href: "/instant-ads", title: "Instant Ads", text: "Paste a URL, get ready-made ads", icon: "⚡" },
    { href: "/creative-utility-suite", title: "Creative Utility Suite", text: "Cutouts, upscaling and resizing", icon: "✨" },
    { href: "/buyer-personas", title: "Buyer Personas", text: "Know who you are selling to", icon: "👥" },
    { href: "/ai-social-media-post-generator", title: "Social Post Generator", text: "On-brand posts and captions", icon: "💬" },
  ] }],
  [{ label: "Analyse", items: [
    { href: "/creative-insights", title: "Creative Insights", text: "Find your strongest performers", icon: "📊" },
    { href: "/competitor-insights-ai", title: "Competitor Insights", text: "Learn from rival websites", icon: "🔍" },
    { href: "/compliance-checker", title: "Compliance Checker", text: "Catch policy risks before review", icon: "✅" },
  ] }],
  [
    { label: "Predict", items: [{ href: "/creative-scoring", title: "Creative Scoring", text: "Grade creatives before you spend", icon: "🎯" }] },
    { label: "Automate", items: [{ href: "/custom-templates", title: "Custom Templates", text: "Produce from layouts you define", icon: "🧩" }] },
    { label: "BannerBrain Pro", items: [{ href: "/why-go-pro", title: "Why Go Pro", text: "What higher plans unlock", icon: "⭐" }] },
  ],
];

export const solutionGroups: Group[] = [
  { label: "BannerBrain for", items: [
    { href: "/use-case/small-business", title: "Small Business", text: "Sell more with instant ads", icon: "🏪" },
    { href: "/use-case/e-commerce", title: "E-Commerce", text: "Turn browsers into buyers", icon: "🛍️" },
    { href: "/use-case/agencies", title: "Agency", text: "Scale client work without strain", icon: "👥" },
  ] },
  { label: "Affiliate", items: [{ href: "/affiliate", title: "Affiliate Program", text: "Apply to recommend BannerBrain", icon: "🌐" }] },
  { label: "Estimate your profit", items: [{ href: "/roi-calculator", title: "ROI Calculator", text: "Model savings before you spend", icon: "📈", badge: "New" }] },
];

export const footerColumns: { title: string; links: [string, string][] }[][] = [
  [{ title: "Generate", links: [["Generate Creatives", "/ad-creatives"], ["Product Photoshoots", "/generate-product-photoshoots"], ["Text & Headlines", "/generate-texts-headlines"], ["AI Images", "/ai-images"], ["Instant Ads", "/instant-ads"], ["Social Posts", "/ai-social-media-post-generator"]] }],
  [{ title: "Resources", links: [["ROI Calculator", "/roi-calculator"], ["Blog", "/blog"], ["Academy", "/academy"], ["Affiliate", "/affiliate"], ["Agency Partnership Program", "/agency-partnership-program"], ["Media", "/media-and-press"], ["Help Center", "/help"]] }],
  [{ title: "Analyse", links: [["Creative Insight", "/creative-insights"], ["Competitor Insight", "/competitor-insights-ai"], ["Compliance Checker", "/compliance-checker"]] }, { title: "Automate", links: [["Custom Templates", "/custom-templates"]] }, { title: "Predict", links: [["Creative Scoring AI", "/creative-scoring"]] }],
  [{ title: "Who is it for?", links: [["Agencies", "/use-case/agencies"], ["E-commerce", "/use-case/e-commerce"], ["Small Business", "/use-case/small-business"], ["Enterprise", "/enterprise"]] }, { title: "BannerBrain", links: [["About", "/about"], ["Contact", "/contact"], ["Terms for Subscribers", "/legal/terms"], ["Terms for Enterprises", "/legal/enterprise-terms"], ["Privacy Policy", "/legal/privacy"], ["Cookies Policy", "/legal/cookies"], ["Legal Notice", "/legal/notice"]] }],
];
