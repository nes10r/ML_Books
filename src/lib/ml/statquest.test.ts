import { describe, expect, it } from "vitest";
import { fitLinearRegression, fitPolynomialRidge, predictLinear, predictPolynomial } from "./regression";
import {
  binomialPmf,
  crossValidate,
  fitOLS,
  foldAssignment,
  fUpperP,
  gradientDescent,
  line,
  miniBatchGD,
  normalCdf,
  poissonPmf,
  regressionFTest,
  rSquared,
  ssMean,
  ssr,
  tTest,
  tTwoSidedP,
} from "./statquest";
import { APPLES, FERT, GD3, STUDY, YIELD_A, YIELD_B } from "./statquest-data";

// Reference values computed with SciPy 1.16 (scratch scripts mirrored in the chapter code folders).
describe("statquest lib", () => {
  it("least squares on the study data matches SciPy", () => {
    const m = fitLinearRegression(STUDY);
    expect(m.intercept).toBeCloseTo(32.8667, 3);
    expect(m.slope).toBeCloseTo(9.0667, 3);
    const f = (x: number) => predictLinear(m, x);
    expect(ssr(STUDY, f)).toBeCloseTo(192.133, 2);
    expect(ssMean(STUDY)).toBeCloseTo(1887.6, 6);
    expect(rSquared(STUDY, f)).toBeCloseTo(0.8982, 4);
    const F = regressionFTest(STUDY, f);
    expect(F.p).toBeCloseTo(3.0628e-5, 8);
  });

  it("three points: R² is high but the p-value is large", () => {
    const f = line(1, 2.5);
    const r = regressionFTest(GD3, f);
    expect(r.r2).toBeCloseTo(0.8929, 4);
    expect(r.p).toBeCloseTo(0.2123, 4);
  });

  it("distributions and tail probabilities match SciPy", () => {
    expect(binomialPmf(3, 10, 0.3)).toBeCloseTo(0.266828, 6);
    expect(poissonPmf(2, 3.5)).toBeCloseTo(0.184959, 6);
    expect(normalCdf(170, 150, 18) - normalCdf(130, 150, 18)).toBeCloseTo(0.733479, 6);
    expect(tTwoSidedP(2, 5)).toBeCloseTo(0.101939, 6);
    expect(fUpperP(4, 1, 8)).toBeCloseTo(0.080516, 6);
  });

  it("t-test on fertilizer A vs B", () => {
    const r = tTest(YIELD_A, YIELD_B);
    expect(r.t).toBeCloseTo(2.6433, 4);
    expect(r.df).toBe(14);
    expect(r.p).toBeCloseTo(0.019279, 5);
  });

  it("apple weights summary", () => {
    const m = APPLES.reduce((s, v) => s + v, 0) / APPLES.length;
    expect(m).toBeCloseTo(149.7667, 4);
  });

  it("gradient descent on the intercept follows the hand calculation", () => {
    const steps = gradientDescent(GD3, { intercept: 0, slope: 2.5 }, 0.1, { fitSlope: false });
    expect(steps[0]!.dIntercept).toBeCloseTo(-6, 10);
    expect(steps[1]!.intercept).toBeCloseTo(0.6, 10);
    expect(steps[2]!.intercept).toBeCloseTo(0.84, 10);
    expect(steps[3]!.intercept).toBeCloseTo(0.936, 10);
    expect(steps.at(-1)!.intercept).toBeCloseTo(1, 2);
  });

  it("gradient descent on both parameters reaches least squares; too large a step diverges", () => {
    const steps = gradientDescent(GD3, { intercept: 0, slope: 1 }, 0.01, { maxSteps: 20000, minStep: 1e-7 });
    expect(steps.at(-1)!.intercept).toBeCloseTo(1, 3);
    expect(steps.at(-1)!.slope).toBeCloseTo(2.5, 3);
    const bad = gradientDescent(GD3, { intercept: 0, slope: 1 }, 0.2, { maxSteps: 200 });
    expect(bad.at(-1)!.ssr).toBeGreaterThan(bad[0]!.ssr);
  });

  it("mini-batch GD gets close to the optimum", () => {
    const path = miniBatchGD(STUDY, { intercept: 0, slope: 0 }, 0.002, 2, 4000, 3);
    const last = path.at(-1)!;
    expect(last.intercept).toBeGreaterThan(28);
    expect(last.slope).toBeGreaterThan(8);
  });

  it("folds are balanced and CV prefers a curve over a straight line on the saturating data", () => {
    const folds = foldAssignment(24, 4, 5);
    for (let k = 0; k < 4; k++) expect(folds.filter((f) => f === k)).toHaveLength(6);
    const lineCv = crossValidate(FERT, 4, (tr) => {
      const m = fitLinearRegression(tr);
      return (x) => predictLinear(m, x);
    }, 5);
    const quadCv = crossValidate(FERT, 4, (tr) => {
      const m = fitPolynomialRidge(tr, 2, 0, { xMin: 0, xMax: 10 });
      return (x) => predictPolynomial(m, x);
    }, 5);
    expect(quadCv.mean).toBeLessThan(lineCv.mean);
    const loo = crossValidate(FERT, FERT.length, (tr) => {
      const m = fitLinearRegression(tr);
      return (x) => predictLinear(m, x);
    });
    expect(loo.foldErrors).toHaveLength(24);
  });

  it("OLS with two features recovers exact coefficients", () => {
    const X = [[1, 2], [2, 1], [3, 5], [4, 3], [5, 4]];
    const y = X.map(([a, b]) => 1 + 2 * a! - 0.5 * b!);
    const c = fitOLS(X, y);
    expect(c[0]).toBeCloseTo(1, 8);
    expect(c[1]).toBeCloseTo(2, 8);
    expect(c[2]).toBeCloseTo(-0.5, 8);
  });
});
