import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import SqBiasVarianceDemo, { biasVariance } from "./sq-bias-variance-demo";
import SqCvTuningDemo, { cvCurve } from "./sq-cv-tuning-demo";
import SqDistributionExplorerDemo, { intervalProbability } from "./sq-distribution-explorer-demo";
import SqGdInterceptDemo, { interceptPath } from "./sq-gd-intercept-demo";
import SqGdTwoParamsDemo, { twoParamPath } from "./sq-gd-two-params-demo";
import SqHistogramBinsDemo, { applesFor } from "./sq-histogram-bins-demo";
import SqKfoldVisualDemo, { kfold } from "./sq-kfold-visual-demo";
import SqLineVsSquiggleDemo, { fitDegree } from "./sq-line-vs-squiggle-demo";
import SqMultipleRegressionDemo, { fitSubset } from "./sq-multiple-regression-demo";
import SqPredictionClassificationDemo, { bestThreshold } from "./sq-prediction-classification-demo";
import SqPvalueSimulatorDemo, { experiment } from "./sq-pvalue-simulator-demo";
import SqRSquaredDemo from "./sq-r-squared-demo";
import SqRegressionSignificanceDemo, { analyse, sample } from "./sq-regression-significance-demo";
import SqResidualSquaresDemo from "./sq-residual-squares-demo";
import SqSgdCompareDemo, { runVariants } from "./sq-sgd-compare-demo";
import SqSplitLuckDemo, { evaluateSplit } from "./sq-split-luck-demo";
import { ssrAtSlope } from "./sq-ssr-landscape-demo";
import SqSsrLandscapeDemo from "./sq-ssr-landscape-demo";
import SqVariableTypesDemo, { COLUMNS } from "./sq-variable-types-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;

describe("StatQuest chapter 1 demos", () => {
  it("threshold classifier gets 9/10 at 2.75 hours", () => {
    expect(bestThreshold()).toEqual({ threshold: 2.75, correct: 9 });
    render(<SqPredictionClassificationDemo />);
    expect(statValue("Proqnoz edilən bal")).toBe("67.3");
    fireEvent.click(screen.getByRole("radio", { name: "Təsnifat" }));
    expect(statValue("Qərar")).toBe("Keçər");
  });

  it("line vs squiggle: training error falls, test error is U-shaped", () => {
    const r = Array.from({ length: 11 }, (_, i) => fitDegree(i + 1));
    for (let i = 1; i < 11; i++) expect(r[i]!.train).toBeLessThanOrEqual(r[i - 1]!.train + 1e-9);
    expect(r[0]!.train).toBeCloseTo(1.821, 2);
    expect(r[0]!.test).toBeCloseTo(1.918, 2);
    expect(r[2]!.test).toBeCloseTo(0.915, 2);
    expect(r[10]!.test).toBeGreaterThan(100);
    render(<SqLineVsSquiggleDemo />);
    expect(statValue("Təlim SSR")).toBe("1.82");
  });

  it("variable-types quiz checks answers", () => {
    render(<SqVariableTypesDemo />);
    const check = screen.getByRole("button", { name: "Yoxla" });
    expect(check).toBeDisabled();
    COLUMNS.forEach((c) => {
      fireEvent.change(screen.getByLabelText(`${c.name}: məlumat növü`), { target: { value: c.kind } });
      fireEvent.change(screen.getByLabelText(`${c.name}: rolu`), { target: { value: c.role } });
    });
    fireEvent.click(check);
    expect(screen.getByText(/Əla! Hamısı düzgündür/)).toBeInTheDocument();
  });

  it("bias falls and variance rises with flexibility", () => {
    const r = biasVariance(4);
    expect(r[0]!.bias2).toBeGreaterThan(r[2]!.bias2);
    expect(r[8]!.variance).toBeGreaterThan(r[0]!.variance * 5);
    render(<SqBiasVarianceDemo />);
    expect(screen.getByText("Yanlılıq²", { selector: "p" })).toBeInTheDocument();
  });
});

describe("StatQuest chapter 2 demos", () => {
  it("random splits sometimes favour the wrong model", () => {
    const hist = Array.from({ length: 40 }, (_, i) => evaluateSplit(i + 1));
    const lineWins = hist.filter((h) => h.line < h.quad).length;
    expect(lineWins).toBeGreaterThan(0);
    expect(lineWins).toBeLessThan(20);
    render(<SqSplitLuckDemo />);
    fireEvent.click(screen.getByRole("button", { name: /\+20 bölgü/ }));
    expect(statValue("Bölgü sayı")).toBe("21");
  });

  it("k-fold covers every point once and prefers the curve", () => {
    for (const k of [2, 3, 4, 6, 8, 24]) {
      const line = kfold(k, "line");
      expect(line.runs.reduce((s, r) => s + r.test.length, 0)).toBe(24);
      // With k = 3 the curve's folds are unlucky and the line wins narrowly — the lesson discusses this.
      if (k === 3) expect(kfold(k, "quad").mean).toBeGreaterThan(line.mean);
      else expect(kfold(k, "quad").mean).toBeLessThan(line.mean);
    }
    render(<SqKfoldVisualDemo />);
    fireEvent.click(screen.getByRole("button", { name: "Növbəti qat" }));
    expect(screen.getByText("Qat 2 / 4")).toBeInTheDocument();
  });

  it("CV picks a low degree while training error keeps falling", () => {
    for (const scheme of ["5", "10", "loo"] as const) {
      const c = cvCurve(scheme);
      const best = c.reduce((b, r) => (r.cv < b.cv ? r : b));
      expect(best.deg).toBeGreaterThanOrEqual(2);
      expect(best.deg).toBeLessThanOrEqual(4);
      expect(c[7]!.train).toBeLessThan(c[0]!.train);
    }
    render(<SqCvTuningDemo />);
    expect(screen.getByText("CV-nin seçdiyi dərəcə", { selector: "p" })).toBeInTheDocument();
  });
});

describe("StatQuest chapter 3 demos", () => {
  it("histogram demo summarises the orchard", () => {
    expect(applesFor("orchard")).toHaveLength(60);
    expect(applesFor("5000")).toHaveLength(5000);
    render(<SqHistogramBinsDemo />);
    expect(statValue("Orta")).toBe("149.8 q");
  });

  it("interval probabilities", () => {
    const p = { n: 10, p: 0.3, lambda: 3.5, mu: 10, sigma: 2.5, rate: 0.4, ua: 4, ub: 14 };
    expect(intervalProbability("binomial", p, 0, 10)).toBeCloseTo(1, 10);
    expect(intervalProbability("binomial", p, 3, 3)).toBeCloseTo(0.266828, 5);
    expect(intervalProbability("normal", p, 7.5, 12.5)).toBeCloseTo(0.6827, 3);
    expect(intervalProbability("normal", p, 10, 10)).toBe(0);
    expect(intervalProbability("uniform", p, 4, 9)).toBeCloseTo(0.5, 10);
    render(<SqDistributionExplorerDemo />);
    fireEvent.click(screen.getByRole("radio", { name: "Normal" }));
    expect(screen.getByText(/əyrinin altındakı sahədir/)).toBeInTheDocument();
  });

  it("residual squares: best-line button reaches the minimum SSR", () => {
    render(<SqResidualSquaresDemo />);
    fireEvent.click(screen.getByRole("button", { name: /Ən yaxşı xətt/ }));
    expect(Number(statValue("SSR (kvadratların cəmi)"))).toBeLessThan(195);
    fireEvent.click(screen.getByRole("button", { name: "Orta xətt" }));
    expect(statValue("SSR (kvadratların cəmi)")).toBe("1887.6");
  });

  it("R² demo renders the decomposition", () => {
    render(<SqRSquaredDemo />);
    expect(screen.getByText(/R² = \(SS\(orta\)/)).toBeInTheDocument();
  });

  it("with no real effect about 5% of p-values fall below 0.05", () => {
    const ps = Array.from({ length: 2000 }, (_, i) => experiment(i, 8, 0).p);
    const share = ps.filter((p) => p < 0.05).length / ps.length;
    expect(share).toBeGreaterThan(0.03);
    expect(share).toBeLessThan(0.07);
    const strong = Array.from({ length: 300 }, (_, i) => experiment(i, 30, 1).p).filter((p) => p < 0.05).length / 300;
    expect(strong).toBeGreaterThan(0.95);
    render(<SqPvalueSimulatorDemo />);
    fireEvent.click(screen.getByRole("button", { name: "+100" }));
    expect(statValue("Təcrübə sayı")).toBe("101");
  });
});

describe("StatQuest chapter 4 demos", () => {
  it("SSR curve is minimised at the least-squares slope", () => {
    expect(ssrAtSlope(9.0667)).toBeLessThan(ssrAtSlope(8.5));
    expect(ssrAtSlope(9.0667)).toBeLessThan(ssrAtSlope(9.5));
    expect(ssrAtSlope(9.0667)).toBeCloseTo(192.13, 1);
    render(<SqSsrLandscapeDemo />);
    expect(statValue("Ən kiçik kvadratlar həlli")).toBe("meyl 9.07, kəsişmə 32.87");
  });

  it("more points make the same effect significant more often", () => {
    const hits = (n: number) => Array.from({ length: 100 }, (_, s) => analyse(sample(n, 0.5, 3, 900 + s)).p < 0.05).filter(Boolean).length;
    expect(hits(40)).toBeGreaterThan(hits(5) + 30);
    render(<SqRegressionSignificanceDemo />);
    expect(screen.getByText("p-dəyər", { selector: "p" })).toBeInTheDocument();
  });

  it("multiple regression matches NumPy", () => {
    expect(fitSubset(["hours"]).r2).toBeCloseTo(0.7979, 4);
    expect(fitSubset(["hours", "sleep"]).r2).toBeCloseTo(0.8791, 4);
    expect(fitSubset(["hours", "sleep", "shoe"]).adj).toBeCloseTo(0.8565, 4);
    expect(fitSubset([]).r2).toBeCloseTo(0, 10);
    render(<SqMultipleRegressionDemo />);
    fireEvent.click(screen.getByLabelText("Yuxu saatı"));
    expect(statValue("R²")).toBe("0.879");
  });
});

describe("StatQuest chapter 5 demos", () => {
  it("intercept path: converges at 0.1, diverges above 1/3", () => {
    const ok = interceptPath(0, 0.1);
    expect(ok[1]!.intercept).toBeCloseTo(0.6, 10);
    expect(ok.at(-1)!.intercept).toBeCloseTo(1, 2);
    const bad = interceptPath(0, 0.4);
    expect(bad.at(-1)!.ssr).toBeGreaterThan(bad[0]!.ssr);
    render(<SqGdInterceptDemo />);
    fireEvent.click(screen.getByRole("button", { name: /Bir addım/ }));
    expect(statValue("Kəsişmə")).toBe("0.6000");
  });

  it("two-parameter path converges for small rates and diverges above ~0.06", () => {
    const ok = twoParamPath({ intercept: -3, slope: 4.5 }, 0.03);
    expect(ok.at(-1)!.intercept).toBeCloseTo(1, 1);
    expect(ok.at(-1)!.slope).toBeCloseTo(2.5, 1);
    const bad = twoParamPath({ intercept: -3, slope: 4.5 }, 0.065);
    expect(bad.at(-1)!.ssr > bad[0]!.ssr || !Number.isFinite(bad.at(-1)!.ssr)).toBe(true);
    render(<SqGdTwoParamsDemo />);
    expect(screen.getByText("Addım sayı", { selector: "p" })).toBeInTheDocument();
  });

  it("all three batch sizes approach the optimum with default settings", () => {
    for (const r of runVariants(800, 0.003, 1)) expect(r.ssr, r.id).toBeLessThan(300);
    render(<SqSgdCompareDemo />);
    expect(screen.getByText("Mümkün ən kiçik SSR", { selector: "p" })).toBeInTheDocument();
  });
});
