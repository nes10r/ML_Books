import { createRng, randomNormal, type Rng } from "./random";

/* ---------------------------- activations ---------------------------- */

export type Activation = "sigmoid" | "tanh" | "relu" | "leaky-relu" | "elu" | "selu" | "gelu" | "swish" | "linear";

const SELU_ALPHA = 1.6732632423543772;
const SELU_SCALE = 1.0507009873554805;

export const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

/** GELU, tanh approximation (as used by most transformer implementations). */
const geluTanh = (z: number) => 0.5 * z * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (z + 0.044715 * z ** 3)));

export function activate(a: Activation, z: number): number {
  switch (a) {
    case "sigmoid":
      return sigmoid(z);
    case "tanh":
      return Math.tanh(z);
    case "relu":
      return z > 0 ? z : 0;
    case "leaky-relu":
      return z > 0 ? z : 0.01 * z;
    case "elu":
      return z > 0 ? z : Math.exp(z) - 1;
    case "selu":
      return SELU_SCALE * (z > 0 ? z : SELU_ALPHA * (Math.exp(z) - 1));
    case "gelu":
      return geluTanh(z);
    case "swish":
      return z * sigmoid(z);
    case "linear":
      return z;
  }
}

/** Derivative of the activation with respect to its input z. */
export function activateDerivative(a: Activation, z: number): number {
  switch (a) {
    case "sigmoid": {
      const s = sigmoid(z);
      return s * (1 - s);
    }
    case "tanh":
      return 1 - Math.tanh(z) ** 2;
    case "relu":
      return z > 0 ? 1 : 0;
    case "leaky-relu":
      return z > 0 ? 1 : 0.01;
    case "elu":
      return z > 0 ? 1 : Math.exp(z);
    case "selu":
      return SELU_SCALE * (z > 0 ? 1 : SELU_ALPHA * Math.exp(z));
    case "gelu": {
      const h = 1e-5;
      return (geluTanh(z + h) - geluTanh(z - h)) / (2 * h);
    }
    case "swish": {
      const s = sigmoid(z);
      return s + z * s * (1 - s);
    }
    case "linear":
      return 1;
  }
}

/* ----------------------------- perceptron ---------------------------- */

export interface Perceptron {
  w: [number, number];
  b: number;
}

export const perceptronPredict = (p: Perceptron, x: readonly number[]) => (p.w[0] * x[0]! + p.w[1] * x[1]! + p.b >= 0 ? 1 : 0);

/** One application of the perceptron learning rule on a single sample: w ← w + η(y − ŷ)x. */
export function perceptronUpdate(p: Perceptron, x: readonly number[], y: number, eta = 1): { model: Perceptron; updated: boolean } {
  const err = y - perceptronPredict(p, x);
  if (err === 0) return { model: p, updated: false };
  return { model: { w: [p.w[0] + eta * err * x[0]!, p.w[1] + eta * err * x[1]!], b: p.b + eta * err }, updated: true };
}

/* --------------------------------- MLP -------------------------------- */

export interface Layer {
  /** W[j][i]: weight from input i to neuron j. */
  W: number[][];
  b: number[];
  activation: Activation;
}

export interface MLP {
  layers: Layer[];
}

export type InitScheme = "glorot" | "he" | "lecun" | "normal-1" | "small";

/** Builds an MLP with the given layer sizes (input first). The last layer uses `outputActivation`. */
export function createMLP(
  sizes: readonly number[],
  hiddenActivation: Activation,
  outputActivation: Activation = "sigmoid",
  seed = 1,
  init: InitScheme = hiddenActivation === "relu" || hiddenActivation === "leaky-relu" ? "he" : "glorot",
): MLP {
  const rng = createRng(seed);
  const layers: Layer[] = [];
  for (let l = 1; l < sizes.length; l++) {
    const fanIn = sizes[l - 1]!;
    const fanOut = sizes[l]!;
    const std = initStd(init, fanIn, fanOut);
    layers.push({
      W: Array.from({ length: fanOut }, () => Array.from({ length: fanIn }, () => randomNormal(rng, 0, std))),
      b: Array.from({ length: fanOut }, () => 0),
      activation: l === sizes.length - 1 ? outputActivation : hiddenActivation,
    });
  }
  return { layers };
}

export function initStd(init: InitScheme, fanIn: number, fanOut: number): number {
  switch (init) {
    case "glorot":
      return Math.sqrt(2 / (fanIn + fanOut));
    case "he":
      return Math.sqrt(2 / fanIn);
    case "lecun":
      return Math.sqrt(1 / fanIn);
    case "normal-1":
      return 1;
    case "small":
      return 0.01;
  }
}

export interface ForwardCache {
  /** Pre-activations z per layer. */
  zs: number[][];
  /** Activations per layer; activations[0] is the input. */
  activations: number[][];
  /** Inverted-dropout masks per hidden layer (0 or 1/(1−p)); absent without dropout. */
  masks?: number[][];
}

export interface ForwardOptions {
  /** Dropout rate applied after every hidden layer (inverted dropout). */
  dropout?: number;
  rng?: Rng;
}

export function forward(net: MLP, x: readonly number[], opts: ForwardOptions = {}): ForwardCache {
  const activations: number[][] = [Array.from(x)];
  const zs: number[][] = [];
  const p = opts.dropout ?? 0;
  const masks: number[][] | undefined = p > 0 && opts.rng ? [] : undefined;
  net.layers.forEach((layer, l) => {
    const prev = activations.at(-1)!;
    const z = layer.W.map((row, j) => row.reduce((s, w, i) => s + w * prev[i]!, layer.b[j]!));
    zs.push(z);
    let a = z.map((v) => activate(layer.activation, v));
    if (masks && l < net.layers.length - 1) {
      const mask = a.map(() => (opts.rng!() < p ? 0 : 1 / (1 - p)));
      masks.push(mask);
      a = a.map((v, i) => v * mask[i]!);
    }
    activations.push(a);
  });
  return masks ? { zs, activations, masks } : { zs, activations };
}

export const predictOutput = (net: MLP, x: readonly number[]) => forward(net, x).activations.at(-1)!;

export interface Gradients {
  dW: number[][][];
  db: number[][];
  /** dLoss/dz per layer (the “error signal” δ that backpropagation passes backwards). */
  deltas: number[][];
}

/**
 * Backpropagation for one sample.
 * Loss: binary cross-entropy for a sigmoid output (δ = a − y), otherwise squared error ½(a − y)².
 */
export function backward(net: MLP, cache: ForwardCache, target: readonly number[]): Gradients {
  const L = net.layers.length;
  const deltas: number[][] = new Array(L);
  const out = cache.activations[L]!;
  const last = net.layers[L - 1]!;
  deltas[L - 1] =
    last.activation === "sigmoid"
      ? out.map((a, j) => a - target[j]!)
      : out.map((a, j) => (a - target[j]!) * activateDerivative(last.activation, cache.zs[L - 1]![j]!));
  for (let l = L - 2; l >= 0; l--) {
    const next = net.layers[l + 1]!;
    const layer = net.layers[l]!;
    deltas[l] = cache.zs[l]!.map((z, i) => {
      let s = 0;
      for (let j = 0; j < next.W.length; j++) s += next.W[j]![i]! * deltas[l + 1]![j]!;
      return s * activateDerivative(layer.activation, z) * (cache.masks ? cache.masks[l]![i]! : 1);
    });
  }
  const dW = net.layers.map((layer, l) => layer.W.map((row, j) => row.map((_, i) => deltas[l]![j]! * cache.activations[l]![i]!)));
  const db = deltas.map((d) => [...d]);
  return { dW, db, deltas };
}

/** Binary cross-entropy (sigmoid output) or ½·squared error. */
export function sampleLoss(net: MLP, out: readonly number[], target: readonly number[]): number {
  const last = net.layers.at(-1)!;
  if (last.activation === "sigmoid")
    return out.reduce((s, a, j) => {
      const p = Math.min(1 - 1e-12, Math.max(1e-12, a));
      return s - (target[j]! * Math.log(p) + (1 - target[j]!) * Math.log(1 - p));
    }, 0);
  return out.reduce((s, a, j) => s + 0.5 * (a - target[j]!) ** 2, 0);
}

export function meanLoss(net: MLP, X: readonly (readonly number[])[], Y: readonly (readonly number[])[]): number {
  let s = 0;
  X.forEach((x, i) => (s += sampleLoss(net, predictOutput(net, x), Y[i]!)));
  return s / X.length;
}

/** Averaged gradients over a batch. */
export function batchGradients(net: MLP, X: readonly (readonly number[])[], Y: readonly (readonly number[])[], opts: ForwardOptions = {}): Gradients {
  let acc: Gradients | null = null;
  X.forEach((x, n) => {
    const g = backward(net, forward(net, x, opts), Y[n]!);
    if (!acc) acc = g;
    else {
      const a: Gradients = acc;
      g.dW.forEach((layer, l) => layer.forEach((row, j) => row.forEach((v, i) => (a.dW[l]![j]![i]! += v))));
      g.db.forEach((layer, l) => layer.forEach((v, j) => (a.db[l]![j]! += v)));
    }
  });
  const res = acc as unknown as Gradients;
  const m = X.length;
  res.dW.forEach((layer) => layer.forEach((row) => row.forEach((_, i) => (row[i]! /= m))));
  res.db.forEach((layer) => layer.forEach((_, j) => (layer[j]! /= m)));
  return res;
}

export function cloneMLP(net: MLP): MLP {
  return { layers: net.layers.map((l) => ({ W: l.W.map((r) => [...r]), b: [...l.b], activation: l.activation })) };
}

/** Plain gradient step (returns a new network). */
export function sgdApply(net: MLP, g: Gradients, lr: number): MLP {
  return {
    layers: net.layers.map((layer, l) => ({
      activation: layer.activation,
      W: layer.W.map((row, j) => row.map((w, i) => w - lr * g.dW[l]![j]![i]!)),
      b: layer.b.map((b, j) => b - lr * g.db[l]![j]!),
    })),
  };
}

export interface AdamState {
  t: number;
  mW: number[][][];
  vW: number[][][];
  mb: number[][];
  vb: number[][];
}

export function createAdamState(net: MLP): AdamState {
  const zW = () => net.layers.map((l) => l.W.map((r) => r.map(() => 0)));
  const zb = () => net.layers.map((l) => l.b.map(() => 0));
  return { t: 0, mW: zW(), vW: zW(), mb: zb(), vb: zb() };
}

/** In-place Adam update of `net` and `state`. */
export function adamApply(net: MLP, g: Gradients, state: AdamState, lr: number, beta1 = 0.9, beta2 = 0.999, eps = 1e-8): void {
  state.t += 1;
  const c1 = 1 - beta1 ** state.t;
  const c2 = 1 - beta2 ** state.t;
  net.layers.forEach((layer, l) => {
    layer.W.forEach((row, j) =>
      row.forEach((_, i) => {
        const gr = g.dW[l]![j]![i]!;
        const m = (state.mW[l]![j]![i]! = beta1 * state.mW[l]![j]![i]! + (1 - beta1) * gr);
        const v = (state.vW[l]![j]![i]! = beta2 * state.vW[l]![j]![i]! + (1 - beta2) * gr * gr);
        row[i]! -= (lr * (m / c1)) / (Math.sqrt(v / c2) + eps);
      }),
    );
    layer.b.forEach((_, j) => {
      const gr = g.db[l]![j]!;
      const m = (state.mb[l]![j]! = beta1 * state.mb[l]![j]! + (1 - beta1) * gr);
      const v = (state.vb[l]![j]! = beta2 * state.vb[l]![j]! + (1 - beta2) * gr * gr);
      layer.b[j]! -= (lr * (m / c1)) / (Math.sqrt(v / c2) + eps);
    });
  });
}

export const parameterCount = (net: MLP) => net.layers.reduce((s, l) => s + l.W.length * (l.W[0]?.length ?? 0) + l.b.length, 0);

/** Mini-batch iterator over a shuffled permutation (deterministic given rng). */
export function miniBatches(n: number, batchSize: number, rng: Rng): number[][] {
  const idx = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [idx[i], idx[j]] = [idx[j]!, idx[i]!];
  }
  const out: number[][] = [];
  for (let s = 0; s < n; s += batchSize) out.push(idx.slice(s, s + batchSize));
  return out;
}

/* ---------------------------- toy datasets ---------------------------- */

export type ToyDataset = "moons" | "circles" | "xor" | "spiral";

/** 2-D toy classification sets, roughly inside [-1.6, 1.6]². */
export function generateToy(kind: ToyDataset, n = 240, noise = 0.15, seed = 3): { X: number[][]; y: number[] } {
  const rng = createRng(seed);
  const X: number[][] = [];
  const y: number[] = [];
  for (let i = 0; i < n; i++) {
    const label = i % 2;
    let p: [number, number];
    if (kind === "moons") {
      const t = Math.PI * rng();
      p = label === 0 ? [Math.cos(t) - 0.5, Math.sin(t) - 0.25] : [0.5 - Math.cos(t), 0.25 - Math.sin(t)];
      p = [p[0] * 1.1, p[1] * 1.1];
    } else if (kind === "circles") {
      const t = 2 * Math.PI * rng();
      const r = label === 0 ? 0.5 : 1.25;
      p = [r * Math.cos(t), r * Math.sin(t)];
    } else if (kind === "xor") {
      const sx = rng() < 0.5 ? -1 : 1;
      const sy = label === 0 ? sx : -sx;
      p = [sx * (0.25 + rng() * 1.1), sy * (0.25 + rng() * 1.1)];
    } else {
      const t = rng() * 2.5 * Math.PI; // 1.25 turns
      const r = 0.15 + (t / (2.5 * Math.PI)) * 1.3;
      const a = t + label * Math.PI;
      p = [r * Math.cos(a), r * Math.sin(a)];
    }
    X.push([p[0] + randomNormal(rng, 0, noise), p[1] + randomNormal(rng, 0, noise)]);
    y.push(label);
  }
  return { X, y };
}
