import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { beamSearch, bpeEncode, learnBpe, softmaxT, type ToyLM } from "@/lib/ml/nlp";
import { attend, attentionWeights, cosineSimilarity, filteredDistribution, positionalEncoding } from "@/lib/ml/transformer";
import AttentionExplorerDemo from "./attention-explorer-demo";
import BeamSearchDemo from "./beam-search-demo";
import BpeTokenizerDemo from "./bpe-tokenizer-demo";
import PositionalEncodingDemo from "./positional-encoding-demo";
import SamplingStrategiesDemo from "./sampling-strategies-demo";
import SelfAttentionDemo from "./self-attention-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;

describe("nlp + transformer libs", () => {
  it("BPE merges the most frequent pair first and encodes unseen words", () => {
    const { merges, tokens } = learnBpe("lər lər lər lər dən", 3);
    expect(merges[0]).toEqual(["▁", "l"]);
    expect(tokens[0]).toEqual(["▁lər"]);
    expect(bpeEncode("lərdən", merges).join("")).toBe("▁lərdən");
  });

  it("temperature sharpens and flattens the softmax", () => {
    const cold = softmaxT([2, 1, 0], 0.1);
    const hot = softmaxT([2, 1, 0], 10);
    expect(cold[0]).toBeGreaterThan(0.99);
    expect(Math.max(...hot) - Math.min(...hot)).toBeLessThan(0.1);
  });

  it("beam search finds a more probable sentence than greedy decoding", () => {
    const lm: ToyLM = { "": { a: 0.6, b: 0.4 }, a: { x: 0.5, y: 0.5 }, b: { z: 1 } };
    expect(Math.exp(beamSearch(lm, 1).best.logp)).toBeCloseTo(0.3, 10);
    expect(Math.exp(beamSearch(lm, 2).best.logp)).toBeCloseTo(0.4, 10);
  });

  it("attention rows sum to one and the causal mask hides the future", () => {
    const Q = [[1, 0], [0, 1], [1, 1]];
    const W = attentionWeights(Q, Q, true);
    W.forEach((r) => expect(r.reduce((a, b) => a + b, 0)).toBeCloseTo(1, 12));
    expect(W[0]).toEqual([1, 0, 0]);
    expect(attend(W, [[1], [2], [3]])[0]).toEqual([1]);
  });

  it("sinusoidal PE similarity depends only on the distance (as in attention_from_scratch.py)", () => {
    const pe = positionalEncoding(100, 64);
    expect(cosineSimilarity(pe[10]!, pe[15]!)).toBeCloseTo(cosineSimilarity(pe[60]!, pe[65]!), 6);
    expect(cosineSimilarity(pe[30]!, pe[31]!)).toBeGreaterThan(cosineSimilarity(pe[30]!, pe[40]!));
  });

  it("top-k and top-p remove the tail of the distribution", () => {
    const p = filteredDistribution([3, 2, 1, 0], 1, 2, null);
    expect(p.filter((v) => v > 0)).toHaveLength(2);
    const q = filteredDistribution([5, 0, 0, 0], 1, null, 0.5);
    expect(q).toEqual([1, 0, 0, 0]);
  });
});

describe("chapter 14–15 demos (smoke)", () => {
  it("bpe tokenizer: more merges → fewer tokens", () => {
    render(<BpeTokenizerDemo />);
    const many = Number(statValue("Token sayı"));
    fireEvent.change(screen.getByLabelText("Birləşmə sayı"), { target: { value: "0" } });
    expect(Number(statValue("Token sayı"))).toBeGreaterThan(many);
  });

  it("beam search: width 2 finds the optimal sentence, greedy does not", () => {
    render(<BeamSearchDemo />);
    expect(statValue("Ehtimalı")).toBe("0.102");
    fireEvent.change(screen.getByLabelText("Şüanın eni (k)"), { target: { value: "2" } });
    expect(statValue("Ehtimalı")).toBe("0.288");
  });

  it("attention explorer renders the exported matrix", () => {
    render(<AttentionExplorerDemo />);
    expect(statValue("Çıxış")).toBe("2024-03-15");
    expect(Number(statValue("Maksimal çəki"))).toBeGreaterThan(0.5);
  });

  it("self-attention: “dolu” attends to “metro”, “soyuq” to “hava”", () => {
    render(<SelfAttentionDemo />);
    expect(statValue("Ən çox diqqət")).toBe("metro");
    fireEvent.change(screen.getByLabelText("Sorğu sözü"), { target: { value: "7" } });
    expect(statValue("Ən çox diqqət")).toBe("hava");
  });

  it("positional encoding renders similarities", () => {
    render(<PositionalEncodingDemo />);
    expect(Number(statValue("Qonşu ilə oxşarlıq"))).toBeGreaterThan(Number(statValue("10 mövqe uzaq")));
  });

  it("sampling strategies: top-k = 3 keeps three candidates", () => {
    render(<SamplingStrategiesDemo />);
    expect(statValue("Namizəd söz")).toBe("10");
    fireEvent.change(screen.getByLabelText("top-k"), { target: { value: "3" } });
    expect(statValue("Namizəd söz")).toBe("3");
  });
});
