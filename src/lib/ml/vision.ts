/** Convolution, pooling, shape arithmetic and box utilities for the Chapter 12 demos. */

export type Image = number[][]; // rows × cols

/** Cross-correlation (what deep-learning libraries call “convolution”) with zero padding. */
export function conv2d(img: Image, kernel: Image, stride = 1, padding = 0): Image {
  const H = img.length;
  const W = img[0]!.length;
  const kh = kernel.length;
  const kw = kernel[0]!.length;
  const outH = Math.floor((H + 2 * padding - kh) / stride) + 1;
  const outW = Math.floor((W + 2 * padding - kw) / stride) + 1;
  const at = (r: number, c: number) => (r < 0 || c < 0 || r >= H || c >= W ? 0 : img[r]![c]!);
  return Array.from({ length: Math.max(0, outH) }, (_, i) =>
    Array.from({ length: Math.max(0, outW) }, (_, j) => {
      let s = 0;
      for (let u = 0; u < kh; u++) for (let v = 0; v < kw; v++) s += at(i * stride - padding + u, j * stride - padding + v) * kernel[u]![v]!;
      return s;
    }),
  );
}

export function maxPool(img: Image, size = 2, stride = size): Image {
  const outH = Math.floor((img.length - size) / stride) + 1;
  const outW = Math.floor((img[0]!.length - size) / stride) + 1;
  return Array.from({ length: outH }, (_, i) =>
    Array.from({ length: outW }, (_, j) => {
      let m = -Infinity;
      for (let u = 0; u < size; u++) for (let v = 0; v < size; v++) m = Math.max(m, img[i * stride + u]![j * stride + v]!);
      return m;
    }),
  );
}

export const convOutputSize = (n: number, k: number, s: number, p: number) => Math.floor((n + 2 * p - k) / s) + 1;

export interface ConvLayerSpec {
  kind: "conv" | "pool";
  k: number;
  s: number;
  p: number;
  filters?: number; // conv only
}

export interface ShapeStep {
  label: string;
  size: number;
  channels: number;
  params: number;
  receptiveField: number;
}

/** Spatial size, channels, parameter count and receptive field after each layer. */
export function shapeTrace(input: number, inChannels: number, layers: readonly ConvLayerSpec[]): ShapeStep[] {
  const steps: ShapeStep[] = [{ label: "Giriş", size: input, channels: inChannels, params: 0, receptiveField: 1 }];
  let size = input;
  let c = inChannels;
  let rf = 1;
  let jump = 1; // distance in input pixels between adjacent outputs
  for (const l of layers) {
    size = convOutputSize(size, l.k, l.s, l.p);
    rf += (l.k - 1) * jump;
    jump *= l.s;
    const params = l.kind === "conv" ? (l.k * l.k * c + 1) * l.filters! : 0;
    if (l.kind === "conv") c = l.filters!;
    steps.push({ label: l.kind === "conv" ? `Conv ${l.k}×${l.k}, ${l.filters}` : `MaxPool ${l.k}×${l.k}`, size, channels: c, params, receptiveField: rf });
  }
  return steps;
}

/* ------------------------------- boxes ------------------------------- */

export interface Box {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

export function iou(a: Box, b: Box): number {
  const iw = Math.max(0, Math.min(a.x2, b.x2) - Math.max(a.x1, b.x1));
  const ih = Math.max(0, Math.min(a.y2, b.y2) - Math.max(a.y1, b.y1));
  const inter = iw * ih;
  const area = (r: Box) => (r.x2 - r.x1) * (r.y2 - r.y1);
  const union = area(a) + area(b) - inter;
  return union > 0 ? inter / union : 0;
}

/** Greedy non-maximum suppression; returns kept indices in descending score order. */
export function nms(boxes: readonly Box[], scores: readonly number[], iouThreshold: number, scoreThreshold = 0): number[] {
  const order = scores
    .map((s, i) => ({ s, i }))
    .filter((o) => o.s >= scoreThreshold)
    .sort((a, b) => b.s - a.s)
    .map((o) => o.i);
  const keep: number[] = [];
  for (const i of order) if (keep.every((k) => iou(boxes[k]!, boxes[i]!) <= iouThreshold)) keep.push(i);
  return keep;
}

/* --------------------------- sample images --------------------------- */

export type SampleImage = "cross" | "square" | "circle" | "diagonal";

export function sampleImage(kind: SampleImage, n = 14): Image {
  const c = (n - 1) / 2;
  return Array.from({ length: n }, (_, r) =>
    Array.from({ length: n }, (_, col) => {
      switch (kind) {
        case "cross":
          return Math.abs(r - c) <= 1 || Math.abs(col - c) <= 1 ? 1 : 0;
        case "square":
          return r >= 3 && r <= n - 4 && col >= 3 && col <= n - 4 && (r === 3 || r === n - 4 || col === 3 || col === n - 4) ? 1 : 0;
        case "circle": {
          const d = Math.hypot(r - c, col - c);
          return d >= 3.6 && d <= 5.2 ? 1 : 0;
        }
        case "diagonal":
          return Math.abs(r - col) <= 1 ? 1 : 0;
      }
    }),
  );
}

export const KERNELS = {
  vertical: { label: "Şaquli kənar", k: [[1, 0, -1], [1, 0, -1], [1, 0, -1]] },
  horizontal: { label: "Üfüqi kənar", k: [[1, 1, 1], [0, 0, 0], [-1, -1, -1]] },
  blur: { label: "Bulanıqlaşdırma", k: [[1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9], [1 / 9, 1 / 9, 1 / 9]] },
  sharpen: { label: "Kəskinləşdirmə", k: [[0, -1, 0], [-1, 5, -1], [0, -1, 0]] },
  diagonal: { label: "Diaqonal", k: [[2, -1, -1], [-1, 2, -1], [-1, -1, 2]] },
} satisfies Record<string, { label: string; k: Image }>;
export type KernelId = keyof typeof KERNELS;
