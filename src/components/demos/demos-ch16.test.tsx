import { readFileSync } from "node:fs";
import path from "node:path";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { clearCsvCache } from "@/lib/data/use-dataset";
import { attentionPairs, canAttend, infoNCE, patchify } from "@/lib/ml/vit";
import ContrastiveLossDemo from "./contrastive-loss-demo";
import PatchExplorerDemo from "./patch-explorer-demo";
import WindowAttentionDemo from "./window-attention-demo";

const statValue = (label: string) => screen.getByText(label, { selector: "p" }).nextSibling!.textContent!;
const csv = readFileSync(path.join(process.cwd(), "public/data/digits-8x8.csv"), "utf8");

describe("vit lib", () => {
  it("patchify splits an 8×8 image into 16 patches of 4 pixels (row-major)", () => {
    const img = Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => r * 8 + c));
    const p = patchify(img, 2);
    expect(p).toHaveLength(16);
    expect(p[0]).toEqual([0, 1, 8, 9]);
    expect(p[1]).toEqual([2, 3, 10, 11]);
  });

  it("window attention cost matches efficient_vision.py (56×56, 7×7 → 64× fewer)", () => {
    expect(attentionPairs("global", 56, 7) / attentionPairs("window", 56, 7)).toBe(64);
    expect(canAttend("window", 8, 4, 0, 3, 0, 4)).toBe(false);
    expect(canAttend("shifted", 8, 4, 0, 3, 0, 4)).toBe(true);
  });

  it("InfoNCE is low for aligned pairs and ln(n) for uninformative ones", () => {
    expect(infoNCE([[1, 0], [0, 1]], 0.05).loss).toBeLessThan(1e-6);
    expect(infoNCE([[0.5, 0.5], [0.5, 0.5]], 0.1).loss).toBeCloseTo(Math.log(2), 10);
  });
});

describe("chapter 16 demos (smoke)", () => {
  beforeEach(() => {
    clearCsvCache();
    vi.stubGlobal("fetch", vi.fn(async () => new Response(csv, { status: 200 })));
  });
  afterEach(() => vi.unstubAllGlobals());

  it("patch explorer: 2×2 patches → 17 tokens, 4×4 → 5", async () => {
    render(<PatchExplorerDemo />);
    await screen.findByText("Ardıcıllıq uzunluğu", { selector: "p" }, { timeout: 10000 });
    expect(statValue("Ardıcıllıq uzunluğu")).toBe("17");
    fireEvent.click(screen.getByRole("radio", { name: "4×4" }));
    expect(statValue("Ardıcıllıq uzunluğu")).toBe("5");
  }, 20000);

  it("window attention: global sees all 64 tokens, window sees 16", () => {
    render(<WindowAttentionDemo />);
    expect(statValue("Görünən tokenlər")).toBe("16 / 64");
    fireEvent.click(screen.getByRole("radio", { name: "Qlobal (ViT)" }));
    expect(statValue("Görünən tokenlər")).toBe("64 / 64");
  });

  it("contrastive loss: large misalignment breaks the matching", () => {
    render(<ContrastiveLossDemo />);
    expect(statValue("Düzgün uyğunluq")).toBe("4 / 4");
    fireEvent.change(screen.getByLabelText("Uyğunsuzluq (təlimdən əvvəl → sonra)"), { target: { value: "3" } });
    expect(statValue("Düzgün uyğunluq")).not.toBe("4 / 4");
  });
});
