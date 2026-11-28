import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { backward, createMLP, forward, predictOutput } from "@/lib/ml/neural";
import { scheduleLr, SURFACES, trajectory } from "@/lib/ml/optim2d";
import { createRng } from "@/lib/ml/random";
import GradientFlowDemo from "./gradient-flow-demo";
import LrSchedulesDemo from "./lr-schedules-demo";
import McDropoutDemo from "./mc-dropout-demo";
import OptimizerRaceDemo from "./optimizer-race-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;

describe("chapter 11 libs", () => {
  it("dropout backward matches finite differences for a fixed mask", () => {
    const net = createMLP([2, 5, 1], "selu", "linear", 9, "lecun");
    const x = [0.4, -0.7];
    const cache = forward(net, x, { dropout: 0.3, rng: createRng(4) });
    const masks = cache.masks!;
    const g = backward(net, cache, [1]);
    // replicate the masked forward pass deterministically
    const lossWith = () => {
      const z1 = net.layers[0]!.W.map((row, j) => row.reduce((s, w, i) => s + w * x[i]!, net.layers[0]!.b[j]!));
      const a1 = z1.map((z, i) => 1.0507009873554805 * (z > 0 ? z : 1.6732632423543772 * (Math.exp(z) - 1)) * masks[0]![i]!);
      const out = net.layers[1]!.W[0]!.reduce((s, w, i) => s + w * a1[i]!, net.layers[1]!.b[0]!);
      return 0.5 * (out - 1) ** 2;
    };
    const w = net.layers[0]!.W[2]![1]!;
    net.layers[0]!.W[2]![1] = w + 1e-6;
    const lp = lossWith();
    net.layers[0]!.W[2]![1] = w - 1e-6;
    const lm = lossWith();
    net.layers[0]!.W[2]![1] = w;
    expect(g.dW[0]![2]![1]!).toBeCloseTo((lp - lm) / 2e-6, 6);
    expect(predictOutput(net, x)).toHaveLength(1);
  });

  it("momentum beats plain SGD on the elongated valley; too large a rate diverges", () => {
    const v = SURFACES.valley;
    const sgd = trajectory(v, "sgd", 0.2, 60);
    const mom = trajectory(v, "momentum", 0.2, 60);
    expect(v.f(mom.at(-1)!)).toBeLessThan(v.f(sgd.at(-1)!));
    expect(trajectory(v, "sgd", 0.6, 60).length).toBeLessThan(61); // λmax = 4 ⇒ unstable above 0.5
    const adam = trajectory(SURFACES.rosenbrock, "adam", 0.05, 200);
    expect(SURFACES.rosenbrock.f(adam.at(-1)!)).toBeLessThan(SURFACES.rosenbrock.f(SURFACES.rosenbrock.start));
  });

  it("schedules start, peak and end where expected", () => {
    expect(scheduleLr("cosine", 0, 50, 0.1)).toBeCloseTo(0.1, 10);
    expect(scheduleLr("cosine", 49, 50, 0.1)).toBeLessThan(0.001);
    expect(scheduleLr("warmup-cosine", 0, 50, 0.1)).toBeCloseTo(0.02, 10);
    const oc = Array.from({ length: 50 }, (_, t) => scheduleLr("one-cycle", t, 50, 0.1));
    expect(Math.max(...oc)).toBeGreaterThan(0.098);
    expect(oc[0]!).toBeCloseTo(0.004, 3);
    expect(scheduleLr("exponential", 49, 50, 0.1)).toBeCloseTo(0.1 * 0.1 ** (49 / 50), 10);
  });
});

describe("chapter 11 demos (smoke)", () => {
  it("gradient flow: sigmoid+N(0,1) vanishes, ReLU+He is healthy, ReLU+N(0,1) explodes", () => {
    render(<GradientFlowDemo />);
    expect(statValue("Vəziyyət")).toBe("Yox olur");
    fireEvent.click(screen.getByRole("radio", { name: "ReLU" }));
    expect(statValue("Vəziyyət")).toBe("Partlayır");
    fireEvent.click(screen.getByRole("radio", { name: "He" }));
    expect(statValue("Vəziyyət")).toBe("Sağlam");
  });

  it("optimizer race renders a table and reacts to the step slider", () => {
    render(<OptimizerRaceDemo />);
    expect(screen.getByRole("table")).toBeInTheDocument();
    fireEvent.change(screen.getByLabelText("Addım"), { target: { value: "200" } });
    expect(screen.getAllByRole("row").length).toBeGreaterThan(2);
  });

  it("lr schedules: cosine ends near zero, constant stays put", () => {
    render(<LrSchedulesDemo />);
    expect(Number(statValue("Son"))).toBeLessThan(0.001);
    fireEvent.click(screen.getByRole("radio", { name: "Sabit" }));
    expect(statValue("Son")).toBe("0.1000");
  });

  it("MC dropout: uncertainty is larger outside the data than inside it", () => {
    render(<McDropoutDemo />);
    expect(Number(statValue("σ: kənarda"))).toBeGreaterThan(Number(statValue("σ: məlumatda")));
  }, 60000);
});
