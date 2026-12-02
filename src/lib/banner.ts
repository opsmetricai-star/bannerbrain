/** Canvas banner renderer shared by preview, PNG export and video frames. */
export const sizes = { "Square 1080×1080": [1080, 1080], "Portrait 1080×1350": [1080, 1350], "Story 1080×1920": [1080, 1920], "Landscape 1200×628": [1200, 628], "Display 300×250": [300, 250] } as const;
export type SizeName = keyof typeof sizes;
export const layouts = ["Split", "Overlay", "Bold", "Minimal", "Frame"] as const;
export type Design = { headline: string; subheadline: string; cta: string; layout: (typeof layouts)[number]; size: SizeName; primary: string; secondary: string; brandName: string; imagePath?: string; logoPath?: string };

const readable = (hex: string) => { const n = parseInt(hex.slice(1), 16); return ((n >> 16) * 299 + ((n >> 8) & 255) * 587 + (n & 255) * 114) / 1000 > 150 ? "#0f082b" : "#ffffff"; };

function wrap(g: CanvasRenderingContext2D, text: string, maxW: number) {
  const lines: string[] = []; let line = "";
  for (const word of text.split(/\s+/)) { const t = line ? `${line} ${word}` : word; if (g.measureText(t).width > maxW && line) { lines.push(line); line = word; } else line = t; }
  if (line) lines.push(line);
  return lines;
}
function cover(g: CanvasRenderingContext2D, img: CanvasImageSource & { width: number; height: number }, x: number, y: number, w: number, h: number, zoom = 1) {
  const k = Math.max(w / img.width, h / img.height) * zoom;
  g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
  g.drawImage(img, x + (w - img.width * k) / 2, y + (h - img.height * k) / 2, img.width * k, img.height * k);
  g.restore();
}

export function drawBanner(c: HTMLCanvasElement, d: Design, img?: HTMLImageElement | null, logo?: HTMLImageElement | null, motion = { zoom: 1, reveal: 1, dx: 0 }) {
  const [w, h] = sizes[d.size];
  if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
  const g = c.getContext("2d")!;
  const u = Math.min(w, h) / 100, wide = w / h > 1.1;
  const art = (x: number, y: number, aw: number, ah: number) => {
    if (img) return cover(g, img, x + motion.dx * u, y, aw, ah, motion.zoom);
    const grad = g.createLinearGradient(x, y, x + aw, y + ah); grad.addColorStop(0, d.primary); grad.addColorStop(1, d.secondary);
    g.fillStyle = grad; g.fillRect(x, y, aw, ah);
    g.fillStyle = "rgba(255,255,255,.18)";
    for (const [fx, fy, r] of [[0.72, 0.28, 0.22], [0.25, 0.72, 0.3], [0.55, 0.52, 0.12]]) { g.beginPath(); g.arc(x + aw * fx + motion.dx * u * 2, y + ah * fy, Math.min(aw, ah) * r * motion.zoom, 0, 7); g.fill(); }
  };
  let box = { x: 7 * u, y: 0, w: w - 14 * u, h: 0 }, bg = "#ffffff", fg = d.secondary;
  g.clearRect(0, 0, w, h);
  if (d.layout === "Split") {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (wide) { art(w / 2, 0, w / 2, h); box = { x: 6 * u, y: 0, w: w / 2 - 12 * u, h }; } else { art(0, 0, w, h * 0.56); box = { ...box, y: h * 0.56, h: h * 0.44 }; }
  } else if (d.layout === "Overlay") {
    art(0, 0, w, h);
    const s = g.createLinearGradient(0, h * 0.3, 0, h); s.addColorStop(0, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(0,0,0,.82)"); g.fillStyle = s; g.fillRect(0, 0, w, h);
    fg = "#ffffff"; box = { ...box, y: h * 0.45, h: h * 0.55 };
  } else if (d.layout === "Bold") {
    bg = d.secondary; fg = readable(bg); g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (wide) { art(w * 0.58, 6 * u, w * 0.42 - 6 * u, h - 12 * u); box = { x: 6 * u, y: 9 * u, w: w * 0.5, h: h - 9 * u }; } else { art(7 * u, h * 0.49, w - 14 * u, h * 0.51 - 7 * u); box = { ...box, y: 10 * u, h: h * 0.49 - 10 * u }; }
  } else if (d.layout === "Minimal") {
    bg = "#f4f1ea"; fg = "#17201c"; g.fillStyle = bg; g.fillRect(0, 0, w, h);
    if (wide) { art(w * 0.55, 0, w * 0.45, h); box = { x: 7 * u, y: 0, w: w * 0.42, h }; } else { art(w * 0.15, 11 * u, w * 0.7, h * 0.45); box = { ...box, y: h * 0.45 + 11 * u, h: h * 0.55 - 11 * u }; }
  } else {
    g.fillStyle = d.primary; g.fillRect(0, 0, w, h); art(3.5 * u, 3.5 * u, w - 7 * u, h - 7 * u);
    const ph = wide ? h * 0.62 : h * 0.4; g.fillStyle = "#fff"; g.fillRect(3.5 * u, h - ph - 3.5 * u, wide ? w * 0.6 : w - 7 * u, ph);
    box = { x: 8 * u, y: h - ph - 3.5 * u, w: (wide ? w * 0.6 : w - 7 * u) - 9 * u, h: ph };
  }
  // Fit the text block inside its box, shrinking until it fits.
  let k = 1, head: string[] = [], sub: string[] = [], total = 0;
  const font = (weight: number, px: number) => `${weight} ${px}px "Cal Sans", Inter, Arial, sans-serif`;
  for (; k > 0.35; k -= 0.05) {
    g.font = font(700, 8.4 * u * k); head = wrap(g, d.headline, box.w);
    const wideHead = head.some((l) => g.measureText(l).width > box.w);
    g.font = font(400, 3.9 * u * k); sub = wrap(g, d.subheadline, box.w);
    total = head.length * 9.4 * u * k + sub.length * 5.2 * u * k + 15 * u * k;
    if (!wideHead && total <= box.h - 8 * u) break;
  }
  g.globalAlpha = motion.reveal;
  let y = box.y + Math.max(4 * u, (box.h - total) / 2) + (1 - motion.reveal) * 5 * u;
  g.textBaseline = "top"; g.fillStyle = fg; g.font = font(700, 8.4 * u * k);
  for (const l of head) { g.fillText(l, box.x, y); y += 9.4 * u * k; }
  y += 2 * u * k; g.font = font(400, 3.9 * u * k); g.globalAlpha = 0.85 * motion.reveal;
  for (const l of sub) { g.fillText(l, box.x, y); y += 5.2 * u * k; }
  g.globalAlpha = motion.reveal; y += 3 * u * k;
  if (d.cta) {
    g.font = font(700, 3.8 * u * k); const bw = g.measureText(d.cta).width + 8 * u * k, bh = 9 * u * k;
    g.fillStyle = d.primary; g.beginPath(); g.roundRect(box.x, y, bw, bh, 1.8 * u * k); g.fill();
    g.fillStyle = readable(d.primary); g.textBaseline = "middle"; g.fillText(d.cta, box.x + 4 * u * k, y + bh / 2);
  }
  g.globalAlpha = 1; g.textBaseline = "top";
  if (logo) { const lw = 16 * u, lh = Math.min(12 * u, (logo.height / logo.width) * lw); g.drawImage(logo, 6 * u, 6 * u, (lh * logo.width) / logo.height, lh); }
  else if (d.brandName) { g.font = font(700, 3.6 * u); const bw = g.measureText(d.brandName).width; g.fillStyle = "rgba(255,255,255,.92)"; g.fillRect(5 * u, 5 * u, bw + 4 * u, 6.4 * u); g.fillStyle = "#0f082b"; g.fillText(d.brandName, 7 * u, 6.4 * u); }
}
