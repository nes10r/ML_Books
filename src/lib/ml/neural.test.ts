import { describe, expect, it } from "vitest";
import {
  activate,
  activateDerivative,
  adamApply,
  backward,
  batchGradients,
  createAdamState,
  createMLP,
  forward,
  generateToy,
  meanLoss,
  miniBatches,
  parameterCount,
  perceptronPredict,
  perceptronUpdate,
  predictOutput,
  type Activation,
  type Perceptron,
} from "./neural";
import { createRng } from "./random";

describe("activations", () => {
  const acts: Activation[] = ["sigmoid", "tanh", "relu", "leaky-relu", "elu", "gelu", "swish", "linear"];
  it("analytic derivatives match finite differences", () => {
    for (const a of acts)
      for (const z of [-2.3, -0.4, 0.7, 1.9]) {
        const num = (activate(a, z + 1e-6) - activate(a, z - 1e-6)) / 2e-6;
        expect(activateDerivative(a, z)).toBeCloseTo(num, 4);
      }
  });
});

describe("perceptron", () => {
  it("converges on separable data and never on XOR", () => {
    const sep = { X: [[-2, -1], [-1.5, -2], [2, 1], [1, 2.5]], y: [0, 0, 1, 1] };
    const xor = { X: [[0, 0], [0, 1], [1, 0], [1, 1]], y: [0, 1, 1, 0] };
    const train = (d: typeof sep) => {
      let p: Perceptron = { w: [0, 0], b: 0 };
      for (let epoch = 0; epoch < 50; epoch++) {
        let updates = 0;
        d.X.forEach((x, i) => {
          const r = perceptronUpdate(p, x, d.y[i]!);
          p = r.model;
          if (r.updated) updates++;
        });
        if (!updates) return { p, converged: true };
      }
      return { p, converged: false };
    };
    const a = train(sep);
    expect(a.converged).toBe(true);
    sep.X.forEach((x, i) => expect(perceptronPredict(a.p, x)).toBe(sep.y[i]));
    expect(train(xor).converged).toBe(false);
  });
});

describe("MLP backpropagation", () => {
  it("gradients match numerical differentiation (sigmoid + BCE, tanh hidden)", () => {
    const net = createMLP([2, 3, 2, 1], "tanh", "sigmoid", 7);
    const x = [0.3, -1.2];
    const t = [1];
    const g = backward(net, forward(net, x), t);
    const loss = () => {
      const p = predictOutput(net, x)[0]!;
      return -(t[0]! * Math.log(p) + (1 - t[0]!) * Math.log(1 - p));
    };
    net.layers.forEach((layer, l) =>
      layer.W.forEach((row, j) =>
        row.forEach((w, i) => {
          row[i] = w + 1e-6;
          const lp = loss();
          row[i] = w - 1e-6;
          const lm = loss();
          row[i] = w;
          expect(g.dW[l]![j]![i]!).toBeCloseTo((lp - lm) / 2e-6, 6);
        }),
      ),
    );
  });

  it("gradients match for a linear output with squared error", () => {
    const net = createMLP([1, 4, 1], "relu", "linear", 3);
    const x = [0.8];
    const t = [2];
    const g = backward(net, forward(net, x), t);
    const b0 = net.layers[0]!.b[1]!;
    const loss = () => 0.5 * (predictOutput(net, x)[0]! - t[0]!) ** 2;
    net.layers[0]!.b[1] = b0 + 1e-6;
    const lp = loss();
    net.layers[0]!.b[1] = b0 - 1e-6;
    const lm = loss();
    net.layers[0]!.b[1] = b0;
    expect(g.db[0]![1]!).toBeCloseTo((lp - lm) / 2e-6, 6);
  });

  it("Adam training solves XOR-like toy data (impossible for a linear model)", () => {
    const { X, y } = generateToy("xor", 200, 0.1, 5);
    const Y = y.map((v) => [v]);
    const net = createMLP([2, 8, 1], "tanh", "sigmoid", 2);
    const state = createAdamState(net);
    const rng = createRng(1);
    const before = meanLoss(net, X, Y);
    for (let epoch = 0; epoch < 60; epoch++)
      for (const batch of miniBatches(X.length, 20, rng))
        adamApply(net, batchGradients(net, batch.map((i) => X[i]!), batch.map((i) => Y[i]!)), state, 0.03);
    const acc = X.filter((x, i) => (predictOutput(net, x)[0]! >= 0.5 ? 1 : 0) === y[i]).length / X.length;
    expect(meanLoss(net, X, Y)).toBeLessThan(before * 0.3);
    expect(acc).toBeGreaterThan(0.95);
  });

  it("counts parameters like scikit-learn (2-8-1 → 33)", () => {
    expect(parameterCount(createMLP([2, 8, 1], "relu"))).toBe(33);
    expect(parameterCount(createMLP([8, 50, 50, 50, 1], "relu"))).toBe(5601);
  });
});
