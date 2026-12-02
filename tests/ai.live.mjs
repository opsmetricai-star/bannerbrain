// Live calls to Gemini. Run: node --env-file=.env.local tests/ai.live.mjs
import { tools } from "../src/lib/tools.ts";
const png = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAAAb0lEQVR4nO3PAQkAAAyEwO9feoshgnABdLep8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3I8QUNyPEFDcjxBQ3IPanc8OLTqLCDAAAAAElFTkSuQmCC";
const cases = {
  "ad-creatives": { brief: "Reusable green water bottle that keeps drinks cold all day", count: 3 },
  copy: { product: "Online bookkeeping for freelancers" },
  personas: { business: "A neighbourhood bakery with delivery" },
  social: { idea: "Weekend sourdough drop" },
  ugc: { product: "Foldable desk lamp" },
  video: { brief: "Cold brew subscription" },
  competitors: { url: "https://example.com" },
  "instant-ads": { url: "https://example.com" },
  compliance: { platform: "meta", headline: "Guaranteed weight loss", text: "Are you overweight? Try this." },
  scoring: { image: png },
  localize: { headline: "Fresh every morning", subheadline: "Delivered to your door", cta: "Order now", languages: "French, Spanish" },
  "insight-summary": { metrics: '[{"name":"A","ctr":0.02,"roas":3.1},{"name":"B","ctr":0.01,"roas":0.8}]' },
  image: { prompt: "A green water bottle on a stone plinth" },
};
for (const [name, input] of Object.entries(cases)) {
  try {
    const r = await tools[name].run(tools[name].schema.parse(input), null);
    console.log("PASS", name, JSON.stringify(r.output).slice(0, 110));
  } catch (e) { console.log("FAIL", name, e.message.slice(0, 160)); }
}
