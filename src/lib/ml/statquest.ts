/**
 * Numerical helpers for the "Vizual ML Bələdçisi" track: residuals and fit
 * statistics, cross-validation, probability distributions, classic tests
 * (t, F) and step-by-step gradient descent. Everything is small, exact and
 * deterministic so the lessons can quote numbers that the demos reproduce.
 */
import { solveLinearSystem } from "./linalg";
import { createRng, shuffle, type Rng } from "./random";
import type { Point } from "./regression";

export type Predictor = (x: number) => number;

/* ------------------------------------------------------------------ */
/* Residuals and fit statistics                                        */
/* ------------------------------------------------------------------ */

export const meanOf = (xs: readonly number[]) => xs.reduce((s, v) => s + v, 0) / xs.length;

/** Observed − predicted, one per point. */
export function residualsOf(points: readonly Point[], f: Predictor): number[] {
  return points.map((p) => p.y - f(p.x));
}

/** Sum of squared residuals. */
export function ssr(points: readonly Point[], f: Predictor): number {
  return residualsOf(points, f).reduce((s, r) => s + r * r, 0);
}

export const mse = (points: readonly Point[], f: Predictor) => ssr(points, f) / points.length;

/** SSR around the mean of y — the "no model" baseline used by R². */
export function ssMean(points: readonly Point[]): number {
  const m = meanOf(points.map((p) => p.y));
  return ssr(points, () => m);
}

/** R² = 1 − SSR(fit) / SSR(mean). Can be negative on new data when the fit is worse than the mean. */
export function rSquared(points: readonly Point[], f: Predictor): number {
  const base = ssMean(points);
  return base === 0 ? 0 : 1 - ssr(points, f) / base;
}

export const line =
  (intercept: number, slope: number): Predictor =>
  (x) =>
    intercept + slope * x;

/* ------------------------------------------------------------------ */
/* Least squares with several features                                 */
/* ------------------------------------------------------------------ */

/** OLS with an intercept: returns [b0, b1, …, bp]. Rows of X hold the p features. */
export function fitOLS(X: readonly (readonly number[])[], y: readonly number[]): number[] {
  const p = (X[0]?.length ?? 0) + 1;
  const XtX = Array.from({ length: p }, () => new Array<number>(p).fill(0));
  const Xty = new Array<number>(p).fill(0);
  X.forEach((row, n) => {
    const r = [1, ...row];
    for (let i = 0; i < p; i++) {
      Xty[i]! += r[i]! * y[n]!;
      for (let j = 0; j < p; j++) XtX[i]![j]! += r[i]! * r[j]!;
    }
  });
  return solveLinearSystem(XtX, Xty) ?? new Array<number>(p).fill(0);
}

export const predictOLS = (coef: readonly number[], row: readonly number[]) =>
  row.reduce((s, v, i) => s + v * coef[i + 1]!, coef[0]!);

/* ------------------------------------------------------------------ */
/* Cross-validation                                                    */
/* ------------------------------------------------------------------ */

/** Fold index (0..k−1) for each of n points, balanced and shuffled with `seed` (seed 0 = no shuffle). */
export function foldAssignment(n: number, k: number, seed = 0): number[] {
  const order = seed === 0 ? Array.from({ length: n }, (_, i) => i) : shuffle(Array.from({ length: n }, (_, i) => i), createRng(seed));
  const folds = new Array<number>(n);
  order.forEach((idx, pos) => (folds[idx] = pos % k));
  return folds;
}

export interface CvResult {
  /** Mean squared error on each held-out fold. */
  foldErrors: number[];
  mean: number;
}

/** k-fold CV of a fitting procedure; `k = points.length` gives leave-one-out. */
export function crossValidate(
  points: readonly Point[],
  k: number,
  fit: (train: Point[]) => Predictor,
  seed = 0,
): CvResult {
  const folds = foldAssignment(points.length, k, seed);
  const foldErrors = Array.from({ length: k }, (_, f) => {
    const train = points.filter((_, i) => folds[i] !== f);
    const test = points.filter((_, i) => folds[i] === f);
    return mse(test, fit(train));
  });
  return { foldErrors, mean: meanOf(foldErrors) };
}

/** Splits points into train/test with a given test share using a seeded shuffle. */
export function randomSplit(points: readonly Point[], testShare: number, seed: number): { train: Point[]; test: Point[] } {
  const idx = shuffle(points.map((_, i) => i), createRng(seed));
  const nTest = Math.max(1, Math.round(points.length * testShare));
  const testSet = new Set(idx.slice(0, nTest));
  return { train: points.filter((_, i) => !testSet.has(i)), test: points.filter((_, i) => testSet.has(i)) };
}

/* ------------------------------------------------------------------ */
/* Probability distributions                                           */
/* ------------------------------------------------------------------ */

/** Abramowitz–Stegun 7.1.26 (|error| < 1.5e-7). */
export function erf(x: number): number {
  const s = Math.sign(x);
  const a = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * a);
  const y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-a * a);
  return s * y;
}

export const normalPdf = (x: number, mu: number, sigma: number) =>
  Math.exp(-0.5 * ((x - mu) / sigma) ** 2) / (sigma * Math.sqrt(2 * Math.PI));
export const normalCdf = (x: number, mu: number, sigma: number) => 0.5 * (1 + erf((x - mu) / (sigma * Math.SQRT2)));

export const exponentialPdf = (x: number, rate: number) => (x < 0 ? 0 : rate * Math.exp(-rate * x));
export const exponentialCdf = (x: number, rate: number) => (x < 0 ? 0 : 1 - Math.exp(-rate * x));

export const uniformPdf = (x: number, a: number, b: number) => (x < a || x > b ? 0 : 1 / (b - a));
export const uniformCdf = (x: number, a: number, b: number) => (x <= a ? 0 : x >= b ? 1 : (x - a) / (b - a));

/** Lanczos approximation of ln Γ(z), z > 0. */
export function logGamma(z: number): number {
  const g = 7;
  const c = [
    0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905,
    -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - logGamma(1 - z);
  const zz = z - 1;
  let x = c[0]!;
  for (let i = 1; i < g + 2; i++) x += c[i]! / (zz + i);
  const t = zz + g + 0.5;
  return 0.5 * Math.log(2 * Math.PI) + (zz + 0.5) * Math.log(t) - t + Math.log(x);
}

const logChoose = (n: number, k: number) => logGamma(n + 1) - logGamma(k + 1) - logGamma(n - k + 1);

export function binomialPmf(k: number, n: number, p: number): number {
  if (k < 0 || k > n) return 0;
  if (p === 0) return k === 0 ? 1 : 0;
  if (p === 1) return k === n ? 1 : 0;
  return Math.exp(logChoose(n, k) + k * Math.log(p) + (n - k) * Math.log(1 - p));
}

export function poissonPmf(k: number, lambda: number): number {
  if (k < 0) return 0;
  return Math.exp(k * Math.log(lambda) - lambda - logGamma(k + 1));
}

/** Regularized incomplete beta I_x(a, b) via Lentz's continued fraction. */
export function betaInc(x: number, a: number, b: number): number {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const front = Math.exp(logGamma(a + b) - logGamma(a) - logGamma(b) + a * Math.log(x) + b * Math.log(1 - x));
  if (x > (a + 1) / (a + b + 2)) return 1 - betaInc(1 - x, b, a);
  const tiny = 1e-300;
  let f = 1;
  let c = 1;
  let d = 0;
  for (let i = 0; i <= 300; i++) {
    const m = Math.floor(i / 2);
    let num: number;
    if (i === 0) num = 1;
    else if (i % 2 === 0) num = (m * (b - m) * x) / ((a + 2 * m - 1) * (a + 2 * m));
    else num = -((a + m) * (a + b + m) * x) / ((a + 2 * m) * (a + 2 * m + 1));
    d = 1 + num * d;
    if (Math.abs(d) < tiny) d = tiny;
    d = 1 / d;
    c = 1 + num / c;
    if (Math.abs(c) < tiny) c = tiny;
    const cd = c * d;
    f *= cd;
    if (Math.abs(1 - cd) < 1e-12) break;
  }
  return (front * (f - 1)) / a;
}

/** Two-sided p-value of a t statistic with `df` degrees of freedom. */
export const tTwoSidedP = (t: number, df: number) => betaInc(df / (df + t * t), df / 2, 0.5);

/** Upper-tail p-value of an F statistic. */
export const fUpperP = (F: number, d1: number, d2: number) => (F <= 0 ? 1 : betaInc(d2 / (d2 + d1 * F), d2 / 2, d1 / 2));

/** Student's two-sample t-test with pooled variance (equal variances assumed). */
export function tTest(a: readonly number[], b: readonly number[]): { t: number; df: number; p: number; diff: number } {
  const ma = meanOf(a);
  const mb = meanOf(b);
  const va = a.reduce((s, v) => s + (v - ma) ** 2, 0);
  const vb = b.reduce((s, v) => s + (v - mb) ** 2, 0);
  const df = a.length + b.length - 2;
  const pooled = (va + vb) / df;
  const se = Math.sqrt(pooled * (1 / a.length + 1 / b.length));
  const t = se === 0 ? 0 : (mb - ma) / se;
  return { t, df, p: tTwoSidedP(t, df), diff: mb - ma };
}

/** F test of a least-squares line against the mean: F = [(SS(mean) − SS(fit)) / 1] / [SS(fit) / (n − 2)]. */
export function regressionFTest(points: readonly Point[], f: Predictor, nParams = 2): { F: number; p: number; r2: number } {
  const n = points.length;
  const ssm = ssMean(points);
  const ssf = ssr(points, f);
  const d1 = nParams - 1;
  const d2 = n - nParams;
  const F = d2 <= 0 || ssf === 0 ? Infinity : ((ssm - ssf) / d1) / (ssf / d2);
  return { F, p: Number.isFinite(F) ? fUpperP(F, d1, d2) : 0, r2: ssm === 0 ? 0 : 1 - ssf / ssm };
}

/* ------------------------------------------------------------------ */
/* Gradient descent on the SSR of a line                               */
/* ------------------------------------------------------------------ */

export interface LineParams {
  intercept: number;
  slope: number;
}

/** ∂SSR/∂intercept and ∂SSR/∂slope for y ≈ intercept + slope·x (chain rule: −2·Σ residual [· x]). */
export function ssrGradient(points: readonly Point[], p: LineParams): { dIntercept: number; dSlope: number } {
  let dI = 0;
  let dS = 0;
  for (const pt of points) {
    const r = pt.y - (p.intercept + p.slope * pt.x);
    dI += -2 * r;
    dS += -2 * r * pt.x;
  }
  return { dIntercept: dI, dSlope: dS };
}

export interface GdStep extends LineParams {
  ssr: number;
  dIntercept: number;
  dSlope: number;
  stepIntercept: number;
  stepSlope: number;
}

/**
 * Batch gradient descent. With `fitSlope = false` only the intercept moves
 * (the slope stays at its starting value). Stops when every step size is
 * below `minStep` or after `maxSteps`. The returned list starts with the
 * initial guess; each entry stores the gradient and step computed there.
 */
export function gradientDescent(
  points: readonly Point[],
  start: LineParams,
  learningRate: number,
  opts: { fitSlope?: boolean; maxSteps?: number; minStep?: number } = {},
): GdStep[] {
  const { fitSlope = true, maxSteps = 1000, minStep = 0.001 } = opts;
  const out: GdStep[] = [];
  let p = { ...start };
  for (let i = 0; i <= maxSteps; i++) {
    const g = ssrGradient(points, p);
    const stepIntercept = g.dIntercept * learningRate;
    const stepSlope = fitSlope ? g.dSlope * learningRate : 0;
    const s = ssr(points, line(p.intercept, p.slope));
    out.push({ ...p, ssr: s, dIntercept: g.dIntercept, dSlope: fitSlope ? g.dSlope : 0, stepIntercept, stepSlope });
    if (!Number.isFinite(s) || s > 1e12) break;
    if (Math.abs(stepIntercept) < minStep && Math.abs(stepSlope) < minStep) break;
    if (i === maxSteps) break;
    p = { intercept: p.intercept - stepIntercept, slope: p.slope - stepSlope };
  }
  return out;
}

/**
 * Mini-batch / stochastic gradient descent: each update uses `batchSize`
 * randomly chosen points (1 = stochastic). Returns the parameters after
 * every update (starting with `start`).
 */
export function miniBatchGD(
  points: readonly Point[],
  start: LineParams,
  learningRate: number,
  batchSize: number,
  updates: number,
  seed: number,
): LineParams[] {
  const rng: Rng = createRng(seed);
  const path: LineParams[] = [{ ...start }];
  let p = { ...start };
  let order: number[] = [];
  for (let u = 0; u < updates; u++) {
    const batch: Point[] = [];
    for (let b = 0; b < batchSize; b++) {
      if (order.length === 0) order = shuffle(points.map((_, i) => i), rng);
      batch.push(points[order.pop()!]!);
    }
    const g = ssrGradient(batch, p);
    // Scale to the full-data gradient so learning rates are comparable across batch sizes.
    const scale = points.length / batch.length;
    p = { intercept: p.intercept - learningRate * scale * g.dIntercept, slope: p.slope - learningRate * scale * g.dSlope };
    path.push({ ...p });
  }
  return path;
}
