/** Reinforcement-learning helpers for the Chapter 19 demos: CartPole, a gridworld MDP and multi-armed bandits. */
import { createRng, randomNormal, type Rng } from "./random";
import { sigmoid } from "./neural";

/* -------------------------------- CartPole -------------------------------- */

export type CartState = [number, number, number, number]; // x, ẋ, θ, θ̇

const G = 9.8;
const MC = 1.0;
const MP = 0.1;
const L = 0.5;
const F = 10;
const TAU = 0.02;
export const THETA_LIMIT = (12 * 2 * Math.PI) / 360;
export const X_LIMIT = 2.4;
export const MAX_STEPS = 500;

export function cartReset(rng: Rng): CartState {
  return [0, 0, 0, 0].map(() => (rng() - 0.5) * 0.1) as CartState;
}

/** Classic cart–pole dynamics (Euler integration), same constants as Gymnasium's CartPole-v1. */
export function cartStep(s: CartState, action: 0 | 1): { state: CartState; done: boolean } {
  const [x, xd, th, thd] = s;
  const force = action === 1 ? F : -F;
  const total = MC + MP;
  const pml = MP * L;
  const cos = Math.cos(th);
  const sin = Math.sin(th);
  const temp = (force + pml * thd * thd * sin) / total;
  const thAcc = (G * sin - cos * temp) / (L * (4 / 3 - (MP * cos * cos) / total));
  const xAcc = temp - (pml * thAcc * cos) / total;
  const next: CartState = [x + TAU * xd, xd + TAU * xAcc, th + TAU * thd, thd + TAU * thAcc];
  return { state: next, done: Math.abs(next[0]) > X_LIMIT || Math.abs(next[2]) > THETA_LIMIT };
}

/** Logistic (linear) policy: P(push right | s) = σ(w·s + b). */
export interface LinearPolicy {
  w: [number, number, number, number];
  b: number;
}

export const pRight = (p: LinearPolicy, s: CartState) => sigmoid(p.w[0] * s[0] + p.w[1] * s[1] + p.w[2] * s[2] + p.w[3] * s[3] + p.b);

export function runCartEpisode(choose: (s: CartState) => 0 | 1, seed: number): CartState[] {
  const rng = createRng(seed);
  let s = cartReset(rng);
  const traj = [s];
  for (let t = 0; t < MAX_STEPS; t++) {
    const r = cartStep(s, choose(s));
    s = r.state;
    traj.push(s);
    if (r.done) break;
  }
  return traj;
}

/** One REINFORCE update over `episodes` episodes for the linear policy (normalised discounted returns). */
export function reinforceUpdate(p: LinearPolicy, episodes: number, seed: number, lr = 0.05, gamma = 0.99): { policy: LinearPolicy; meanLength: number } {
  const rng = createRng(seed);
  const gw = [0, 0, 0, 0];
  let gb = 0;
  const steps: { s: CartState; a: 0 | 1; G: number }[] = [];
  let totalLen = 0;
  for (let e = 0; e < episodes; e++) {
    let s = cartReset(rng);
    const ep: { s: CartState; a: 0 | 1 }[] = [];
    for (let t = 0; t < MAX_STEPS; t++) {
      const a: 0 | 1 = rng() < pRight(p, s) ? 1 : 0;
      ep.push({ s, a });
      const r = cartStep(s, a);
      s = r.state;
      if (r.done) break;
    }
    totalLen += ep.length;
    let g = 0;
    for (let t = ep.length - 1; t >= 0; t--) {
      g = 1 + gamma * g;
      steps.push({ ...ep[t]!, G: g });
    }
  }
  const mean = steps.reduce((a, x) => a + x.G, 0) / steps.length;
  const sd = Math.sqrt(steps.reduce((a, x) => a + (x.G - mean) ** 2, 0) / steps.length) || 1;
  for (const { s, a, G: g } of steps) {
    const adv = (g - mean) / sd;
    const coef = a - pRight(p, s); // ∂ log π(a|s) / ∂ logit
    s.forEach((v, i) => (gw[i]! += adv * coef * v));
    gb += adv * coef;
  }
  const n = episodes;
  return { policy: { w: p.w.map((v, i) => v + (lr * gw[i]!) / n) as LinearPolicy["w"], b: p.b + (lr * gb) / n }, meanLength: totalLen / episodes };
}

/* -------------------------------- Gridworld -------------------------------- */

export const GRID = ["SFFF", "FHFH", "FFFH", "HFFG"];
export const N_STATES = 16;
const MOVES: [number, number][] = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];
export const ARROWS = ["←", "↓", "→", "↑"];
const flat = GRID.join("");
export const isTerminal = (s: number) => flat[s] === "H" || flat[s] === "G";

function move(s: number, a: number) {
  const r = Math.min(3, Math.max(0, Math.floor(s / 4) + MOVES[a]![0]));
  const c = Math.min(3, Math.max(0, (s % 4) + MOVES[a]![1]));
  return r * 4 + c;
}

/** Slippery transitions: 80% intended direction, 10% each perpendicular. */
export function gridTransitions(s: number, a: number, slip = 0.2): [number, number, number][] {
  return [
    [1 - slip, a],
    [slip / 2, (a + 1) % 4],
    [slip / 2, (a + 3) % 4],
  ].map(([p, act]) => {
    const s2 = move(s, act!);
    return [p!, s2, flat[s2] === "G" ? 1 : 0];
  });
}

export function valueIteration(gamma: number, slip = 0.2, iters = 200): number[][] {
  let Q = Array.from({ length: N_STATES }, () => [0, 0, 0, 0]);
  for (let k = 0; k < iters; k++)
    Q = Q.map((_, s) =>
      isTerminal(s) ? [0, 0, 0, 0] : [0, 1, 2, 3].map((a) => gridTransitions(s, a, slip).reduce((acc, [p, s2, r]) => acc + p * (r + (isTerminal(s2) ? 0 : gamma * Math.max(...Q[s2]!))), 0)),
    );
  return Q;
}

/** Greedy action with random tie-breaking (otherwise an all-zero Q table always picks action 0). */
export function argmaxRandomTie(q: readonly number[], rng: Rng): number {
  const m = Math.max(...q);
  const best = q.flatMap((v, i) => (v === m ? [i] : []));
  return best.length === 1 ? best[0]! : best[Math.floor(rng() * best.length)]!;
}

export interface QLearner {
  Q: number[][];
  episodes: number;
  successes: number;
}

export const newLearner = (): QLearner => ({ Q: Array.from({ length: N_STATES }, () => [0, 0, 0, 0]), episodes: 0, successes: 0 });

/** Runs `n` Q-learning episodes with ε-greedy exploration (returns a new learner). */
export function qLearningEpisodes(l: QLearner, n: number, epsilon: number, alpha: number, gamma: number, slip = 0.2): QLearner {
  const Q = l.Q.map((r) => [...r]);
  let successes = l.successes;
  for (let e = 0; e < n; e++) {
    const rng = createRng(77 + l.episodes + e);
    let s = 0;
    for (let t = 0; t < 100; t++) {
      const a = rng() < epsilon ? Math.floor(rng() * 4) : argmaxRandomTie(Q[s]!, rng);
      const u = rng();
      let acc = 0;
      let next: [number, number, number] = [0, s, 0];
      for (const tr of gridTransitions(s, a, slip)) {
        acc += tr[0];
        next = tr;
        if (u <= acc) break;
      }
      const [, s2, r] = next;
      const target = r + (isTerminal(s2) ? 0 : gamma * Math.max(...Q[s2]!));
      Q[s]![a]! += alpha * (target - Q[s]![a]!);
      s = s2;
      if (isTerminal(s)) {
        successes += r;
        break;
      }
    }
  }
  return { Q, episodes: l.episodes + n, successes };
}

/* --------------------------------- Bandits --------------------------------- */

export type BanditStrategy = "greedy" | "epsilon" | "ucb";

/** k-armed Gaussian bandit; returns cumulative average reward and fraction of optimal-arm pulls over time. */
export function runBandit(trueMeans: readonly number[], strategy: BanditStrategy, steps: number, epsilon: number, c: number, seed: number) {
  const rng = createRng(seed);
  const k = trueMeans.length;
  const counts = new Array<number>(k).fill(0);
  const est = new Array<number>(k).fill(0);
  const best = trueMeans.indexOf(Math.max(...trueMeans));
  let total = 0;
  let optimal = 0;
  const avgReward: number[] = [];
  const optFrac: number[] = [];
  for (let t = 1; t <= steps; t++) {
    let a: number;
    if (strategy === "ucb") {
      const untried = counts.indexOf(0);
      a = untried >= 0 ? untried : est.map((q, i) => q + c * Math.sqrt(Math.log(t) / counts[i]!)).reduce((bi, v, i, arr) => (v > arr[bi]! ? i : bi), 0);
    } else if (strategy === "epsilon" && rng() < epsilon) a = Math.floor(rng() * k);
    else a = est.reduce((bi, v, i) => (v > est[bi]! ? i : bi), 0);
    const r = randomNormal(rng, trueMeans[a]!, 1);
    counts[a]! += 1;
    est[a]! += (r - est[a]!) / counts[a]!;
    total += r;
    if (a === best) optimal++;
    avgReward.push(total / t);
    optFrac.push(optimal / t);
  }
  return { avgReward, optFrac, counts, est };
}
