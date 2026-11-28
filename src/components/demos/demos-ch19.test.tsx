import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { cartStep, newLearner, pRight, qLearningEpisodes, reinforceUpdate, runBandit, runCartEpisode, valueIteration, type LinearPolicy } from "@/lib/ml/rl";
import BanditExplorationDemo from "./bandit-exploration-demo";
import CartpolePolicyDemo from "./cartpole-policy-demo";
import GridworldQlearningDemo from "./gridworld-qlearning-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;

describe("rl lib", () => {
  it("cart-pole: pushing right accelerates the cart right and tips the pole left", () => {
    const { state } = cartStep([0, 0, 0, 0], 1);
    expect(state[0]).toBe(0); // Euler: position uses the old velocity
    const next = cartStep(state, 1).state;
    expect(next[0]).toBeGreaterThan(0);
    expect(next[2]).toBeLessThan(0);
  });

  it("angle+velocity rule balances, angle-only rule falls", () => {
    for (let s = 0; s < 5; s++) {
      expect(runCartEpisode((st) => (st[2] + 0.5 * st[3] > 0 ? 1 : 0), s).length - 1).toBe(500);
      expect(runCartEpisode((st) => (st[2] > 0 ? 1 : 0), s).length - 1).toBeLessThan(100);
    }
  });

  it("REINFORCE improves a linear policy", () => {
    let p: LinearPolicy = { w: [0, 0, 0, 0], b: 0 };
    const lens: number[] = [];
    for (let i = 0; i < 60; i++) {
      const r = reinforceUpdate(p, 10, 1000 + i, 0.1);
      p = r.policy;
      lens.push(r.meanLength);
    }
    const mean = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
    expect(mean(lens.slice(-10))).toBeGreaterThan(3 * mean(lens.slice(0, 10)));
    expect(pRight(p, [0, 0, 0.05, 0])).toBeGreaterThan(0.5); // learned: lean right → push right
  });

  it("value iteration matches the Python script (V*(S) = 0.531)", () => {
    expect(Math.max(...valueIteration(0.95)[0]!)).toBeCloseTo(0.531, 3);
  });

  it("Q-learning approaches the optimal start value", () => {
    const l = qLearningEpisodes(newLearner(), 10000, 0.1, 0.1, 0.95);
    expect(Math.abs(Math.max(...l.Q[0]!) - 0.531)).toBeLessThan(0.1);
    expect(l.successes).toBeGreaterThan(0);
  });

  it("UCB and ε-greedy beat pure greedy on average", () => {
    const means = [0.2, -0.8, 1.5, 0.4, 1.1, -1.5, -0.1, -1, 0.9, -0.6];
    const avg = (s: "greedy" | "epsilon" | "ucb") => Array.from({ length: 10 }, (_, i) => runBandit(means, s, 1000, 0.1, 2, i).optFrac.at(-1)!).reduce((a, b) => a + b) / 10;
    expect(avg("epsilon")).toBeGreaterThan(avg("greedy"));
    expect(avg("ucb")).toBeGreaterThan(avg("greedy"));
  });
});

describe("chapter 19 demos (smoke)", () => {
  it("gridworld: training episodes are counted", () => {
    render(<GridworldQlearningDemo />);
    fireEvent.click(screen.getByRole("button", { name: "+100" }));
    expect(statValue("Epizodlar")).toBe("100");
    fireEvent.click(screen.getByRole("button", { name: "+1000" }));
    expect(statValue("Epizodlar")).toBe("1100");
  });

  it("bandit: renders all three strategies", () => {
    render(<BanditExplorationDemo />);
    expect(screen.getByText("UCB: orta mükafat", { selector: "p" })).toBeInTheDocument();
    expect(screen.getByText("Acgöz: orta mükafat", { selector: "p" })).toBeInTheDocument();
  });

  it("cartpole: hand-written angle+velocity policy reaches 500 steps", () => {
    render(<CartpolePolicyDemo />);
    fireEvent.click(screen.getByRole("radio", { name: "Bucaq + sürət" }));
    expect(statValue("Epizodun uzunluğu")).toBe("500 (maks)");
    fireEvent.click(screen.getByRole("radio", { name: "Təsadüfi" }));
    expect(Number(statValue("Epizodun uzunluğu"))).toBeLessThan(100);
  });
});
