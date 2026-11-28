/** NLP helpers for the Chapter 14–15 demos: BPE, beam search over a toy language model, softmax with temperature. */

export const azLower = (s: string) => s.replace(/İ/g, "i").replace(/I/g, "ı").toLowerCase();

export const words = (text: string) => azLower(text).match(/[a-zəğıöüşç0-9]+/g) ?? [];

export interface BpeResult {
  merges: [string, string][];
  /** Tokenisation of every word occurrence after all merges. */
  tokens: string[][];
}

function applyMerge(symbols: string[], a: string, b: string): string[] {
  const out: string[] = [];
  for (let i = 0; i < symbols.length; i++) {
    if (i < symbols.length - 1 && symbols[i] === a && symbols[i + 1] === b) {
      out.push(a + b);
      i++;
    } else out.push(symbols[i]!);
  }
  return out;
}

/** Learns up to `nMerges` BPE merges on the words of `text` (each word starts with “▁”). */
export function learnBpe(text: string, nMerges: number): BpeResult {
  const ws = words(text);
  const counts = new Map<string, number>();
  for (const w of ws) counts.set(w, (counts.get(w) ?? 0) + 1);
  let vocab = [...counts.entries()].map(([w, c]) => ({ symbols: ["▁", ...w], word: w, c }));
  const merges: [string, string][] = [];
  for (let m = 0; m < nMerges; m++) {
    const pairs = new Map<string, number>();
    for (const { symbols, c } of vocab)
      for (let i = 0; i < symbols.length - 1; i++) {
        const key = `${symbols[i]}\u0000${symbols[i + 1]}`;
        pairs.set(key, (pairs.get(key) ?? 0) + c);
      }
    let best: string | null = null;
    let bestC = 1; // stop when no pair occurs at least twice
    // ties → the first pair encountered (same rule as max() in the Python script)
    for (const [k, c] of pairs) if (c > bestC) [best, bestC] = [k, c];
    if (!best) break;
    const [a, b] = best.split("\u0000") as [string, string];
    merges.push([a, b]);
    vocab = vocab.map((v) => ({ ...v, symbols: applyMerge(v.symbols, a, b) }));
  }
  const table = new Map(vocab.map((v) => [v.word, v.symbols]));
  return { merges, tokens: ws.map((w) => table.get(w)!) };
}

export function bpeEncode(word: string, merges: readonly [string, string][]): string[] {
  let symbols = ["▁", ...azLower(word)];
  for (const [a, b] of merges) symbols = applyMerge(symbols, a, b);
  return symbols;
}

export function softmaxT(logits: readonly number[], temperature: number): number[] {
  const z = logits.map((l) => l / Math.max(1e-6, temperature));
  const m = Math.max(...z);
  const e = z.map((v) => Math.exp(v - m));
  const s = e.reduce((a, b) => a + b, 0);
  return e.map((v) => v / s);
}

export const entropyBits = (p: readonly number[]) => -p.reduce((s, v) => s + (v > 0 ? v * Math.log2(v) : 0), 0);

/* ------------------------- beam search on a toy LM ------------------------- */

/** next-token distribution given the prefix (tokens joined by a space); "" is the start. */
export type ToyLM = Record<string, Record<string, number>>;

export interface Beam {
  tokens: string[];
  logp: number;
  done: boolean;
}

export const END = "</s>";

/** One beam-search step: expand every unfinished beam and keep the `width` best. */
export function beamStep(lm: ToyLM, beams: readonly Beam[], width: number): { kept: Beam[]; candidates: Beam[] } {
  const candidates: Beam[] = [];
  for (const b of beams) {
    if (b.done) {
      candidates.push(b);
      continue;
    }
    const next = lm[b.tokens.join(" ")] ?? { [END]: 1 };
    for (const [tok, p] of Object.entries(next)) candidates.push({ tokens: [...b.tokens, tok], logp: b.logp + Math.log(p), done: tok === END });
  }
  candidates.sort((a, b) => b.logp - a.logp);
  return { kept: candidates.slice(0, width), candidates };
}

export function beamSearch(lm: ToyLM, width: number, maxSteps = 6): { steps: Beam[][]; best: Beam } {
  let beams: Beam[] = [{ tokens: [], logp: 0, done: false }];
  const steps: Beam[][] = [];
  for (let s = 0; s < maxSteps && beams.some((b) => !b.done); s++) {
    beams = beamStep(lm, beams, width).kept;
    steps.push(beams);
  }
  return { steps, best: beams.reduce((a, b) => (b.logp > a.logp ? b : a)) };
}
