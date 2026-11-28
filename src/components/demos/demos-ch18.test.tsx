import { readFileSync } from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearCsvCache } from "@/lib/data/use-dataset";
import { epsilonHat, GAN_INITIAL, ganStep, nearModes, reverseDiffusion, ringMixture } from "@/lib/ml/generative";
import AeBottleneckDemo from "./ae-bottleneck-demo";
import Diffusion2dDemo from "./diffusion-2d-demo";
import Gan1dDemo from "./gan-1d-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;
const csv = readFileSync(path.join(process.cwd(), "public/data/digits-8x8.csv"), "utf8");

describe("generative lib", () => {
  it("1-D GAN finds the mean of a unimodal target", () => {
    let s = GAN_INITIAL;
    for (let i = 0; i < 1500; i++) s = ganStep(s, "unimodal", 0.05, 0.05);
    expect(Math.abs(s.mu - 2)).toBeLessThan(0.3);
  });

  it("exact-score reverse diffusion lands on the mixture modes", () => {
    const m = ringMixture();
    const frames = reverseDiffusion(m, 60, 300, 2);
    expect(nearModes(m, frames[0]!)).toBeLessThan(0.2);
    expect(nearModes(m, frames.at(-1)!)).toBeGreaterThan(0.9);
  });

  it("ε̂ for a single centred component equals √(1−ᾱ)·x / variance", () => {
    const m = { means: [[0, 0] as [number, number]], sigma0: 1 };
    const e = epsilonHat(m, 0.5, [1, -2]);
    expect(e[0]).toBeCloseTo(Math.sqrt(0.5), 10); // variance = 0.5·1 + 0.5 = 1
    expect(e[1]).toBeCloseTo(-2 * Math.sqrt(0.5), 10);
  });
});

describe("chapter 18 demos (smoke)", () => {
  beforeEach(() => {
    clearCsvCache();
    vi.stubGlobal("fetch", vi.fn(async () => new Response(csv, { status: 200 })));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("ae bottleneck: a wider code reconstructs better", async () => {
    render(<AeBottleneckDemo />);
    await screen.findByText("Bərpa xətası (MSE)", { selector: "p" }, { timeout: 10000 });
    const at8 = Number(statValue("Bərpa xətası (MSE)"));
    fireEvent.change(screen.getByLabelText("Gizli təsvirin ölçüsü"), { target: { value: "32" } });
    expect(Number(statValue("Bərpa xətası (MSE)"))).toBeLessThan(at8);
  }, 30000);

  it("gan 1d: +200 steps advances training", () => {
    render(<Gan1dDemo />);
    fireEvent.click(screen.getByRole("button", { name: /\+200 addım/ }));
    expect(statValue("Addım")).toBe("200");
  });

  it("diffusion 2d: reverse process ends on the modes", () => {
    render(<Diffusion2dDemo />);
    fireEvent.click(screen.getByRole("radio", { name: "Geri: küy → məlumat" }));
    fireEvent.change(screen.getByLabelText("Zaman addımı t"), { target: { value: "0" } });
    expect(parseFloat(statValue("Rejimlərə yaxın"))).toBeGreaterThan(90);
  }, 30000);
});
