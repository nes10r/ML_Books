"use client";

import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { entropyBits } from "@/lib/ml/nlp";
import { createRng } from "@/lib/ml/random";
import { filteredDistribution } from "@/lib/ml/transformer";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

// Illustrative next-word logits after the prompt “Bakıda yayda hava çox …”
const CANDIDATES: [string, number][] = [
  ["isti", 4.1],
  ["rütubətli", 3.0],
  ["küləkli", 2.7],
  ["gözəl", 2.2],
  ["quru", 1.6],
  ["sərin", 0.9],
  ["dəyişkən", 0.6],
  ["soyuq", -0.3],
  ["qarlı", -1.8],
  ["bənövşəyi", -3.5],
];

export default function SamplingStrategiesDemo() {
  const [temperature, setTemperature] = useState(1);
  const [topK, setTopK] = useState(10);
  const [topP, setTopP] = useState(1);
  const [seed, setSeed] = useState(1);

  const logits = CANDIDATES.map(([, l]) => l);
  const p = filteredDistribution(logits, temperature, topK >= CANDIDATES.length ? null : topK, topP >= 1 ? null : topP);
  const kept = p.filter((v) => v > 0).length;
  const rng = createRng(seed);
  const samples = Array.from({ length: 12 }, () => {
    let r = rng();
    for (let i = 0; i < p.length; i++) {
      r -= p[i]!;
      if (r <= 0) return CANDIDATES[i]![0];
    }
    return CANDIDATES[0]![0];
  });

  return (
    <DemoLayout
      plot={
        <div className="space-y-3 p-2">
          <p className="text-sm">
            Sorğu: <span className="font-medium">“Bakıda yayda hava çox …”</span>
          </p>
          <ul className="space-y-1.5" aria-label="Növbəti söz ehtimalları">
            {CANDIDATES.map(([w], i) => (
              <li key={w} className="grid grid-cols-[6.5rem_1fr_3.5rem] items-center gap-2 text-sm">
                <span className={p[i] === 0 ? "text-muted-foreground line-through" : undefined}>{w}</span>
                <span className="h-4 rounded-sm bg-[var(--surface-muted)]">
                  <span className="block h-4 rounded-sm" style={{ width: `${(p[i]! * 100).toFixed(1)}%`, background: "var(--chart-1)" }} />
                </span>
                <span className="text-right font-mono text-xs tabular-nums">{(p[i]! * 100).toFixed(1)}%</span>
              </li>
            ))}
          </ul>
          <div className="rounded-md border p-2 text-sm">
            <p className="mb-1 text-xs text-muted-foreground">12 nümunə:</p>
            <p className="font-mono text-xs leading-relaxed">{samples.join(" · ")}</p>
          </div>
        </div>
      }
      controls={
        <>
          <SliderField label="Temperatur" value={temperature} min={0.1} max={2} step={0.1} onChange={setTemperature} format={(v) => v.toFixed(1)} />
          <SliderField label="top-k" value={topK} min={1} max={CANDIDATES.length} onChange={setTopK} format={(v) => (v >= CANDIDATES.length ? "söndürülüb" : String(v))} />
          <SliderField label="top-p" value={topP} min={0.1} max={1} step={0.05} onChange={setTopP} format={(v) => (v >= 1 ? "söndürülüb" : v.toFixed(2))} />
          <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
            <RefreshCw /> Yeni nümunələr
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Namizəd söz" value={kept} />
            <Stat label="Entropiya" value={`${entropyBits(p).toFixed(2)} bit`} />
          </div>
          <LiveRegion>
            Temperatur paylanmanın formasını dəyişir: kiçik T ehtimalı ən güclü sözə yığır, böyük T düzləşdirir və “bənövşəyi” kimi absurd sözlərin şansı artır. top-k
            yalnız ən ehtimallı k sözü saxlayır. top-p (nüvə) isə ehtimalların cəmi p-yə çatana qədər sözləri saxlayır, ona görə dəstin ölçüsü paylanmanın formasına
            uyğunlaşır. Praktikada adətən T ≈ 0.7 və top-p ≈ 0.9 kimi kombinasiyalar istifadə olunur.
          </LiveRegion>
        </>
      }
    />
  );
}
