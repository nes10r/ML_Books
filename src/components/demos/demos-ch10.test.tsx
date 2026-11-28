import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { broadcastShapes, linearBackward, linearForward, mseAndGrads } from "@/lib/ml/tensor-shapes";
import AutogradGraphDemo from "./autograd-graph-demo";
import TensorBroadcastingDemo from "./tensor-broadcasting-demo";
import TrainingLoopDemo from "./training-loop-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;

describe("tensor-shapes lib", () => {
  it("follows the PyTorch broadcasting rules", () => {
    expect(broadcastShapes([2, 3], [3])).toEqual({ ok: true, shape: [2, 3] });
    expect(broadcastShapes([4, 1], [1, 5])).toEqual({ ok: true, shape: [4, 5] });
    expect(broadcastShapes([5], [5, 1])).toEqual({ ok: true, shape: [5, 5] }); // the classic (N,) + (N, 1) trap
    expect(broadcastShapes([2, 3], []).ok).toBe(true);
    expect(broadcastShapes([2, 3], [2]).ok).toBe(false);
  });

  it("autograd helper matches the PyTorch example (w=[.5,-1], x=[2,1] ⇒ dL/db = −5.6)", () => {
    // scalar version of the same graph: z = w·x + b with w·x = 0.5·2 − 1·1 = 0
    const v = linearForward(1, 0, 0.2, 3);
    const g = linearBackward(1, 0, v);
    expect(v.loss).toBeCloseTo(7.84, 10);
    expect(g.dB).toBeCloseTo(-5.6, 10);
  });

  it("MSE gradients match finite differences", () => {
    const xs = [-1, 0.5, 2];
    const ys = [1, 2, 4];
    const p = { w: 0.3, b: -0.2 };
    const g = mseAndGrads(p, xs, ys);
    const num = (mseAndGrads({ w: p.w + 1e-6, b: p.b }, xs, ys).loss - mseAndGrads({ w: p.w - 1e-6, b: p.b }, xs, ys).loss) / 2e-6;
    expect(g.dW).toBeCloseTo(num, 6);
  });
});

describe("chapter 10 demos (smoke)", () => {
  it("broadcasting demo shows result shapes and errors", () => {
    render(<TensorBroadcastingDemo />);
    expect(statValue("Nəticə")).toBe("(2, 3)");
    fireEvent.click(screen.getByRole("radio", { name: "(m,)" }));
    expect(statValue("Nəticə")).toBe("xəta");
    expect(screen.getByRole("alert")).toHaveTextContent("RuntimeError");
    fireEvent.click(screen.getByRole("radio", { name: "(m, 1)" }));
    expect(statValue("Nəticə")).toBe("(2, 3)");
  });

  it("autograd demo: calling backward twice accumulates gradients", () => {
    render(<AutogradGraphDemo />);
    const correct = Number(statValue("Düzgün dL/dw"));
    fireEvent.click(screen.getByRole("button", { name: /loss.backward/ }));
    expect(Number(statValue("w.grad"))).toBeCloseTo(correct, 2);
    fireEvent.click(screen.getByRole("button", { name: /loss.backward/ }));
    expect(Number(statValue("w.grad"))).toBeCloseTo(2 * correct, 2);
    fireEvent.click(screen.getByRole("button", { name: /grad.zero_/ }));
    expect(Number(statValue("w.grad"))).toBe(0);
  });

  it("training loop: lines execute in order and iterations reduce the loss", () => {
    render(<TrainingLoopDemo />);
    const before = Number(statValue("MSE"));
    const next = screen.getByRole("button", { name: /Növbəti sətir/ });
    fireEvent.click(next); // forward
    fireEvent.click(next); // loss
    expect(statValue("w.grad, b.grad")).toBe("None");
    fireEvent.click(next); // backward
    expect(statValue("w.grad, b.grad")).not.toBe("None");
    fireEvent.click(next); // step
    fireEvent.click(next); // zero_grad
    expect(statValue("w.grad, b.grad")).toBe("None");
    expect(statValue("İterasiya")).toBe("1");
    for (let i = 0; i < 20; i++) fireEvent.click(screen.getByRole("button", { name: /Bütün iterasiya/ }));
    expect(Number(statValue("MSE"))).toBeLessThan(before / 5);
  });
});
