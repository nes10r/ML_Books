"use client";

import { useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { infoNCE } from "@/lib/ml/vit";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

const LABELS = ["pişik şəkli", "maşın şəkli", "dəniz şəkli", "dağ şəkli"];
const TEXTS = ["“pişik”", "“maşın”", "“dəniz”", "“dağ”"];
const IMAGE_ANGLES = [0, 90, 180, 270];
const NOISE = [25, -35, 15, -20]; // fixed per-pair disagreement, scaled by the slider

const rad = (d: number) => (d * Math.PI) / 180;

export default function ContrastiveLossDemo() {
  const [misalign, setMisalign] = useState(1);
  const [temperature, setTemperature] = useState(0.2);

  const textAngles = IMAGE_ANGLES.map((a, i) => a + NOISE[i]! * misalign);
  const S = IMAGE_ANGLES.map((a) => textAngles.map((b) => Math.cos(rad(a - b)))); // cosine similarity of unit vectors
  const { loss, rowProbs } = infoNCE(S, temperature);
  const correct = rowProbs.filter((r, i) => r.indexOf(Math.max(...r)) === i).length;

  return (
    <DemoLayout
      plot={
        <div className="flex flex-wrap items-start gap-6 p-3">
          <svg width={220} height={220} viewBox="-110 -110 220 220" role="img" aria-label="Şəkil və mətn yerləşdirmələri vahid çevrədə">
            <circle r={90} fill="none" stroke="var(--border)" />
            {IMAGE_ANGLES.map((a, i) => (
              <g key={`i${i}`}>
                <line x1={0} y1={0} x2={90 * Math.cos(rad(a))} y2={-90 * Math.sin(rad(a))} stroke="var(--chart-1)" strokeWidth={2.5} />
                <circle cx={90 * Math.cos(rad(a))} cy={-90 * Math.sin(rad(a))} r={6} fill="var(--chart-1)" />
              </g>
            ))}
            {textAngles.map((a, i) => (
              <g key={`t${i}`}>
                <line x1={0} y1={0} x2={78 * Math.cos(rad(a))} y2={-78 * Math.sin(rad(a))} stroke="var(--chart-4)" strokeWidth={2} strokeDasharray="4 3" />
                <rect x={78 * Math.cos(rad(a)) - 5} y={-78 * Math.sin(rad(a)) - 5} width={10} height={10} fill="var(--chart-4)" />
              </g>
            ))}
          </svg>
          <div className="overflow-x-auto">
            <table className="border-collapse text-xs" aria-label="Oxşarlıq matrisi və şəkil → mətn ehtimalları">
              <thead>
                <tr>
                  <th />
                  {TEXTS.map((t) => (
                    <th key={t} className="px-2 pb-1 font-normal text-muted-foreground">
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rowProbs.map((row, i) => (
                  <tr key={i}>
                    <th className="pr-2 text-right font-normal text-muted-foreground">{LABELS[i]}</th>
                    {row.map((p, j) => (
                      <td key={j} className="h-9 w-16 border text-center font-mono tabular-nums" style={{ background: `color-mix(in oklab, ${i === j ? "var(--chart-3)" : "var(--chart-4)"} ${Math.round(p * 80)}%, var(--surface))` }}>
                        {p.toFixed(2)}
                        <div className="text-[9px] text-muted-foreground">cos {S[i]![j]!.toFixed(2)}</div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-1 text-xs text-muted-foreground">Xanalar: softmax(cos / τ) — hər sətir bir şəkil üçün mətnlər üzrə paylanma.</p>
          </div>
        </div>
      }
      controls={
        <>
          <SliderField label="Uyğunsuzluq (təlimdən əvvəl → sonra)" value={misalign} min={0} max={3} step={0.1} onChange={setMisalign} format={(v) => v.toFixed(1)} />
          <SliderField label="Temperatur τ" value={temperature} min={0.02} max={1} step={0.02} onChange={setTemperature} format={(v) => v.toFixed(2)} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="InfoNCE itkisi" value={loss.toFixed(3)} tone={loss < 0.3 ? "good" : "neutral"} />
            <Stat label="Düzgün uyğunluq" value={`${correct} / 4`} tone={correct === 4 ? "good" : "bad"} />
          </div>
          <LiveRegion>
            CLIP şəkil və mətn kodlayıcılarını eyni fəzaya yerləşdirir: uyğun cütlərin (diaqonal) kosinus oxşarlığı böyük, uyğun olmayanlarınkı kiçik olmalıdır. İtki
            hər sətir və hər sütun üzrə çarpaz entropiyadır — paketdəki digər cütlər “mənfi” nümunələrdir. Uyğunsuzluğu artırın: oxlar ayrılır və itki böyüyür. Kiçik
            temperatur fərqləri kəskinləşdirir.
          </LiveRegion>
        </>
      }
    />
  );
}
