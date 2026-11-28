/** Transformer building blocks for the Chapter 15 demos: attention, positional encodings and sampling filters. */

export type Matrix = number[][];

const dot = (a: readonly number[], b: readonly number[]) => a.reduce((s, v, i) => s + v * b[i]!, 0);

export function softmaxRow(row: readonly number[]): number[] {
  const m = Math.max(...row.filter((v) => v !== -Infinity));
  const e = row.map((v) => (v === -Infinity ? 0 : Math.exp(v - m)));
  const s = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / s);
}

export const matVec = (W: Matrix, x: readonly number[]) => W.map((row) => dot(row, x));

/** Scaled dot-product attention weights for queries Q and keys K (rows = positions); `causal` hides the future. */
export function attentionWeights(Q: Matrix, K: Matrix, causal: boolean, scale = true): Matrix {
  const d = Q[0]?.length ?? 1;
  return Q.map((q, i) => softmaxRow(K.map((k, j) => (causal && j > i ? -Infinity : dot(q, k) / (scale ? Math.sqrt(d) : 1)))));
}

export function attend(weights: Matrix, V: Matrix): Matrix {
  const d = V[0]?.length ?? 0;
  return weights.map((w) => Array.from({ length: d }, (_, c) => w.reduce((s, a, j) => s + a * V[j]![c]!, 0)));
}

/** Sinusoidal positional encoding PE[pos][2i] = sin(pos / 10000^(2i/d)), PE[pos][2i+1] = cos(…). */
export function positionalEncoding(maxLen: number, d: number): Matrix {
  return Array.from({ length: maxLen }, (_, pos) =>
    Array.from({ length: d }, (_, j) => {
      const i = Math.floor(j / 2);
      const angle = pos / 10000 ** ((2 * i) / d);
      return j % 2 === 0 ? Math.sin(angle) : Math.cos(angle);
    }),
  );
}

export const cosineSimilarity = (a: readonly number[], b: readonly number[]) => dot(a, b) / Math.sqrt(dot(a, a) * dot(b, b));

/** Probability filtering used when sampling from a language model. */
export function filteredDistribution(logits: readonly number[], temperature: number, topK: number | null, topP: number | null): number[] {
  const z = logits.map((l) => l / Math.max(1e-6, temperature));
  let p = softmaxRow(z);
  const order = p.map((v, i) => ({ v, i })).sort((a, b) => b.v - a.v);
  const keep = new Set<number>();
  let cum = 0;
  order.forEach(({ v, i }, rank) => {
    const inK = topK === null || rank < topK;
    const inP = topP === null || cum < topP; // keep tokens until the cumulative mass reaches p
    if (inK && inP) keep.add(i);
    cum += v;
  });
  p = p.map((v, i) => (keep.has(i) ? v : 0));
  const s = p.reduce((a, b) => a + b, 0);
  return p.map((v) => v / s);
}
