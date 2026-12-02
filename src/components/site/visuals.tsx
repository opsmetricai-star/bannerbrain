import { Icon } from "../Icon";
/* Original illustrations drawn in SVG/CSS for the product mock-ups on the marketing site. */
export type Kind = "can" | "bottle" | "burger" | "phones" | "chair" | "shirt" | "plant" | "shoe";
const scenes = {
  mint: ["#fde0ea", "#a59fbb"], forest: ["#8c1f52", "#0f082b"], sun: ["#ffe9b8", "#f2b85a"], sky: ["#cfe6ff", "#7fb0e8"],
  stone: ["#eceae4", "#c9c4b8"], night: ["#2b3350", "#0b1020"], lime: ["#eefbc4", "#a9d65a"], clay: ["#f6d9cc", "#dc9a7e"],
} as const;
export type Scene = keyof typeof scenes;

export function Product({ kind }: { kind: Kind }) {
  switch (kind) {
    case "can": return <g><rect x="35" y="14" width="30" height="76" rx="7" fill="#ef2b70" /><rect x="35" y="36" width="30" height="30" fill="#eefbc4" /><circle cx="50" cy="51" r="9" fill="#0f082b" /><rect x="37" y="11" width="26" height="6" rx="3" fill="#d8cfd3" /><rect x="40" y="19" width="4" height="66" fill="#fff" opacity=".25" /></g>;
    case "bottle": return <g><rect x="43" y="8" width="14" height="16" rx="3" fill="#0f082b" /><rect x="34" y="22" width="32" height="68" rx="9" fill="#fbf7f8" stroke="#d9c6cf" /><rect x="38" y="42" width="24" height="30" rx="3" fill="#ef2b70" /><rect x="42" y="50" width="16" height="3" fill="#fff" /><rect x="45" y="57" width="10" height="2" fill="#fff" /></g>;
    case "burger": return <g><path d="M20 48c0-30 60-30 60 0z" fill="#e8a24a" /><path d="M18 50h64l-6 7-8-4-9 6-10-6-10 6-9-6-8 4z" fill="#5fae4a" /><rect x="20" y="57" width="60" height="11" rx="5" fill="#7a3f27" /><path d="M22 58h56l-12 9-8-7z" fill="#ffd45c" /><rect x="21" y="69" width="58" height="14" rx="7" fill="#d9903f" /><g fill="#fff3d6"><circle cx="38" cy="34" r="1.6" /><circle cx="52" cy="29" r="1.6" /><circle cx="63" cy="37" r="1.6" /></g></g>;
    case "phones": return <g fill="none"><path d="M25 62V48c0-34 50-34 50 0v14" stroke="#ebe1e6" strokeWidth="7" /><rect x="18" y="52" width="17" height="30" rx="8" fill="#ef2b70" /><rect x="65" y="52" width="17" height="30" rx="8" fill="#ef2b70" /></g>;
    case "chair": return <g fill="#b9774a"><rect x="28" y="20" width="44" height="34" rx="12" /><rect x="22" y="52" width="56" height="16" rx="7" fill="#d09263" /><path d="M28 68l-5 22h5l7-22zM72 68l5 22h-5l-7-22z" fill="#5d3b26" /></g>;
    case "shirt": return <g><path d="M35 15l-18 10 8 18 9-4v48h32V39l9 4 8-18-18-10c-5 10-25 10-30 0z" fill="#fff" stroke="#d9c6cf" /><rect x="42" y="45" width="16" height="3" fill="#ef2b70" /></g>;
    case "plant": return <g><path d="M33 62h34l-5 28H38z" fill="#c76b4b" /><g fill="#2f8f5b"><ellipse cx="38" cy="43" rx="9" ry="19" transform="rotate(-32 38 43)" /><ellipse cx="51" cy="34" rx="9" ry="22" /><ellipse cx="64" cy="45" rx="9" ry="18" transform="rotate(35 64 45)" /></g></g>;
    case "shoe": return <g><path d="M14 66c4-22 14-26 22-18 8 10 18 13 32 15 14 2 20 8 18 15H16z" fill="#ef2b70" /><path d="M14 75h72c0 7-4 9-10 9H22c-6 0-8-3-8-9z" fill="#fff" /><path d="M40 54l8-6M47 59l8-6" stroke="#fff" strokeWidth="2.5" /></g>;
  }
}

export function Shot({ kind, scene = "mint", className = "" }: { kind: Kind; scene?: Scene; className?: string }) {
  const [a, b] = scenes[scene];
  const id = `g-${scene}`;
  return (
    <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className={`block rounded-xl ${className}`} role="img" aria-label={`${kind} illustration`}>
      <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></linearGradient></defs>
      <rect width="100" height="100" fill={`url(#${id})`} />
      <circle cx="78" cy="22" r="16" fill="#fff" opacity=".18" />
      <ellipse cx="50" cy="90" rx="34" ry="5" fill="#000" opacity=".16" />
      <Product kind={kind} />
    </svg>
  );
}

export function AdCard({ kind, scene, headline, cta = "Shop now", score, className = "" }: { kind: Kind; scene: Scene; headline: string; cta?: string; score?: number; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-panel bg-white ${className}`}>
      {score && <p className="bg-brand-soft px-2 py-1.5 text-center text-[11px] font-bold text-brand">Sample score {score}/100</p>}
      <Shot kind={kind} scene={scene} className="aspect-square w-full !rounded-none" />
      <div className="p-2.5"><p className="font-display text-[13px] leading-4">{headline}</p><span className="mt-2 inline-block rounded bg-ink px-2 py-1 text-[10px] font-semibold text-white">{cta}</span></div>
    </div>
  );
}

export function Ring({ value, label, color = "#ef2b70" }: { value: number; label: string; color?: string }) {
  return (
    <div className="rounded-xl border border-panel bg-white p-3 text-center">
      <p className="mb-2 text-[11px] font-semibold">{label}</p>
      <div className="mx-auto grid size-16 place-items-center rounded-full" style={{ background: `conic-gradient(${color} ${value}%, #ede3e8 0)` }}>
        <span className="grid size-12 place-items-center rounded-full bg-white text-xs font-bold">{value}%</span>
      </div>
    </div>
  );
}

const Tag = ({ children }: { children: React.ReactNode }) => <span className="rounded-lg bg-panel px-2 py-2.5 text-center text-[11px] font-semibold">{children}</span>;

function Flow({ left, right, kind }: { left: string; right: string; kind: Kind }) {
  return (
    <div>
      <div className="grid grid-cols-[1fr_auto_1fr] items-center"><Tag>{left}</Tag><div className="checker mx-3 w-16 rounded-lg border border-panel p-1"><Shot kind={kind} className="aspect-square w-full !rounded-md" /></div><Tag>{right}</Tag></div>
      <div className="mx-auto h-6 w-1/2 rounded-t-lg border border-b-0 border-panel" />
    </div>
  );
}

export type VisualName = "hero" | "video" | "creatives" | "shoots" | "utility" | "scoring" | "competitor" | "builder" | "ecom" | "prompts" | "instant" | "persona" | "insights" | "compliance" | "templates" | "copy" | "fashion" | "social" | "ugc" | "gallery" | "invoice";

export function Visual({ name }: { name: VisualName }) {
  switch (name) {
    case "video": return <div><Flow left="Your product image" right="Motion template" kind="can" /><div className="grid grid-cols-2 gap-3">{(["sun", "sky"] as const).map((s) => <div key={s} className="relative"><Shot kind="can" scene={s} className="aspect-[3/4] w-full" /><span className="absolute inset-0 m-auto grid size-10 place-items-center rounded-full bg-white/90"><Icon name="video" /></span></div>)}</div></div>;
    case "creatives": return <div className="grid grid-cols-2 gap-3 pt-2"><AdCard kind="chair" scene="stone" headline="Free delivery on every seat" className="float" /><AdCard kind="bottle" scene="forest" headline="Ready for calmer skin?" cta="Discover" className="mt-8" /></div>;
    case "shoots": return <div><Flow left="Your product" right="Our AI" kind="bottle" /><div className="grid grid-cols-4 gap-2">{(["stone", "forest", "clay", "mint", "sun", "night", "lime", "sky"] as const).map((s) => <Shot key={s} kind="bottle" scene={s} className="aspect-square w-full" />)}</div></div>;
    case "utility": return <div className="mx-auto max-w-[260px] rounded-xl border border-panel bg-white p-3"><p className="mb-2 text-xs font-bold">Background Remover</p><div className="relative overflow-hidden rounded-lg"><Shot kind="shoe" scene="sky" className="aspect-square w-full" /><div className="checker absolute inset-y-0 left-0 w-1/2 overflow-hidden"><svg viewBox="0 0 100 100" className="h-full w-[200%] max-w-none"><Product kind="shoe" /></svg></div><div className="absolute inset-y-0 left-1/2 w-0.5 bg-brand" /></div></div>;
    case "scoring": return <div className="grid grid-cols-[1fr_1.1fr] gap-3"><div className="space-y-2"><div className="grid grid-cols-2 gap-2"><Ring value={85} label="Performance" /><Ring value={75} label="Clarity" color="#0f082b" /></div>{([["Shorten button text", 5], ["Tighten the headline", 5], ["Raise button contrast", 10], ["Enlarge the logo", 3]] as const).map(([t, p]) => <p key={t} className="flex justify-between gap-1 rounded-lg bg-panel px-2.5 py-2 text-[11px]">{t}<b className="text-brand">+{p}</b></p>)}</div><div className="relative self-start"><AdCard kind="phones" scene="night" headline="Premium sound, honest price" /><div className="absolute left-1/4 top-1/4 size-20 rounded-full bg-[radial-gradient(circle,rgba(255,80,0,.75),rgba(255,230,0,.45),transparent_70%)]" /></div></div>;
    case "competitor": return <div className="grid grid-cols-2 gap-3"><div className="rounded-xl border border-panel bg-white p-3"><p className="mb-3 text-xs font-bold">Competitor angles</p><div className="grid grid-cols-2 gap-2">{["Price", "Speed", "Proof", "Gift", "Eco", "Trial"].map((x, i) => <span key={x} className={`rounded-lg py-4 text-center text-[11px] font-semibold ${i === 1 ? "bg-brand text-white" : "bg-page"}`}>{x}</span>)}</div></div><div className="space-y-3"><AdCard kind="shoe" scene="lime" headline="Run further for less" /><div className="rounded-lg bg-ink p-3 text-xs text-white">Gap found: nobody mentions repairs.</div></div></div>;
    case "builder": return <div><div className="grid grid-cols-4 gap-2">{([["Brand", "◆ Fern"], ["Size", "1080×1920"], ["Texts", "Join now!"], ["Image", "Product"]] as const).map(([a, b]) => <div key={a} className="min-w-0 rounded-xl border border-panel bg-white p-2.5"><p className="text-[10px] text-muted">{a}</p><p className="mt-2 truncate text-xs font-semibold">{b}</p></div>)}</div><p className="mx-auto my-4 w-max rounded-lg bg-ink px-6 py-2.5 text-xs font-bold text-white">Generate</p><div className="grid grid-cols-3 gap-3"><AdCard kind="plant" scene="mint" headline="Bring the outside in" score={96} /><AdCard kind="plant" scene="forest" headline="Low care, big calm" score={94} /><AdCard kind="plant" scene="clay" headline="Delivered potted" score={92} /></div></div>;
    case "ecom": return <div><div className="mb-3 flex items-center gap-3 rounded-xl border border-panel bg-white p-3"><div className="checker w-20 rounded-lg"><svg viewBox="0 0 100 100"><Product kind="bottle" /></svg></div><span className="text-2xl text-brand">+</span><span className="text-xs font-semibold">Scene: desk with houseplant</span></div><div className="grid grid-cols-2 gap-3">{([["stone", "Desk"], ["mint", "Custom style"], ["clay", "Terracotta"], ["sky", "White platform"]] as const).map(([s, l]) => <figure key={s} className="relative"><Shot kind="bottle" scene={s} className="aspect-[4/3] w-full" /><figcaption className="absolute bottom-2 left-2 rounded bg-white px-2 py-1 text-[10px] font-semibold">{l}</figcaption></figure>)}</div></div>;
    case "prompts": return <div className="grid grid-cols-2 gap-3">{([["forest", "Flame-grilled burger on slate with drifting smoke"], ["sun", "Cheeseburger on rustic oak in morning light"], ["night", "Burger in a neon retro diner"], ["clay", "Close-up stack with melting cheddar"]] as const).map(([s, t]) => <div key={s} className="overflow-hidden rounded-xl border border-panel bg-white"><Shot kind="burger" scene={s} className="aspect-[4/3] w-full !rounded-none" /><p className="p-2.5 text-[11px] text-muted">Prompt: “{t}.”</p></div>)}</div>;
    case "instant": return <div><div className="flex items-center gap-2 rounded-xl border border-panel bg-white p-2"><span className="flex-1 truncate px-2 text-xs text-muted">https://yourshop.com/new-arrivals</span><span className="rounded-lg bg-brand px-4 py-2 text-xs font-bold text-white">Scan</span></div><div className="mt-4 grid grid-cols-3 gap-3"><AdCard kind="shirt" scene="mint" headline="Soft cotton, sharp fit" /><AdCard kind="shirt" scene="night" headline="The only tee you need" className="mt-6" /><AdCard kind="shirt" scene="sun" headline="Summer drop is live" /></div></div>;
    case "persona": return <div className="space-y-3">{([["The Efficiency Buyer", "Needs measurable results this quarter."], ["The Brand Guardian", "Requires strict identity control."], ["The Growth Operator", "Ships variants and acts on data."]] as const).map(([n, d]) => <div key={n} className="flex gap-4 rounded-xl border border-panel bg-white p-4"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-brand-soft text-brand"><Icon name="users" className="size-6" /></span><span><b className="font-display text-base">{n}</b><span className="block text-xs text-muted">{d}</span><span className="mt-2 flex flex-wrap gap-1.5"><i className="chip">Pain point</i><i className="chip">Trigger</i><i className="chip">Channel</i></span></span></div>)}</div>;
    case "insights": return <div className="rounded-xl border border-panel bg-white p-4"><div className="grid grid-cols-3 gap-2">{([["CTR", "2.4%"], ["CPA", "$11"], ["ROAS", "3.1×"]] as const).map(([a, b]) => <div key={a} className="rounded-lg bg-page p-3"><p className="text-[11px] text-muted">{a} (sample)</p><b className="font-display text-xl">{b}</b></div>)}</div><div className="mt-4 flex h-40 items-end gap-2">{[35, 50, 44, 68, 60, 82, 74, 92, 70, 58].map((h, i) => <span key={i} className="flex-1 rounded-t bg-brand" style={{ height: `${h}%`, opacity: 0.35 + i / 15 }} />)}</div><p className="mt-3 rounded-lg bg-ink p-2.5 text-xs text-white">Fatigue alert: creative B is losing momentum.</p></div>;
    case "compliance": return <div className="space-y-2">{([["check", "Headline length fits the placement"], ["alert", "Guarantee claim may be rejected"], ["check", "No personal-attribute targeting"], ["alert", "Discount claim needs stated terms"], ["check", "Brand name used consistently"]] as const).map(([i, t]) => <p key={t} className="flex items-center gap-3 rounded-xl border border-panel bg-white p-4 text-sm"><Icon name={i} className="size-5 text-brand" />{t}</p>)}</div>;
    case "invoice": return <div className="rounded-xl border border-panel bg-white p-4"><p className="mb-3 flex items-center gap-2 text-sm font-bold"><Icon name="doc" className="size-5 text-brand" />Sample media invoice</p>{([["Social placements", "4,200.00"], ["Search placements", "2,750.00"], ["Production", "900.00"], ["Tax", "785.00"]] as const).map(([a, b]) => <p key={a} className="flex justify-between border-t border-panel py-2.5 text-sm"><span>{a}</span><b>{b}</b></p>)}<p className="flex justify-between rounded-lg bg-ink p-3 text-sm text-white"><span>Total (USD)</span><b>8,635.00</b></p><p className="mt-3 flex items-center gap-2 text-xs text-muted"><Icon name="check" className="text-brand" />Arithmetic verified</p></div>;
    case "templates": return <div className="grid grid-cols-3 gap-3">{(["mint", "forest", "sun", "sky", "lime", "clay"] as const).map((s, i) => <AdCard key={s} kind={(["shoe", "can", "chair"] as const)[i % 3]} scene={s} headline={["Headline A", "Headline B", "Headline C"][i % 3]} />)}</div>;
    case "copy": return <div className="space-y-3">{([["AIDA", "Stop scrolling: your next best seller needs a better first line."], ["PAS", "Slow launches cost sales. Write ten angles before lunch."], ["BAB", "Blank page this morning, testable copy by noon."]] as const).map(([f, t]) => <div key={f} className="rounded-xl border border-panel bg-white p-4"><span className="chip">{f}</span><p className="mt-2 font-display text-lg leading-6">{t}</p></div>)}</div>;
    case "fashion": return <div className="grid grid-cols-3 gap-3">{(["stone", "clay", "forest"] as const).map((s, i) => <Shot key={s} kind="shirt" scene={s} className={`aspect-[9/16] w-full ${i === 1 ? "mt-6" : ""}`} />)}</div>;
    case "social": return <div className="mx-auto max-w-[300px] rounded-2xl border border-panel bg-white p-3"><p className="mb-2 flex items-center gap-2 text-xs font-bold"><span className="size-7 rounded-full bg-brand" />yourbrand</p><Shot kind="plant" scene="lime" className="aspect-square w-full" /><p className="mt-2 text-xs">Office greenery with minimal upkeep. <span className="text-brand">#slowliving</span></p></div>;
    case "ugc": return <div className="grid grid-cols-3 gap-3">{["Talking head", "Show & tell", "Try-on"].map((t, i) => <div key={t} className="flex aspect-[9/16] flex-col justify-between rounded-xl bg-gradient-to-b from-ink-2 to-ink p-3 text-white"><span><Icon name={(["users", "card", "image"] as const)[i]} className="size-8" /></span><span><span className="rounded bg-brand px-1.5 py-0.5 text-[10px] font-bold">Hook</span><b className="mt-1 block text-xs">{t}</b></span></div>)}</div>;
    case "gallery": return <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">{(["can", "bottle", "burger", "phones", "chair", "shirt", "plant", "shoe"] as const).map((k, i) => <AdCard key={k} kind={k} scene={(["mint", "forest", "sun", "night", "stone", "clay", "lime", "sky"] as const)[i]} headline="Sample concept" />)}</div>;
    case "hero": return (
      <div className="card mx-auto max-w-[1100px] p-3 sm:p-5">
        <div className="grid gap-4 rounded-2xl bg-page p-4 lg:grid-cols-[170px_1fr_220px]">
          <div className="hidden space-y-1 self-start rounded-xl bg-white p-3 lg:block">{["Dashboard", "Ad Creatives", "Photoshoots", "Videos", "Insights", "Scoring", "Competitors"].map((x, i) => <p key={x} className={`rounded-lg px-3 py-2 text-xs font-semibold ${i === 1 ? "bg-brand-soft text-brand" : ""}`}>{x}</p>)}</div>
          <div className="grid grid-cols-2 gap-3 self-start sm:grid-cols-3"><AdCard kind="can" scene="lime" headline="Zero sugar, full zing" score={97} /><AdCard kind="shoe" scene="forest" headline="Built for wet mornings" score={93} /><AdCard kind="bottle" scene="mint" headline="Skin that feels rested" score={91} className="hidden sm:block" /></div>
          <div className="grid grid-cols-2 gap-3 self-start lg:grid-cols-1"><div className="float"><Ring value={97} label="Creative score" /></div><div className="rounded-xl bg-white p-3"><p className="text-[11px] text-muted">Ad fatigue check</p><b className="font-display text-2xl">Healthy</b><div className="mt-2 h-2 rounded bg-panel"><div className="h-2 w-3/4 rounded bg-brand" /></div></div></div>
        </div>
        <p className="pt-3 text-center text-[11px] text-muted">Illustrative interface with sample data</p>
      </div>
    );
  }
}
