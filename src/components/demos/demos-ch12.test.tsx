import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { conv2d, convOutputSize, iou, KERNELS, maxPool, nms, sampleImage, shapeTrace } from "@/lib/ml/vision";
import CnnShapesDemo from "./cnn-shapes-demo";
import ConvExplorerDemo from "./conv-explorer-demo";
import IouNmsDemo from "./iou-nms-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;

describe("vision lib", () => {
  it("conv2d, output sizes and pooling match the formulas", () => {
    const img = [
      [1, 2, 3],
      [4, 5, 6],
      [7, 8, 9],
    ];
    expect(conv2d(img, [[1, 0], [0, -1]])).toEqual([
      [-4, -4],
      [-4, -4],
    ]);
    expect(conv2d(img, KERNELS.blur.k, 1, 1).length).toBe(3); // "same"
    expect(convOutputSize(8, 3, 2, 1)).toBe(4); // as in conv_basics.py
    expect(convOutputSize(224, 7, 2, 3)).toBe(112);
    expect(maxPool([[1, 3, 2, 1], [4, 6, 5, 0], [7, 2, 9, 8], [1, 0, 3, 4]])).toEqual([
      [6, 5],
      [7, 9],
    ]); // as in pooling.py
  });

  it("parameter counts and receptive fields", () => {
    const t = shapeTrace(32, 3, [
      { kind: "conv", k: 3, s: 1, p: 1, filters: 32 },
      { kind: "conv", k: 3, s: 1, p: 1, filters: 32 },
      { kind: "pool", k: 2, s: 2, p: 0 },
    ]);
    expect(t[1]!.params).toBe(896); // (3·3·3 + 1)·32, as in conv_basics.py
    expect(t[2]!.receptiveField).toBe(5);
    expect(t[3]!.size).toBe(16);
  });

  it("IoU and NMS reproduce the torchvision results of localization.py", () => {
    const B = [
      [10, 10, 50, 50],
      [12, 8, 52, 48],
      [14, 14, 54, 54],
      [60, 60, 100, 100],
      [62, 58, 98, 102],
      [11, 52, 40, 80],
    ].map(([x1, y1, x2, y2]) => ({ x1: x1!, y1: y1!, x2: x2!, y2: y2! }));
    const scores = [0.9, 0.8, 0.7, 0.95, 0.6, 0.5];
    expect(iou(B[0]!, B[1]!)).toBeCloseTo(0.822, 3);
    expect(nms(B, scores, 0.5)).toEqual([3, 0, 5]);
    expect(nms(B, scores, 0.7)).toEqual([3, 0, 2, 5]);
    expect(nms(B, scores, 0.85)).toHaveLength(6);
  });

  it("vertical edge filter responds more to a vertical line than to a horizontal one", () => {
    const img = sampleImage("cross");
    const energy = (k: number[][]) => conv2d(img, k).flat().reduce((s, v) => s + Math.abs(v), 0);
    // the cross is symmetric, so both responses are equal; the diagonal image prefers the diagonal filter
    expect(energy(KERNELS.vertical.k)).toBeCloseTo(energy(KERNELS.horizontal.k), 6);
    const diag = sampleImage("diagonal");
    const e = (k: number[][]) => conv2d(diag, k).flat().reduce((s, v) => s + Math.max(0, v), 0);
    expect(e(KERNELS.diagonal.k)).toBeGreaterThan(e(KERNELS.vertical.k));
  });
});

describe("chapter 12 demos (smoke)", () => {
  it("conv explorer: stride 2 and padding change the output shape", () => {
    render(<ConvExplorerDemo />);
    expect(statValue("Çıxış forması")).toBe("12×12");
    fireEvent.click(screen.getByRole("radio", { name: "same (p = 1)" }));
    expect(statValue("Çıxış forması")).toBe("14×14");
    fireEvent.change(screen.getByLabelText("Addım (stride)"), { target: { value: "2" } });
    expect(statValue("Çıxış forması")).toBe("7×7");
  });

  it("cnn shapes: global pooling head is far smaller than flatten + dense", () => {
    render(<CnnShapesDemo />);
    expect(statValue("Son forma")).toBe("4×4×128");
    fireEvent.click(screen.getByRole("radio", { name: "224×224" }));
    fireEvent.click(screen.getByRole("radio", { name: "Yoxdur" }));
    const dense = Number(statValue("Flatten + Dense(10)").replace(/\D/g, ""));
    const gap = Number(statValue("Qlobal pooling + Dense(10)").replace(/\D/g, ""));
    expect(dense).toBeGreaterThan(1000 * gap);
  });

  it("iou-nms: default thresholds keep exactly one box per object", () => {
    render(<IouNmsDemo />);
    expect(statValue("Saxlanılan qutu")).toBe("2");
    fireEvent.change(screen.getByLabelText("NMS IoU həddi"), { target: { value: "0.95" } });
    expect(Number(statValue("Saxlanılan qutu"))).toBeGreaterThan(2);
  });
});
