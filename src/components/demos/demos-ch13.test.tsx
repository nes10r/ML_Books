import { readFileSync } from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { parseCsv } from "@/lib/data/csv";
import { toMetro } from "@/lib/data/metro";
import { clearCsvCache } from "@/lib/data/use-dataset";
import { lstmRun, meanAbsError, rnnUnroll } from "@/lib/ml/sequence";
import ForecastingBaselinesDemo from "./forecasting-baselines-demo";
import LstmCellDemo from "./lstm-cell-demo";
import RnnUnrollDemo from "./rnn-unroll-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;
const csv = readFileSync(path.join(process.cwd(), "public/data/baku-metro-ridership.csv"), "utf8");

describe("sequence lib", () => {
  it("RNN gradient through time is the product of w·tanh′", () => {
    const { hs, grads } = rnnUnroll(0.5, 1, 0, [1, 0, 0]);
    expect(hs[0]).toBeCloseTo(Math.tanh(1), 12);
    expect(grads[1]).toBeCloseTo(0.5 * (1 - Math.tanh(1) ** 2) * 0.5 * (1 - hs[1]! ** 2), 12);
  });

  it("LSTM with a forget gate near 1 keeps its cell state", () => {
    const steps = lstmRun({ forget: [0, 0, 6], input: [8, 0, -3], candidate: [3, 0, 0], output: [0, 0, 2] }, [0, 1, 0, 0, 0, 0, 0, 0, 0, 0]);
    expect(steps.at(-1)!.c / Math.max(...steps.map((s) => s.c))).toBeGreaterThan(0.97);
  });

  it("baseline MAEs on the metro CSV match the Python script (baselines_arma.py)", () => {
    const days = toMetro(parseCsv(csv).rows);
    expect(days).toHaveLength(1461);
    const y = days.map((d) => d.riders);
    const t0 = days.findIndex((d) => d.date === "2024-01-01");
    const idx = Array.from({ length: y.length - t0 }, (_, i) => t0 + i);
    const truth = idx.map((t) => y[t]!);
    expect(meanAbsError(idx.map((t) => y[t - 1]!), truth)).toBeCloseTo(64.42, 1);
    expect(meanAbsError(idx.map((t) => y[t - 7]!), truth)).toBeCloseTo(31.71, 1);
  });
});

describe("chapter 13 demos (smoke)", () => {
  beforeEach(() => {
    clearCsvCache();
    vi.stubGlobal("fetch", vi.fn(async () => new Response(csv, { status: 200 })));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("rnn unroll: |w| < 1 makes the gradient vanish", () => {
    render(<RnnUnrollDemo />);
    fireEvent.change(screen.getByLabelText("Rekurrent çəki w"), { target: { value: "0.5" } });
    expect(Number(statValue("|∂h₂₉/∂h₀|"))).toBeLessThan(1e-6);
  });

  it("forecasting baselines: seasonal naive beats naive; AR is best", async () => {
    render(<ForecastingBaselinesDemo />);
    await screen.findByText("Seçilmiş üsulun MAE-si", { selector: "p" }, { timeout: 10000 });
    expect(statValue("Seçilmiş üsulun MAE-si")).toBe("31.71");
    expect(statValue("Ən yaxşı")).toBe("Xətti AR (28 gecikmə)");
  }, 20000);

  it("lstm cell: lowering the forget bias erases the memory", () => {
    render(<LstmCellDemo />);
    expect(parseFloat(statValue("Yadda qalan pay"))).toBeGreaterThan(50);
    fireEvent.change(screen.getByLabelText("Unutma qapısının sürüşməsi b_f"), { target: { value: "0" } });
    expect(parseFloat(statValue("Yadda qalan pay"))).toBeLessThan(5);
  });
});
