"use client";

import { Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { STUDY } from "@/lib/ml/statquest-data";
import { line, miniBatchGD, ssr } from "@/lib/ml/statquest";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const B: [number, number] = [-5, 65];
const M: [number, number] = [-3, 22];
const CELLS = 40;
const VARIANTS = [
  { id: "batch", label: "Tam paket (10 nöqtə)", batch: 10, color: "var(--foreground)" },
  { id: "mini", label: "Mini-paket (3 nöqtə)", batch: 3, color: "var(--chart-2)" },
  { id: "sgd", label: "Stoxastik (1 nöqtə)", batch: 1, color: "var(--chart-4)" },
] as const;

export function runVariants(updates: number, lr: number, seed: number) {
  return VARIANTS.map((v) => {
    const path = miniBatchGD(STUDY, { intercept: 0, slope: 0 }, lr, v.batch, updates, seed + v.batch);
    const last = path.at(-1)!;
    return { ...v, path, ssr: ssr(STUDY, line(last.intercept, last.slope)), work: updates * v.batch };
  });
}

const grid = (() => {
  const out: { b: number; m: number; v: number }[] = [];
  for (let i = 0; i < CELLS; i++)
    for (let j = 0; j < CELLS; j++) {
      const b = B[0] + ((i + 0.5) / CELLS) * (B[1] - B[0]);
      const m = M[0] + ((j + 0.5) / CELLS) * (M[1] - M[0]);
      out.push({ b, m, v: Math.log(ssr(STUDY, line(b, m))) });
    }
  return out;
})();
const LMIN = Math.min(...grid.map((g) => g.v));
const LMAX = Math.max(...grid.map((g) => g.v));

export default function SqSgdCompareDemo() {
  const [updates, setUpdates] = useState(150);
  const [lr, setLr] = useState(0.003);
  const [seed, setSeed] = useState(1);
  const runs = useMemo(() => runVariants(updates, lr, seed), [updates, lr, seed]);
  const cw = (B[1] - B[0]) / CELLS;
  const ch = (M[1] - M[0]) / CELLS;

  return (
    <DemoLayout
      plot={
        <div>
          <Plot height={380} xDomain={B} yDomain={M} xLabel="Kəsişmə" yLabel="Meyl" ariaLabel={runs.map((r) => `${r.label}: SSR ${r.ssr.toFixed(0)}`).join("; ")}>
            {(s) => (
              <g clipPath={`url(#${s.clipId})`}>
                {grid.map((g, k) => (
                  <rect key={k} x={s.x(g.b - cw / 2)} y={s.y(g.m + ch / 2)} width={s.x(cw) - s.x(0) + 0.5} height={s.y(0) - s.y(ch) + 0.5} fill="var(--chart-1)" opacity={0.05 + 0.75 * ((g.v - LMIN) / (LMAX - LMIN))} />
                ))}
                {runs.map((r) => (
                  <path key={r.id} d={linePath(r.path.map((p) => ({ x: p.intercept, y: p.slope })), s)} stroke={r.color} strokeWidth={r.id === "batch" ? 2.4 : 1.6} fill="none" opacity={0.9} />
                ))}
                <circle cx={s.x(32.87)} cy={s.y(9.07)} r={7} fill="none" stroke="var(--foreground)" strokeWidth={2} />
              </g>
            )}
          </Plot>
          <Legend items={runs.map((r) => ({ label: r.label, swatch: <line x1={0} y1={7} x2={14} y2={7} stroke={r.color} strokeWidth={2.2} /> }))} />
        </div>
      }
      controls={
        <>
          <SliderField label="Yeniləmə sayı" value={updates} min={10} max={800} step={10} onChange={setUpdates} />
          <SliderField label="Öyrənmə sürəti" value={lr} min={0.001} max={0.006} step={0.0005} onChange={setLr} format={(v) => v.toFixed(4)} />
          <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
            <Shuffle /> Başqa təsadüfi sıra
          </Button>
          <div className="grid grid-cols-1 gap-2">
            {runs.map((r) => (
              <Stat key={r.id} label={`${r.label}: SSR · hesablanan qalıq sayı`} value={`${r.ssr.toFixed(0)} · ${r.work}`} />
            ))}
            <Stat label="Mümkün ən kiçik SSR" value="192" />
          </div>
          <LiveRegion>
            Hamısı eyni sayda yeniləmə edir, amma hər yeniləmənin dəyəri fərqlidir: tam paket hər dəfə 10 qalıq hesablayır, stoxastik yalnız 1. Stoxastik yol zıqzaqlıdır, çünki hər addım bir nöqtənin “fikrinə” görə atılır — amma ortalamada düzgün istiqamətə gedir. Böyük məlumatda (milyonlarla nöqtə) bu fərq həlledicidir.
          </LiveRegion>
        </>
      }
    />
  );
}
