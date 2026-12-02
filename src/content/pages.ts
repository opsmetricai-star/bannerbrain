import type { VisualName } from "@/components/site/visuals";

/** [kicker, title, text, points separated by |, visual] */
export type Row = [string, string, string, string, VisualName];
export type FeaturePage = { title: string; h1: string; sub: string; hero: VisualName; rows: Row[]; faq: [string, string][] };

export const features: Record<string, FeaturePage> = {
  "ad-creatives": { title: "AI Ad Creatives", h1: "AI That Turns One Brief into a Testable Campaign", sub: "BannerBrain analyzes the offer, generates distinct concepts and composes placement-ready designs, compressing creative cycles from days to minutes.", hero: "builder", rows: [
    ["Prediction", "Grade Concepts Before They Run", "AI scoring exposes weak creative while changes are still free.", "Grades for each uploaded creative|Edits ranked by estimated impact", "scoring"],
    ["Coverage", "Compose Every Core Placement", "The layout engine adapts square, portrait, story and landscape formats automatically.", "Feed, story and display sizes|Text refits to each canvas", "gallery"],
    ["Velocity", "Multiple Strategies per Brief", "Models draft separate angles so each test isolates a different buying motive.", "Benefit, urgency, proof and curiosity angles|Regeneration on demand", "creatives"],
    ["Control", "Your Team Keeps the Final Decision", "Edit copy, imagery, layout and color before approval.", "Live preview|Five layout systems", "templates"],
    ["Messaging", "Copy and Design Generated Together", "AI writes for the same audience the design targets.", "Framework-based copy|Tone controls", "copy"],
    ["Assets", "Combine Owned and Generated Imagery", "Use product photography or generate original visuals.", "Private asset storage|Logo placement", "ecom"],
    ["Markets", "Localize Without Rebuilding", "AI adapts campaigns to new languages and tones.", "Multilingual output|Defined voice", "social"],
    ["Delivery", "Production-Ready Files", "Export PNG files sized to the placement for your ad manager.", "One download credit per design|Unchanged designs download again at no cost", "video"],
  ], faq: [["Can teams edit AI output?", "Yes. Copy, colors, imagery and layout remain editable before download."], ["When is a download credit used?", "When a design is first downloaded."]] },
  "generate-product-photoshoots": { title: "AI Product Photoshoots", h1: "AI Product Photography at the Speed of Commerce", sub: "Image models restage product photos into campaign scenes, reducing studio spend and shortening time to listing.", hero: "shoots", rows: [
    ["Economics", "Fewer Shoots, More Scenes", "Describe the setting and AI builds it around your product photo.", "Product kept as the subject|Scene presets", "ecom"],
    ["Direction", "Control the Art Direction", "Specify surface, backdrop, light and mood for a coherent catalog.", "Marble, wood, linen or pure white|Seasonal settings", "shoots"],
    ["Mechanism", "Brand Context Guides the Model", "Audience and brand details shape each scene prompt.", "Upload|Direct|Generate", "utility"],
    ["Range", "Any Environment on Brief", "Move from studio minimalism to outdoor lifestyle with one instruction.", "Custom prompts|Square, portrait and wide", "gallery"],
    ["Activation", "Move Imagery into Campaigns", "Finished scenes are stored for download and reuse.", "Workspace library|Reuse across campaigns", "creatives"],
    ["Preparation", "Clean Backgrounds in the Browser", "Remove plain backdrops at no credit cost.", "Processed on your device|Transparent PNG", "utility"],
  ], faq: [["What affects image availability?", "Image generation depends on model capacity. If a request fails, no download credit is used."]] },
  "fashion-videoshoot": { title: "AI Fashion Videoshoots", h1: "Turn Lookbook Stills into Performance Video", sub: "AI writes the sequence and BannerBrain animates fashion imagery into vertical ads ready for testing.", hero: "fashion", rows: [
    ["Motion", "Stills into Short-Form Video", "Apply motion styles built for reels and stories.", "Zoom, drift and pop motion|Vertical, square and wide", "video"],
    ["Messaging", "AI-Written Hooks and Calls to Action", "Models draft on-screen text for the target buyer.", "Editable captions|Timed scenes", "copy"],
    ["Testing", "Several Hooks from One Asset", "Isolate which message holds attention.", "Multiple variants|Consistent brand styling", "fashion"],
  ], faq: [["Does BannerBrain synthesize new footage?", "No. Video exports animate your imagery with motion and captions in the browser."]] },
  "fashion-photoshoots": { title: "AI Fashion Photoshoots", h1: "Campaign Concepts Without a Studio Day", sub: "AI places garments on generated models and settings so merchandising teams decide faster.", hero: "fashion", rows: [
    ["Planning", "Validate Looks Early", "Direct model, pose and location with the garment photo as reference.", "Editorial or catalog mood|Reference-guided", "fashion"],
    ["Production", "Flat Lays into Campaign Frames", "Preview apparel in context before committing budget.", "Rapid iteration|Review details before publishing", "shoots"],
    ["Range", "Streetwear to Tailoring", "Combine presets with precise direction.", "Style presets|Custom prompts", "gallery"],
    ["Distribution", "Assets for Store and Social", "Generate portrait, square and wide frames.", "Downloadable files|Shared library", "social"],
  ], faq: [["Will garments be reproduced exactly?", "AI can alter fine detail. Verify every result against the physical item before advertising it."]] },
  "ai-images": { title: "AI Image Generation", h1: "Original Campaign Imagery, Generated on Brief", sub: "Replace stock searches with AI images directed by your brand context.", hero: "gallery", rows: [
    ["Originality", "Visuals Built for the Brief", "Specify the scene instead of settling for lookalike stock.", "Original compositions|Brand-aware prompts", "ecom"],
    ["Velocity", "Iterate Without a Production Queue", "Refine direction until the frame supports the message.", "Saved results|Repeatable prompts", "shoots"],
    ["Formats", "Aspect Ratios for Each Channel", "Choose the frame before generation.", "Square, portrait, vertical and wide", "social"],
    ["Governance", "Private Workspace Library", "Images are stored for your team only.", "Access controlled by workspace", "creatives"],
  ], faq: [["Can images be used commercially?", "Review the model provider's terms and avoid prompts that reference protected brands or people."]] },
  "generate-texts-headlines": { title: "AI Ad Copy", h1: "AI Copy Engineered Around Buyer Motives", sub: "Models generate headlines, primary text and calls to action on proven frameworks, ready for structured testing.", hero: "copy", rows: [
    ["Frameworks", "Method Behind Every Variant", "AIDA, PAS and BAB structures keep output disciplined.", "Complete ad sets|Labeled frameworks", "copy"],
    ["Placements", "Platform-Aware Length Control", "Deterministic character checks protect placement fit.", "Platform presets|Exact counts", "compliance"],
    ["Learning", "Variants that Test Distinct Ideas", "Each version states the reasoning behind its angle.", "Angle rationale|Saved history", "insights"],
    ["Context", "Grounded in Your Landing Page", "AI reads a public page and writes from its actual offer.", "Public pages|Multilingual output", "instant"],
  ], faq: [["Which languages are supported?", "Most major languages. Have a fluent reviewer approve high-stakes campaigns."]] },
  "ai-ugc-videos": { title: "AI UGC Video Studio", h1: "Creator-Style Video Plans, Engineered by AI", sub: "AI drafts hooks, scripts and shot lists so creator budgets go into execution, not guesswork.", hero: "ugc", rows: [
    ["Mechanism", "Brief to Storyboard in Minutes", "Models structure scene-by-scene direction a creator can film.", "Hook, demonstration, proof and ask|Timing per scene", "ugc"],
    ["Channels", "Formats for Short-Form Feeds", "Match length and tone to the placement.", "15, 30 and 45 second plans|Vertical first", "social"],
    ["Formats", "Talking Head, Demonstration and Try-On", "Each format receives its own shot logic.", "Spoken lines|Props and creator brief", "shoots"],
  ], faq: [["Does it create synthetic presenters?", "No. BannerBrain produces scripts and storyboards for real creators."]] },
  "ai-videos": { title: "AI Video Maker", h1: "Motion Advertising from Text and Imagery", sub: "AI writes the beats and BannerBrain renders an exportable video from your assets.", hero: "prompts", rows: [
    ["Sequencing", "AI-Timed Narrative", "Models turn a brief into concise on-screen beats.", "Editable scenes|Live preview", "video"],
    ["Provenance", "Built from Assets You Control", "Videos are composed from your uploads and brand colors.", "Rendered in the browser|Private storage", "prompts"],
    ["Testing", "Learn Which Hook Performs", "Import platform results to compare variants.", "WebM export|One download credit per video", "insights"],
  ], faq: [["Which format is exported?", "WebM. Some ad platforms require conversion to MP4."]] },
  "product-videoshoot-ai": { title: "Product Videoshoots", h1: "One Product Photo. A Video Ad Pipeline.", sub: "AI captions and motion design turn static catalog assets into video inventory.", hero: "video", rows: [
    ["Cost", "No Crew Required", "Upload a photo and select a motion style.", "Zoom, drift and pop|Multiple aspect ratios", "video"],
    ["Mechanism", "Image In, Video Out", "AI drafts the message and your team approves it.", "Upload|Edit|Export", "prompts"],
    ["Identity", "Brand Color and Voice", "Keep every clip consistent.", "Brand palette|6 to 15 seconds", "templates"],
  ], faq: [["Is any installation required?", "No. A current desktop browser is sufficient."]] },
  "instant-ads": { title: "Instant Ads", h1: "AI Reads the Page and Builds the Campaign", sub: "BannerBrain analyzes a public URL, extracts the offer and returns structured ad concepts in one pass.", hero: "instant", rows: [
    ["Analysis", "Webpage into Strategy", "AI interprets titles, descriptions and page text.", "Offer summary|Editable concepts", "instant"],
    ["Accuracy", "Concepts Grounded in the Source", "Models are directed not to invent figures or testimonials. Teams verify claims before launch.", "Multiple angles|Brand styling", "builder"],
    ["Localization", "New Markets on Demand", "Regenerate in another language.", "Language control", "social"],
    ["Delivery", "Placement-Ready Export", "Compose and download the sizes you need.", "PNG export", "gallery"],
  ], faq: [["Which pages can be analyzed?", "Public pages that return readable HTML."]] },
  "creative-utility-suite": { title: "Creative Utility Suite", h1: "Eliminate Production Bottlenecks", sub: "Cutouts, upscaling, resizing and AI portrait enhancement inside the same workspace.", hero: "utility", rows: [
    ["Cutouts", "Isolate Products on Plain Backdrops", "Color-aware removal runs in the browser.", "Adjustable tolerance|Transparent PNG", "utility"],
    ["Resolution", "Prepare Assets for Larger Placements", "High-quality resampling and sharpening. Lost detail cannot be recreated.", "2x and 3x output", "shoots"],
    ["Enhancement", "AI Portrait Restoration", "Image models improve clarity while aiming to preserve identity.", "Review before use", "persona"],
  ], faq: [["Do utilities use download credits?", "Browser utilities do not. AI enhancement counts toward daily AI requests."]] },
  "buyer-personas": { title: "AI Buyer Personas", h1: "AI Models the Buyers Behind Your Revenue", sub: "Generate structured personas with motivations, objections, channels and hooks your team can test.", hero: "persona", rows: [
    ["Inference", "Context into Audience Hypotheses", "AI proposes three distinct buyers.", "Saved to history|Printable", "persona"],
    ["Evidence", "Grounded in Your Website", "Provide a URL to anchor the analysis in your offer.", "Public pages", "instant"],
    ["Activation", "Hooks Ready for Creative", "Carry each hook into production.", "Hooks per persona", "builder"],
  ], faq: [["Are personas based on customer data?", "They are AI hypotheses. Validate them against your own research."]] },
  "ai-social-media-post-generator": { title: "AI Social Posts", h1: "A Social Content Engine for Lean Teams", sub: "AI generates on-brand posts, captions and hashtags from a single instruction.", hero: "social", rows: [
    ["Context", "Industry-Aware Generation", "Retail, food, fashion, wellness, technology, property and more.", "Network selection", "templates"],
    ["Throughput", "Several Options per Idea", "Editors choose and refine instead of starting from blank.", "Captions and hashtags", "copy"],
    ["Design", "From Caption to Creative", "Send any result into the creative studio.", "Layout and color control", "builder"],
    ["Consistency", "One Brand Across Every Post", "Voice and identity come from the shared profile.", "Brand profiles", "creatives"],
  ], faq: [["Does BannerBrain publish posts?", "No. Download the creative and publish through your scheduler."]] },
  "creative-insights": { title: "Creative Insights", h1: "See What Drives Return, Then Reallocate", sub: "BannerBrain computes performance from your exports, detects fatigue and has AI recommend the next move.", hero: "insights", rows: [
    ["Ranking", "Winners Identified Precisely", "CTR, cost per result and return are calculated deterministically.", "Ranked table|Account totals", "insights"],
    ["Fatigue", "Detect Decline Early", "Rules flag material drops in click-through.", "Trend per creative", "insights"],
    ["Benchmarks", "Measured Against Your Own Account", "No invented industry averages.", "Above-average markers", "scoring"],
    ["Decisions", "AI Recommendations on Verified Metrics", "Guidance on what to scale, pause and test.", "Grounded in computed figures", "copy"],
    ["Reporting", "Share with Stakeholders", "Create a revocable read-only link or print to PDF.", "CSV import|Share links", "competitor"],
  ], faq: [["Which columns are required?", "creative, date, impressions, clicks, spend, conversions and revenue."]] },
  "competitor-insights-ai": { title: "Competitor Insights", h1: "AI Competitive Intelligence You Can Act On", sub: "Decode a rival's positioning, offer and proof, then identify the ground your campaign can take.", hero: "competitor", rows: [
    ["Analysis", "Positioning Decoded", "AI extracts offer, audience, tone and calls to action from public pages.", "Saved analyzes", "competitor"],
    ["Strategy", "Openings and Counter-Headlines", "Models propose where to differentiate.", "Gap analysis", "copy"],
    ["Record", "Track Messaging Over Time", "Compare dated analyzes.", "Printable reports", "insights"],
  ], faq: [["Are traffic or spend figures estimated?", "No. BannerBrain reports only what the analyzed page supports."]] },
  "compliance-checker": { title: "Ad Compliance Checker", h1: "Reduce Rejection Risk Before Launch", sub: "Deterministic rules and AI review identify risky claims and format failures ahead of platform review.", hero: "compliance", rows: [
    ["Rules", "Consistent Platform Checks", "Length, capitalization, guarantee and personal-attribute rules run every time.", "Meta, Google, TikTok and LinkedIn", "compliance"],
    ["Judgment", "AI Review with Rewrites", "Models rate risk and propose safer wording. This is guidance, not legal advice.", "Risk level|Rewritten copy", "copy"],
  ], faq: [["Does a pass guarantee approval?", "No. Platforms make the final decision."]] },
  "invoice-extraction": { title: "AI Invoice Extraction", h1: "Gemini Turns Invoices into Verified Spend Data", sub: "AI reads media, agency and supplier invoices, extracts every line and flags arithmetic exceptions for review.", hero: "invoice", rows: [
    ["Extraction", "Documents into Structured Records", "Upload a PDF or image. Gemini captures vendor, dates, line items, tax and totals.", "PDF, PNG, JPEG and WebP|Editable fields", "invoice"],
    ["Control", "Deterministic Exception Checks", "Line amounts, subtotals and totals are recalculated, never assumed.", "Mismatch alerts|Human approval", "invoice"],
    ["Operations", "Ready for Finance", "Export one invoice or the full register to CSV.", "Workspace history|Formula-safe export", "invoice"],
  ], faq: [["Should extracted values be reviewed?", "Yes. AI extraction can misread documents. Confirm values before payment or posting."]] },
  "creative-scoring": { title: "Creative Scoring", h1: "AI Judgment Before Media Dollars Move", sub: "BannerBrain analyzes creative, estimates attention and ranks improvements so teams fund stronger work.", hero: "scoring", rows: [
    ["Prediction", "Component-Level Grades", "Clarity, hierarchy, brand presence, call to action and emotion.", "Scores from 0 to 100", "scoring"],
    ["Priority", "Changes Ranked by Estimated Impact", "Resolve the largest weakness first.", "Indicative point estimates", "compliance"],
    ["Attention", "Estimated Focus Regions", "AI overlays likely points of attention. This is a model estimate, not eye tracking.", "Visual overlay", "scoring"],
  ], faq: [["Do scores guarantee performance?", "No. They support comparison between drafts. Live testing decides."]] },
  "custom-templates": { title: "Custom Templates", h1: "Automate Variant Production", sub: "Encode winning layouts once and generate controlled variations across messages, images and markets.", hero: "templates", rows: [
    ["Systems", "Layouts as Reusable Assets", "Define structure, size and color.", "Shared across the workspace", "templates"],
    ["Localization", "AI Transcreation", "Translate headlines for new markets.", "Multiple languages", "social"],
    ["Experimentation", "Cross-Matched Variant Grids", "Combine headlines and images systematically.", "Batch preview|Selective download", "gallery"],
  ], faq: [["Is there a template limit?", "No fixed limit applies."]] },
  "why-go-pro": { title: "BannerBrain Pro", h1: "Capacity for Teams that Ship Every Week", sub: "Pro raises download credits, brands, seats and daily AI capacity for high-velocity operations.", hero: "gallery", rows: [
    ["Volume", "300 Download Credits per Month", "Support sustained creative testing.", "500 AI requests per day", "gallery"],
    ["Scale", "Ten Brands and Ten Seats", "Run portfolios and client accounts in one workspace.", "Shared history", "persona"],
    ["Discipline", "Score Every Variant", "Make AI review a standard release gate.", "Faster approvals", "scoring"],
  ], faq: [["How do plans differ?", "Primarily in download credits, brands, seats and daily AI capacity."]] },
  "use-case/small-business": { title: "For Small Business", h1: "Compete with Larger Marketing Departments", sub: "AI gives lean teams production, analysis and review capacity without added headcount.", hero: "creatives", rows: [
    ["Revenue", "Offers into Campaigns", "Generate ad sets the day an offer is approved.", "Multiple angles", "builder"],
    ["Spend", "Protect a Tight Budget", "Score drafts before paying for impressions.", "Ranked fixes", "scoring"],
    ["Production", "Photos into Finished Ads", "AI scenes and layouts reduce outside costs.", "Rapid iteration", "shoots"],
    ["Insight", "Numbers into Decisions", "Import results and act on AI recommendations.", "Plain, specific guidance", "insights"],
  ], faq: [["Can teams evaluate before paying?", "Yes. New workspaces include 5 download credits."]] },
  "use-case/e-commerce": { title: "For E-Commerce", h1: "AI Creative Coverage for Your Entire Catalog", sub: "Produce consistent imagery, offers and variants across products without a matching rise in cost.", hero: "ecom", rows: [
    ["Imagery", "Catalog Photos into Campaign Scenes", "Restage products without reshooting.", "Scene presets", "ecom"],
    ["Throughput", "Templates and Variant Grids", "Cover more products per launch.", "Systematic testing", "templates"],
    ["Market", "Competitor Positioning on Record", "Identify angles your category overuses.", "Saved analyzes", "competitor"],
    ["Prediction", "Select the Strongest Draft", "AI explains why one concept leads.", "Clear rationale", "scoring"],
  ], faq: [["How are large catalogs handled?", "Reuse templates and change imagery and headlines."]] },
  "use-case/agencies": { title: "For Agencies", h1: "Expand Client Capacity Without Diluting Quality", sub: "AI accelerates concepting, revision and reporting across separate client brands.", hero: "gallery", rows: [
    ["Delivery", "Client-Ready Options in One Session", "Move from brief to concepts quickly.", "Up to ten brands on Pro", "gallery"],
    ["Revisions", "Immediate Changes", "Every element stays editable.", "Live preview", "builder"],
    ["Evidence", "Defend Recommendations", "Combine scoring, performance data and competitor analysis.", "Shareable reports", "insights"],
    ["Collaboration", "One Workspace per Team", "Invite colleagues according to plan seats.", "Role-based ownership", "persona"],
  ], faq: [["How are client brands separated?", "Each client receives its own brand profile within the workspace."]] },
};
