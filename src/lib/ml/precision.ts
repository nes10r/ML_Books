/** Number formats and quantization helpers for the Chapter 17 demos. */

export interface FloatFormat {
  name: string;
  exponentBits: number;
  mantissaBits: number;
}

export const FORMATS = {
  fp32: { name: "float32", exponentBits: 8, mantissaBits: 23 },
  fp16: { name: "float16", exponentBits: 5, mantissaBits: 10 },
  bf16: { name: "bfloat16", exponentBits: 8, mantissaBits: 7 },
} satisfies Record<string, FloatFormat>;
export type FormatId = keyof typeof FORMATS;

/** Rounds x to the nearest value representable in the given binary floating-point format (round-half-to-even). */
export function roundToFormat(x: number, f: FloatFormat): number {
  if (!Number.isFinite(x) || x === 0) return x;
  const bias = 2 ** (f.exponentBits - 1) - 1;
  const maxExp = bias; // largest unbiased exponent of a normal number
  const minExp = 1 - bias;
  const sign = Math.sign(x);
  const a = Math.abs(x);
  let e = Math.floor(Math.log2(a));
  if (e < minExp) e = minExp; // subnormal range: fixed spacing
  const ulp = 2 ** (e - f.mantissaBits);
  let q = a / ulp;
  const fl = Math.floor(q);
  const diff = q - fl;
  q = diff > 0.5 || (diff === 0.5 && fl % 2 === 1) ? fl + 1 : fl;
  const r = q * ulp;
  const maxVal = (2 - 2 ** -f.mantissaBits) * 2 ** maxExp;
  if (r > maxVal) return sign * Infinity;
  return sign * r;
}

export function formatInfo(f: FloatFormat) {
  const bias = 2 ** (f.exponentBits - 1) - 1;
  return {
    max: (2 - 2 ** -f.mantissaBits) * 2 ** bias,
    minNormal: 2 ** (1 - bias),
    eps: 2 ** -f.mantissaBits,
    bits: 1 + f.exponentBits + f.mantissaBits,
  };
}

/** Sign / exponent / mantissa bit strings of a (finite, normal or zero) value already representable in format f. */
export function bitFields(x: number, f: FloatFormat): { sign: string; exponent: string; mantissa: string } {
  const bias = 2 ** (f.exponentBits - 1) - 1;
  const sign = x < 0 || Object.is(x, -0) ? "1" : "0";
  const a = Math.abs(x);
  if (!Number.isFinite(a)) return { sign, exponent: "1".repeat(f.exponentBits), mantissa: "0".repeat(f.mantissaBits) };
  if (a === 0) return { sign, exponent: "0".repeat(f.exponentBits), mantissa: "0".repeat(f.mantissaBits) };
  let e = Math.floor(Math.log2(a));
  if (e < 1 - bias) {
    const m = Math.round(a / 2 ** (1 - bias - f.mantissaBits));
    return { sign, exponent: "0".repeat(f.exponentBits), mantissa: m.toString(2).padStart(f.mantissaBits, "0") };
  }
  let frac = a / 2 ** e - 1;
  if (frac < 0) {
    e -= 1;
    frac = a / 2 ** e - 1;
  }
  const m = Math.round(frac * 2 ** f.mantissaBits);
  return {
    sign,
    exponent: (e + bias).toString(2).padStart(f.exponentBits, "0"),
    mantissa: m.toString(2).padStart(f.mantissaBits, "0"),
  };
}

/** Symmetric absmax quantization to signed `bits`-bit integers, per group of `group` values. */
export function quantizeAbsmax(values: readonly number[], bits: number, group: number): { dequant: number[]; scales: number[] } {
  const qmax = 2 ** (bits - 1) - 1;
  const dequant: number[] = [];
  const scales: number[] = [];
  for (let s = 0; s < values.length; s += group) {
    const chunk = values.slice(s, s + group);
    const scale = Math.max(...chunk.map(Math.abs)) / qmax || 1;
    scales.push(scale);
    for (const v of chunk) dequant.push(Math.max(-qmax, Math.min(qmax, Math.round(v / scale))) * scale);
  }
  return { dequant, scales };
}

export const relativeError = (q: readonly number[], w: readonly number[]) =>
  Math.sqrt(q.reduce((s, v, i) => s + (v - w[i]!) ** 2, 0) / w.reduce((s, v) => s + v * v, 0));
