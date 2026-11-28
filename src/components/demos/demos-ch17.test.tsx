import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { bitFields, formatInfo, FORMATS, quantizeAbsmax, relativeError, roundToFormat } from "@/lib/ml/precision";
import KvCacheDemo from "./kv-cache-demo";
import NumberFormatsDemo from "./number-formats-demo";
import QuantizationDemo from "./quantization-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;

describe("precision lib (values match memory_precision.py / torch)", () => {
  it("rounds like torch.half and torch.bfloat16", () => {
    expect(roundToFormat(70000, FORMATS.fp16)).toBe(Infinity);
    expect(roundToFormat(Math.PI, FORMATS.fp16)).toBe(3.140625);
    expect(roundToFormat(70000, FORMATS.bf16)).toBe(70144);
    expect(roundToFormat(Math.PI, FORMATS.bf16)).toBe(3.140625);
    expect(roundToFormat(1e-8, FORMATS.fp16)).toBe(0);
    expect(roundToFormat(3e-8, FORMATS.fp16)).toBeCloseTo(5.960464477539063e-8, 20);
    expect(roundToFormat(0.1, FORMATS.fp32)).toBe(Math.fround(0.1));
  });

  it("format ranges and bit fields", () => {
    expect(formatInfo(FORMATS.fp16).max).toBe(65504);
    expect(formatInfo(FORMATS.bf16).eps).toBe(2 ** -7);
    expect(bitFields(1, FORMATS.fp16)).toEqual({ sign: "0", exponent: "01111", mantissa: "0000000000" });
    expect(bitFields(-2, FORMATS.bf16).sign).toBe("1");
  });

  it("group-wise absmax limits the damage of an outlier", () => {
    const w = Array.from({ length: 256 }, (_, i) => Math.sin(i) * 0.02);
    w[0] = 1;
    expect(relativeError(quantizeAbsmax(w, 8, 64).dequant, w)).toBeLessThan(relativeError(quantizeAbsmax(w, 8, 256).dequant, w));
  });
});

describe("chapter 17 demos (smoke)", () => {
  it("number formats: 70000 overflows in fp16", () => {
    render(<NumberFormatsDemo />);
    fireEvent.change(screen.getByLabelText("Ədəd"), { target: { value: "70000" } });
    expect(screen.getByText("∞ (daşma)")).toBeInTheDocument();
  });

  it("quantization: an outlier raises the error, groups fix it", () => {
    render(<QuantizationDemo />);
    const clean = parseFloat(statValue("Nisbi xəta"));
    fireEvent.click(screen.getByRole("radio", { name: "Var (0.6)" }));
    const out = parseFloat(statValue("Nisbi xəta"));
    expect(out).toBeGreaterThan(clean * 2);
    fireEvent.click(screen.getByRole("radio", { name: "64-lük qruplar" }));
    expect(parseFloat(statValue("Nisbi xəta"))).toBeLessThan(out);
  });

  it("kv cache: cached generation needs far fewer attention scores", () => {
    render(<KvCacheDemo />);
    fireEvent.change(screen.getByLabelText("Generasiya addımı"), { target: { value: "16" } });
    const cached = Number(statValue("Diqqət skorları (cəmi)"));
    fireEvent.click(screen.getByRole("radio", { name: "Keşsiz" }));
    expect(Number(statValue("Diqqət skorları (cəmi)"))).toBeGreaterThan(5 * cached);
  });
});
