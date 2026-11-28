/** 2-D optimizer trajectories and learning-rate schedules (Chapter 11 demos). */

export type Vec2 = [number, number];

export interface Surface {
  f: (p: Vec2) => number;
  grad: (p: Vec2) => Vec2;
  start: Vec2;
  minimum: Vec2;
  xDomain: [number, number];
  yDomain: [number, number];
}

export const SURFACES = {
  valley: {
    f: ([x, y]) => 0.05 * x * x + 2 * y * y,
    grad: ([x, y]) => [0.1 * x, 4 * y],
    start: [-8, 1],
    minimum: [0, 0],
    xDomain: [-9, 3],
    yDomain: [-2, 2],
  },
  rosenbrock: {
    f: ([x, y]) => (1 - x) ** 2 + 10 * (y - x * x) ** 2,
    grad: ([x, y]) => [-2 * (1 - x) - 40 * x * (y - x * x), 20 * (y - x * x)],
    start: [-1.5, 2],
    minimum: [1, 1],
    xDomain: [-2, 2],
    yDomain: [-1, 3],
  },
} satisfies Record<string, Surface>;
export type SurfaceId = keyof typeof SURFACES;

export type OptimizerId = "sgd" | "momentum" | "nesterov" | "adagrad" | "rmsprop" | "adam";

/** Relative learning-rate scale per optimizer, so one global slider gives sensible values for all. */
export const LR_SCALE: Record<OptimizerId, number> = { sgd: 1, momentum: 1, nesterov: 1, adagrad: 5, rmsprop: 0.5, adam: 2.5 };

/** Runs `steps` updates from the surface's start point; non-finite values stop the run (divergence). */
export function trajectory(surface: Surface, opt: OptimizerId, lr: number, steps: number, beta = 0.9): Vec2[] {
  const path: Vec2[] = [[...surface.start] as Vec2];
  let p: Vec2 = [...surface.start] as Vec2;
  let v: Vec2 = [0, 0]; // momentum / first moment
  let s: Vec2 = [0, 0]; // squared-gradient accumulator / second moment
  const eta = lr * LR_SCALE[opt];
  for (let t = 1; t <= steps; t++) {
    let g: Vec2;
    switch (opt) {
      case "sgd":
        g = surface.grad(p);
        p = [p[0] - eta * g[0], p[1] - eta * g[1]];
        break;
      case "momentum":
        g = surface.grad(p);
        v = [beta * v[0] - eta * g[0], beta * v[1] - eta * g[1]];
        p = [p[0] + v[0], p[1] + v[1]];
        break;
      case "nesterov": {
        g = surface.grad([p[0] + beta * v[0], p[1] + beta * v[1]]); // gradient at the look-ahead point
        v = [beta * v[0] - eta * g[0], beta * v[1] - eta * g[1]];
        p = [p[0] + v[0], p[1] + v[1]];
        break;
      }
      case "adagrad":
        g = surface.grad(p);
        s = [s[0] + g[0] ** 2, s[1] + g[1] ** 2];
        p = [p[0] - (eta * g[0]) / (Math.sqrt(s[0]) + 1e-8), p[1] - (eta * g[1]) / (Math.sqrt(s[1]) + 1e-8)];
        break;
      case "rmsprop":
        g = surface.grad(p);
        s = [0.9 * s[0] + 0.1 * g[0] ** 2, 0.9 * s[1] + 0.1 * g[1] ** 2];
        p = [p[0] - (eta * g[0]) / (Math.sqrt(s[0]) + 1e-8), p[1] - (eta * g[1]) / (Math.sqrt(s[1]) + 1e-8)];
        break;
      case "adam": {
        g = surface.grad(p);
        v = [0.9 * v[0] + 0.1 * g[0], 0.9 * v[1] + 0.1 * g[1]];
        s = [0.999 * s[0] + 0.001 * g[0] ** 2, 0.999 * s[1] + 0.001 * g[1] ** 2];
        const mh: Vec2 = [v[0] / (1 - 0.9 ** t), v[1] / (1 - 0.9 ** t)];
        const sh: Vec2 = [s[0] / (1 - 0.999 ** t), s[1] / (1 - 0.999 ** t)];
        p = [p[0] - (eta * mh[0]) / (Math.sqrt(sh[0]) + 1e-8), p[1] - (eta * mh[1]) / (Math.sqrt(sh[1]) + 1e-8)];
        break;
      }
    }
    if (!Number.isFinite(p[0]) || !Number.isFinite(p[1]) || Math.abs(p[0]) > 1e6 || Math.abs(p[1]) > 1e6) break;
    path.push(p);
  }
  return path;
}

/* --------------------------- learning-rate schedules --------------------------- */

export type ScheduleId = "constant" | "exponential" | "step" | "cosine" | "warmup-cosine" | "one-cycle" | "restarts";

/** Learning rate at epoch t ∈ [0, T) for a schedule with base (maximum) rate `eta`. */
export function scheduleLr(id: ScheduleId, t: number, T: number, eta: number): number {
  const cos = (u: number) => 0.5 * (1 + Math.cos(Math.PI * Math.min(1, Math.max(0, u))));
  switch (id) {
    case "constant":
      return eta;
    case "exponential":
      return eta * 0.1 ** (t / T); // falls 10× over the run
    case "step":
      return eta * 0.5 ** Math.floor(t / Math.max(1, Math.round(T / 4)));
    case "cosine":
      return eta * cos(t / T);
    case "warmup-cosine": {
      const w = Math.max(1, Math.round(0.1 * T));
      return t < w ? (eta * (t + 1)) / w : eta * cos((t - w) / (T - w));
    }
    case "one-cycle": {
      const up = 0.3 * T;
      const start = eta / 25;
      const end = eta / 1e4;
      return t < up ? start + (eta - start) * (1 - cos(t / up)) : end + (eta - end) * cos((t - up) / (T - up));
    }
    case "restarts": {
      // SGDR: cycles of length T/7, 2T/7, 4T/7 (T₀ with T_mult = 2)
      const t0 = T / 7;
      let start = 0;
      let len = t0;
      while (t >= start + len) {
        start += len;
        len *= 2;
      }
      return eta * cos((t - start) / len);
    }
  }
}
