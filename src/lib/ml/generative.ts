/** Generative-model helpers for the Chapter 18 demos: a 1-D GAN with closed-form gradients and exact-score diffusion on a 2-D Gaussian mixture. */
import { createRng, randomNormal, type Rng } from "./random";
import { sigmoid } from "./neural";

/* ------------------------------- 1-D GAN ------------------------------- */

export type GanTarget = "unimodal" | "bimodal";

export interface GanState {
  mu: number; // generator: x = mu + exp(logSigma) · z
  logSigma: number;
  w: [number, number, number]; // discriminator: D(x) = σ(w0 + w1 x + w2 x²)
  step: number;
}

export const GAN_INITIAL: GanState = { mu: -3, logSigma: Math.log(0.3), w: [0, 0, 0], step: 0 };

export function sampleTarget(target: GanTarget, rng: Rng): number {
  if (target === "unimodal") return randomNormal(rng, 2, 0.5);
  return randomNormal(rng, rng() < 0.5 ? -2 : 2, 0.5);
}

export const discriminator = (w: readonly number[], x: number) => sigmoid(w[0]! + w[1]! * x + w[2]! * x * x);

/** One alternating update: discriminator ascent on log D(real) + log(1 − D(fake)), generator non-saturating ascent on log D(fake). */
export function ganStep(s: GanState, target: GanTarget, lrD: number, lrG: number, batch = 64): GanState {
  const rng = createRng(1000 + s.step);
  const sigma = Math.exp(s.logSigma);
  const zs = Array.from({ length: batch }, () => randomNormal(rng));
  const fake = zs.map((z) => s.mu + sigma * z);
  const real = Array.from({ length: batch }, () => sampleTarget(target, rng));
  const feat = (x: number) => [1, x, x * x];
  const gw = [0, 0, 0];
  for (const x of real) {
    const d = discriminator(s.w, x);
    feat(x).forEach((f, i) => (gw[i]! += (1 - d) * f)); // ∂/∂w log D(x)
  }
  for (const x of fake) {
    const d = discriminator(s.w, x);
    feat(x).forEach((f, i) => (gw[i]! -= d * f)); // ∂/∂w log(1 − D(x))
  }
  const w = s.w.map((v, i) => v + (lrD * gw[i]!) / batch) as [number, number, number];
  // generator: ∂/∂x log D(x) = (1 − D(x)) · (w1 + 2 w2 x)
  let gMu = 0;
  let gLs = 0;
  zs.forEach((z, k) => {
    const x = fake[k]!;
    const dx = (1 - discriminator(w, x)) * (w[1] + 2 * w[2] * x);
    gMu += dx;
    gLs += dx * sigma * z;
  });
  return { mu: s.mu + (lrG * gMu) / batch, logSigma: Math.max(-4, Math.min(2, s.logSigma + (lrG * gLs) / batch)), w, step: s.step + 1 };
}

export function normalPdf(x: number, m: number, s: number) {
  return Math.exp(-0.5 * ((x - m) / s) ** 2) / (s * Math.sqrt(2 * Math.PI));
}

export function targetPdf(target: GanTarget, x: number) {
  return target === "unimodal" ? normalPdf(x, 2, 0.5) : 0.5 * normalPdf(x, -2, 0.5) + 0.5 * normalPdf(x, 2, 0.5);
}

/* --------------------- exact-score diffusion (2-D) --------------------- */

export interface Mixture2D {
  means: [number, number][];
  sigma0: number; // isotropic std of every component
}

export function ringMixture(k = 6, radius = 2, sigma0 = 0.12): Mixture2D {
  return { means: Array.from({ length: k }, (_, i) => [radius * Math.cos((2 * Math.PI * i) / k), radius * Math.sin((2 * Math.PI * i) / k)] as [number, number]), sigma0 };
}

export function linearSchedule(T: number, b0 = 1e-4, b1 = 0.08) {
  const betas = Array.from({ length: T }, (_, t) => b0 + ((b1 - b0) * t) / (T - 1));
  const abar: number[] = [];
  betas.reduce((p, b, i) => (abar[i] = p * (1 - b)), 1);
  return { betas, abar };
}

/** Optimal noise prediction ε̂(x, t) = −√(1 − ᾱ) ∇log p_t(x) for the noised mixture p_t (each component N(√ᾱ μ, ᾱσ0² + 1 − ᾱ)). */
export function epsilonHat(m: Mixture2D, abar: number, x: [number, number]): [number, number] {
  const v = abar * m.sigma0 ** 2 + (1 - abar);
  const sa = Math.sqrt(abar);
  const logw = m.means.map(([a, b]) => -((x[0] - sa * a) ** 2 + (x[1] - sa * b) ** 2) / (2 * v));
  const mx = Math.max(...logw);
  const w = logw.map((l) => Math.exp(l - mx));
  const sw = w.reduce((p, q) => p + q, 0);
  let gx = 0;
  let gy = 0;
  m.means.forEach(([a, b], k) => {
    gx += (w[k]! / sw) * (-(x[0] - sa * a) / v);
    gy += (w[k]! / sw) * (-(x[1] - sa * b) / v);
  });
  const c = -Math.sqrt(1 - abar);
  return [c * gx, c * gy];
}

export function sampleMixture(m: Mixture2D, n: number, rng: Rng): [number, number][] {
  return Array.from({ length: n }, () => {
    const [a, b] = m.means[Math.floor(rng() * m.means.length)]!;
    return [a + randomNormal(rng, 0, m.sigma0), b + randomNormal(rng, 0, m.sigma0)];
  });
}

/** DDPM reverse trajectories from pure noise; returns the particle positions at every timestep (index 0 = x_T). */
export function reverseDiffusion(m: Mixture2D, T: number, n: number, seed = 1): [number, number][][] {
  const { betas, abar } = linearSchedule(T);
  const rng = createRng(seed);
  let xs: [number, number][] = Array.from({ length: n }, () => [randomNormal(rng), randomNormal(rng)]);
  const frames = [xs];
  for (let t = T - 1; t >= 0; t--) {
    const b = betas[t]!;
    const a = 1 - b;
    xs = xs.map((x) => {
      const e = epsilonHat(m, abar[t]!, x);
      const mean: [number, number] = [(x[0] - (b / Math.sqrt(1 - abar[t]!)) * e[0]) / Math.sqrt(a), (x[1] - (b / Math.sqrt(1 - abar[t]!)) * e[1]) / Math.sqrt(a)];
      return t > 0 ? [mean[0] + Math.sqrt(b) * randomNormal(rng), mean[1] + Math.sqrt(b) * randomNormal(rng)] : mean;
    });
    frames.push(xs);
  }
  return frames;
}

export const nearModes = (m: Mixture2D, pts: readonly [number, number][], thr = 0.4) =>
  pts.filter(([x, y]) => m.means.some(([a, b]) => Math.hypot(x - a, y - b) < thr)).length / pts.length;
