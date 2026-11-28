/** Helpers for the Chapter 16 demos: image patches, (shifted-)window attention and the contrastive (InfoNCE) loss. */

/** Splits a square image (rows × cols) into p×p patches, row-major; each patch is a flat array. */
export function patchify(img: readonly (readonly number[])[], p: number): number[][] {
  const n = img.length;
  const out: number[][] = [];
  for (let r = 0; r < n; r += p)
    for (let c = 0; c < n; c += p) {
      const patch: number[] = [];
      for (let i = 0; i < p; i++) for (let j = 0; j < p; j++) patch.push(img[r + i]?.[c + j] ?? 0);
      out.push(patch);
    }
  return out;
}

export type AttentionMode = "global" | "window" | "shifted";

/**
 * Can token (r1, c1) attend to token (r2, c2) on a side×side grid?
 * Window attention: same w×w window. Shifted: windows displaced by w/2 (cyclic shift as in Swin).
 */
export function canAttend(mode: AttentionMode, side: number, w: number, r1: number, c1: number, r2: number, c2: number): boolean {
  if (mode === "global") return true;
  const s = mode === "shifted" ? Math.floor(w / 2) : 0;
  const win = (v: number) => Math.floor((((v - s) % side) + side) % side / w);
  return win(r1) === win(r2) && win(c1) === win(c2);
}

export function attentionPairs(mode: AttentionMode, side: number, w: number): number {
  return mode === "global" ? side ** 4 : side * side * w * w;
}

/** Symmetric InfoNCE loss for a batch similarity matrix S (images × texts), matching pairs on the diagonal. */
export function infoNCE(S: readonly (readonly number[])[], temperature: number): { loss: number; rowProbs: number[][] } {
  const n = S.length;
  const softmax = (row: number[]) => {
    const m = Math.max(...row);
    const e = row.map((v) => Math.exp(v - m));
    const t = e.reduce((a, b) => a + b, 0);
    return e.map((v) => v / t);
  };
  const rowProbs = S.map((row) => softmax(row.map((v) => v / temperature)));
  const colProbs = Array.from({ length: n }, (_, j) => softmax(S.map((row) => row[j]! / temperature)));
  let loss = 0;
  for (let i = 0; i < n; i++) loss += -Math.log(rowProbs[i]![i]!) - Math.log(colProbs[i]![i]!);
  return { loss: loss / (2 * n), rowProbs };
}
