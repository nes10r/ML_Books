"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { linearSchedule, nearModes, reverseDiffusion, ringMixture, sampleMixture } from "@/lib/ml/generative";
import { createRng, randomNormal } from "@/lib/ml/random";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { Plot } from "./plot";

const T = 60;
const N = 400;
type Mode = "forward" | "reverse";

export default function Diffusion2dDemo() {
  const [mode, setMode] = useState<Mode>("forward");
  const [t, setT] = useState(20);
  const mix = useMemo(() => ringMixture(), []);
  const { abar } = useMemo(() => linearSchedule(T), []);
  const data = useMemo(() => sampleMixture(mix, N, createRng(5)), [mix]);
  const noise = useMemo(() => {
    const rng = createRng(9);
    return data.map(() => [randomNormal(rng), randomNormal(rng)] as [number, number]);
  }, [data]);
  const frames = useMemo(() => reverseDiffusion(mix, T, N, 3), [mix]);

  // forward: x_t = √ᾱ x0 + √(1−ᾱ) ε ; reverse: frame index T − t corresponds to x_t
  const a = t === 0 ? 1 : abar[t - 1]!;
  const points: [number, number][] =
    mode === "forward" ? data.map(([x, y], i) => [Math.sqrt(a) * x + Math.sqrt(1 - a) * noise[i]![0], Math.sqrt(a) * y + Math.sqrt(1 - a) * noise[i]![1]]) : frames[T - t]!;
  const near = nearModes(mix, points);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Proses"
          value={mode}
          onChange={setMode}
          options={[
            { value: "forward", label: "İrəli: məlumat → küy" },
            { value: "reverse", label: "Geri: küy → məlumat" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <Plot height={380} xDomain={[-3.5, 3.5]} yDomain={[-3.5, 3.5]} xLabel="x₁" yLabel="x₂" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(0)} ariaLabel={`${mode === "forward" ? "İrəli" : "Geri"} proses, t = ${t}. Nöqtələrin ${(near * 100).toFixed(0)}%-i məlumatın rejimlərinə yaxındır.`}>
            {(s) => (
              <g clipPath={`url(#${s.clipId})`}>
                {mix.means.map(([x, y], i) => (
                  <circle key={i} cx={s.x(x)} cy={s.y(y)} r={s.x(0.4) - s.x(0)} fill="var(--chart-3)" opacity={0.12} />
                ))}
                {points.map(([x, y], i) => (
                  <circle key={i} cx={s.x(x)} cy={s.y(y)} r={2.4} fill={mode === "forward" ? "var(--chart-1)" : "var(--chart-4)"} opacity={0.7} />
                ))}
              </g>
            )}
          </Plot>
        }
        controls={
          <>
            <SliderField label="Zaman addımı t" value={t} min={0} max={T} onChange={setT} format={(v) => `${v} / ${T}`} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Siqnal √ᾱ" value={Math.sqrt(a).toFixed(3)} />
              <Stat label="Küy √(1 − ᾱ)" value={Math.sqrt(1 - a).toFixed(3)} />
              <Stat label="Rejimlərə yaxın" value={`${(near * 100).toFixed(0)}%`} tone={near > 0.8 ? "good" : "neutral"} />
            </div>
            <LiveRegion>
              {mode === "forward"
                ? "İrəli prosesdə hər addımda bir az Qauss küyü əlavə olunur; istənilən t üçün bir addımda: x_t = √ᾱ·x₀ + √(1 − ᾱ)·ε. t = 60-da məlumatın quruluşu demək olar ki, tamamilə itir."
                : "Geri proses təmiz küydən (t = 60) başlayır və hər addımda proqnozlaşdırılan küyün bir hissəsini çıxır. Burada küyün proqnozu öyrədilmiş şəbəkə ilə deyil, bu sadə Qauss qarışığı üçün dəqiq hesablanan optimal qiymətlə edilir — real diffuziya modeli məhz bu funksiyanı neyron şəbəkə ilə yaxınlaşdırmağı öyrənir. t-ni 60-dan 0-a endirin."}
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
