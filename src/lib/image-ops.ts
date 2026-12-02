/** Deterministic pixel operations that run in the browser. */
export function removeBackground(data: Uint8ClampedArray, w: number, h: number, tolerance: number) {
  // Flood fill inward from the edges, matching the average corner colour.
  const corners = [0, w - 1, (h - 1) * w, h * w - 1];
  const ref = [0, 1, 2].map((c) => corners.reduce((s, p) => s + data[p * 4 + c], 0) / 4);
  const near = (p: number) => Math.hypot(data[p * 4] - ref[0], data[p * 4 + 1] - ref[1], data[p * 4 + 2] - ref[2]) <= tolerance;
  const seen = new Uint8Array(w * h);
  const stack: number[] = [];
  const push = (p: number) => { if (!seen[p] && near(p)) { seen[p] = 1; stack.push(p); } };
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
  while (stack.length) {
    const p = stack.pop()!, x = p % w;
    data[p * 4 + 3] = 0;
    if (x > 0) push(p - 1);
    if (x < w - 1) push(p + 1);
    if (p >= w) push(p - w);
    if (p < w * (h - 1)) push(p + w);
  }
}

export function sharpen(src: Uint8ClampedArray, w: number, h: number, amount: number) {
  const out = new Uint8ClampedArray(src);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
    const i = (y * w + x) * 4;
    for (let c = 0; c < 3; c++) out[i + c] = src[i + c] * (1 + 4 * amount) - amount * (src[i + c - 4] + src[i + c + 4] + src[i + c - w * 4] + src[i + c + w * 4]);
  }
  return out;
}
