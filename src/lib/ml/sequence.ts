/** Small sequence-model helpers for the Chapter 13 demos (scalar RNN, scalar LSTM, linear autoregression). */
import { solveLinearSystem } from "./linalg";
import { sigmoid } from "./neural";

/** Scalar RNN h_t = tanh(w·h_{t−1} + u·x_t + b), plus ∂h_t/∂h_0 via the chain rule. */
export function rnnUnroll(w: number, u: number, b: number, xs: readonly number[], h0 = 0) {
  const hs: number[] = [];
  const grads: number[] = []; // ∂h_t / ∂h_0
  let h = h0;
  let g = 1;
  for (const x of xs) {
    h = Math.tanh(w * h + u * x + b);
    g *= w * (1 - h * h);
    hs.push(h);
    grads.push(g);
  }
  return { hs, grads };
}

export interface LstmParams {
  /** Each gate: [input weight, recurrent weight, bias]. */
  forget: [number, number, number];
  input: [number, number, number];
  candidate: [number, number, number];
  output: [number, number, number];
}

export interface LstmStep {
  f: number;
  i: number;
  g: number;
  o: number;
  c: number;
  h: number;
}

/** Scalar LSTM cell run over a sequence. */
export function lstmRun(p: LstmParams, xs: readonly number[]): LstmStep[] {
  let c = 0;
  let h = 0;
  const lin = ([wx, wh, b]: [number, number, number], x: number) => wx * x + wh * h + b;
  return xs.map((x) => {
    const f = sigmoid(lin(p.forget, x));
    const i = sigmoid(lin(p.input, x));
    const g = Math.tanh(lin(p.candidate, x));
    const o = sigmoid(lin(p.output, x));
    c = f * c + i * g;
    h = o * Math.tanh(c);
    return { f, i, g, o, c, h };
  });
}

/**
 * Linear autoregression y_t = b + Σ_k a_k·y_{t−k} fitted by least squares (with a tiny ridge term).
 * Returns coefficients [b, a_1, …, a_p].
 */
export function fitAR(series: readonly number[], p: number, from: number, to: number, ridge = 1e-6): number[] | null {
  const d = p + 1;
  const A = Array.from({ length: d }, () => new Array<number>(d).fill(0));
  const rhs = new Array<number>(d).fill(0);
  for (let t = Math.max(p, from); t < to; t++) {
    const row = [1, ...Array.from({ length: p }, (_, k) => series[t - 1 - k]!)];
    for (let i = 0; i < d; i++) {
      rhs[i]! += row[i]! * series[t]!;
      for (let j = 0; j < d; j++) A[i]![j]! += row[i]! * row[j]!;
    }
  }
  for (let i = 1; i < d; i++) A[i]![i]! += ridge;
  return solveLinearSystem(A, rhs);
}

export function predictAR(coef: readonly number[], series: readonly number[], t: number): number {
  let y = coef[0]!;
  for (let k = 1; k < coef.length; k++) y += coef[k]! * series[t - k]!;
  return y;
}

export const meanAbsError = (pred: readonly number[], truth: readonly number[]) =>
  pred.reduce((s, p, i) => s + Math.abs(p - truth[i]!), 0) / pred.length;
