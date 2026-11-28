"use client";

import { useMemo, useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import type { CsvRow } from "@/lib/data/csv";
import { DIGITS_URL, toDigits, type Digit } from "@/lib/data/digits";
import { fitPCA, pcaInverse, pcaTransform } from "@/lib/ml/pca";
import { DatasetGate } from "./dataset-gate";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { DigitImage } from "./digit-image";

const parse = ([rows]: CsvRow[][]) => toDigits(rows!);
const SAMPLES = [3, 17, 42, 99, 150, 260];

export default function AeBottleneckDemo() {
  return <DatasetGate urls={[DIGITS_URL]} parse={parse}>{(digits) => <Inner digits={digits} />}</DatasetGate>;
}

function Inner({ digits }: { digits: Digit[] }) {
  const model = useMemo(() => fitPCA(digits.map((d) => d.pixels)), [digits]);
  const [k, setK] = useState(8);
  const recon = (px: readonly number[]) => pcaInverse(model, pcaTransform(model, px, k)).map((v) => Math.max(0, Math.min(16, v)));
  const mse = useMemo(() => {
    let s = 0;
    const subset = digits.slice(0, 400);
    for (const d of subset) {
      const r = pcaInverse(model, pcaTransform(model, d.pixels, k));
      s += r.reduce((a, v, i) => a + ((v - d.pixels[i]!) / 16) ** 2, 0) / 64;
    }
    return s / subset.length;
  }, [digits, model, k]);
  const kept = model.explainedVarianceRatio.slice(0, k).reduce((a, b) => a + b, 0);

  return (
    <DemoLayout
      plot={
        <div className="space-y-3 p-2">
          <div className="grid grid-cols-[auto_repeat(6,minmax(0,1fr))] items-center gap-2">
            <span className="text-xs text-muted-foreground">Giriş</span>
            {SAMPLES.map((i) => (
              <DigitImage key={i} pixels={digits[i]!.pixels} label={`Orijinal rəqəm ${digits[i]!.label}`} size={56} />
            ))}
            <span className="text-xs text-muted-foreground">Kod ({k})</span>
            {SAMPLES.map((i) => {
              const z = pcaTransform(model, digits[i]!.pixels, k);
              const m = Math.max(...z.map(Math.abs)) || 1;
              return (
                <div key={i} className="flex h-14 items-end gap-px" aria-label={`Gizli kod: ${k} ədəd`}>
                  {z.slice(0, 16).map((v, j) => (
                    <span key={j} className="w-1 rounded-sm" style={{ height: `${(Math.abs(v) / m) * 100}%`, background: v >= 0 ? "var(--chart-1)" : "var(--chart-4)" }} />
                  ))}
                </div>
              );
            })}
            <span className="text-xs text-muted-foreground">Çıxış</span>
            {SAMPLES.map((i) => (
              <DigitImage key={i} pixels={recon(digits[i]!.pixels)} label={`Bərpa olunmuş rəqəm ${digits[i]!.label}`} size={56} />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Kodlayıcı 64 pikseli {k} ədədə sıxır, dekodlayıcı onlardan şəkli bərpa edir (ilk 16 kod göstərilib).</p>
        </div>
      }
      controls={
        <>
          <SliderField label="Gizli təsvirin ölçüsü" value={k} min={1} max={40} onChange={setK} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Sıxılma" value={`64 → ${k}`} />
            <Stat label="Bərpa xətası (MSE)" value={mse.toFixed(4)} tone={mse < 0.01 ? "good" : "neutral"} />
            <Stat label="Saxlanılan dispersiya" value={`${(kept * 100).toFixed(1)}%`} />
          </div>
          <LiveRegion>
            Aktivasiyasız (xətti) avtokodlayıcı MSE ilə öyrədildikdə PCA ilə eyni alt fəzanı tapır — ona görə burada optimal xətti avtokodlayıcının nəticəsi PCA ilə
            dəqiq hesablanır. Darboğaz nə qədər darsa, bərpa bir o qədər bulanıqdır: 2–3 kodla rəqəmlər “orta” formaya yaxınlaşır. Qeyri-xətti (çoxqatlı)
            avtokodlayıcılar eyni ölçüdə daha yaxşı bərpa edir.
          </LiveRegion>
        </>
      }
    />
  );
}
