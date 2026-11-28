/** Broadcasting rules (NumPy / PyTorch) and simple autograd helpers used by the Chapter 10 demos. */

export type BroadcastResult = { ok: true; shape: number[] } | { ok: false; reason: string; dimA: number; dimB: number };

/**
 * Shapes are aligned from the right. Two dimensions are compatible when they are equal or one of them is 1.
 * Missing leading dimensions are treated as 1.
 */
export function broadcastShapes(a: readonly number[], b: readonly number[]): BroadcastResult {
  const n = Math.max(a.length, b.length);
  const out: number[] = [];
  for (let i = 1; i <= n; i++) {
    const da = a[a.length - i] ?? 1;
    const db = b[b.length - i] ?? 1;
    if (da !== db && da !== 1 && db !== 1)
      return { ok: false, reason: `ölçülər uyğun gəlmir: ${da} və ${db}`, dimA: da, dimB: db };
    out.unshift(Math.max(da, db));
  }
  return { ok: true, shape: out };
}

/* ------------------- tiny scalar autograd: L = (w·x + b − y)² ------------------- */

export interface LinearNodeValues {
  mul: number;
  z: number;
  err: number;
  loss: number;
}

export interface LinearGrads {
  dLoss: number;
  dErr: number;
  dZ: number;
  dMul: number;
  dW: number;
  dX: number;
  dB: number;
}

export function linearForward(w: number, x: number, b: number, y: number): LinearNodeValues {
  const mul = w * x;
  const z = mul + b;
  const err = z - y;
  return { mul, z, err, loss: err * err };
}

/** Reverse-mode pass through the graph mul → add → sub → square. */
export function linearBackward(w: number, x: number, v: LinearNodeValues): LinearGrads {
  const dLoss = 1;
  const dErr = 2 * v.err * dLoss; // d(err²)/d err
  const dZ = dErr; // d(z − y)/dz = 1
  const dMul = dZ; // d(mul + b)/d mul = 1
  return { dLoss, dErr, dZ, dMul, dW: dMul * x, dX: dMul * w, dB: dZ };
}

/* ------------------------ training loop on 1-D data ------------------------ */

export interface LinParams {
  w: number;
  b: number;
}

export function mseAndGrads(p: LinParams, xs: readonly number[], ys: readonly number[]): { loss: number; dW: number; dB: number } {
  let loss = 0;
  let dW = 0;
  let dB = 0;
  const m = xs.length;
  xs.forEach((x, i) => {
    const e = p.w * x + p.b - ys[i]!;
    loss += e * e;
    dW += 2 * e * x;
    dB += 2 * e;
  });
  return { loss: loss / m, dW: dW / m, dB: dB / m };
}
