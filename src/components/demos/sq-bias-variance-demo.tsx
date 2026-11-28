"use client";

import { Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { createRng, randomNormal, randomUniform } from "@/lib/ml/random";
import { fitPolynomialRidge, predictPolynomial, type Point } from "@/lib/ml/regression";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const truth = (x: number) => 1 + 3.2 * (1 - Math.exp(-x / 3));
const SAMPLES = 20;
const SHOWN = 8;
const N = 12;
const GRID = Array.from({ length: 60 }, (_, i) => 0.6 + (i / 59) * 8.8);
const MAX_DEG = 9;

function sampleSet(rng: () => number): Point[] {
  return Array.from({ length: N }, () => {
    const x = randomUniform(rng, 0.3, 9.8);
    return { x, y: truth(x) + randomNormal(rng, 0, 0.35) };
  });
}

/** Fits every training set at each degree; returns curves plus bias² and variance averaged over the grid. */
export function biasVariance(seed: number) {
  const rng = createRng(seed);
  const sets = Array.from({ length: SAMPLES }, () => sampleSet(rng));
  return Array.from({ length: MAX_DEG }, (_, d) => {
    const preds = sets.map((pts) => {
      const m = fitPolynomialRidge(pts, d + 1, 0, { xMin: 0, xMax: 10 });
      return GRID.map((x) => predictPolynomial(m, x));
    });
    const avg = GRID.map((_, g) => preds.reduce((s, p) => s + p[g]!, 0) / SAMPLES);
    const bias2 = GRID.reduce((s, x, g) => s + (avg[g]! - truth(x)) ** 2, 0) / GRID.length;
    const variance = GRID.reduce((s, _, g) => s + preds.reduce((t, p) => t + (p[g]! - avg[g]!) ** 2, 0) / SAMPLES, 0) / GRID.length;
    return { degree: d + 1, preds, avg, bias2, variance, sets };
  });
}

export default function SqBiasVarianceDemo() {
  const [degree, setDegree] = useState(1);
  const [seed, setSeed] = useState(4);
  const results = useMemo(() => biasVariance(seed), [seed]);
  const cur = results[degree - 1]!;
  const maxErr = Math.max(...results.map((r) => r.bias2 + r.variance));
  const yMaxErr = Math.min(maxErr, 1.2);

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <Plot
            height={300}
            xDomain={[0, 10]}
            yDomain={[0, 5.5]}
            xLabel="Gübrə (q)"
            yLabel="Məhsul (kq)"
            ariaLabel={`Dərəcə ${degree}: yanlılıq² ${cur.bias2.toFixed(3)}, dispersiya ${cur.variance.toFixed(3)}`}
          >
            {(s) => (
              <g clipPath={`url(#${s.clipId})`}>
                {cur.preds.slice(0, SHOWN).map((p, i) => (
                  <path key={i} d={linePath(GRID.map((x, g) => ({ x, y: p[g]! })), s)} stroke="var(--chart-1)" strokeWidth={1.3} opacity={0.45} fill="none" />
                ))}
                <path d={linePath(GRID.map((x) => ({ x, y: truth(x) })), s)} stroke="var(--foreground)" strokeWidth={2.2} strokeDasharray="6 4" fill="none" />
                <path d={linePath(GRID.map((x, g) => ({ x, y: cur.avg[g]! })), s)} stroke="var(--chart-3)" strokeWidth={2.6} fill="none" />
              </g>
            )}
          </Plot>
          <Legend
            items={[
              { label: `${SHOWN} fərqli təlim dəstindən öyrənilmiş modellər`, swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-1)" strokeWidth={1.5} /> },
              { label: "Modellərin ortası", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-3)" strokeWidth={2.6} /> },
              { label: "Həqiqi əlaqə", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--foreground)" strokeWidth={2} strokeDasharray="4 3" /> },
            ]}
          />
          <Plot
            height={190}
            xDomain={[0.5, MAX_DEG + 0.5]}
            yDomain={[0, yMaxErr]}
            xTicks={results.map((r) => r.degree)}
            xLabel="Modelin çevikliyi (dərəcə)"
            yLabel="Xəta"
            formatY={(v) => v.toFixed(2)}
            ariaLabel="Dərəcəyə görə yanlılıq² və dispersiya"
          >
            {(s) => {
              const w = (s.x(1) - s.x(0)) * 0.3;
              return (
                <g clipPath={`url(#${s.clipId})`}>
                  {results.map((r) => (
                    <g key={r.degree} opacity={r.degree === degree ? 1 : 0.55}>
                      <rect x={s.x(r.degree) - w} width={w} y={s.y(r.bias2)} height={s.y(0) - s.y(r.bias2)} fill="var(--chart-2)" />
                      <rect x={s.x(r.degree)} width={w} y={s.y(r.variance)} height={s.y(0) - s.y(r.variance)} fill="var(--chart-4)" />
                    </g>
                  ))}
                </g>
              );
            }}
          </Plot>
          <Legend
            items={[
              { label: "Yanlılıq² (ortalama model həqiqətdən nə qədər uzaqdır)", swatch: <rect x={2} y={2} width={10} height={10} fill="var(--chart-2)" /> },
              { label: "Dispersiya (modellər bir-birindən nə qədər fərqlənir)", swatch: <rect x={2} y={2} width={10} height={10} fill="var(--chart-4)" /> },
            ]}
          />
        </div>
      }
      controls={
        <>
          <SliderField label="Modelin çevikliyi (dərəcə)" value={degree} min={1} max={MAX_DEG} onChange={setDegree} />
          <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
            <Shuffle /> Yeni təlim dəstləri
          </Button>
          <div className="grid grid-cols-1 gap-2">
            <Stat label="Yanlılıq²" value={cur.bias2.toFixed(3)} />
            <Stat label="Dispersiya" value={cur.variance.toFixed(3)} />
            <Stat label="Cəmi (küy olmadan)" value={(cur.bias2 + cur.variance).toFixed(3)} />
          </div>
          <LiveRegion>
            {degree === 1
              ? "Düz xətlər bir-birinə çox oxşayır (dispersiya kiçik), amma hamısı eyni şəkildə səhvdir — əyilməni tuta bilmirlər (yanlılıq böyük)."
              : degree >= 6
                ? "Çevik modellər ortalamada həqiqətə yaxındır (yanlılıq kiçik), amma hər təlim dəstində tamam başqa forma alır — dispersiya partlayır."
                : "Orta çeviklik: həm yanlılıq, həm dispersiya kiçikdir. Yaxşı model məhz bu tarazlığı tapır."}{" "}
            Hər təlim dəstində {N} nöqtə, statistika {SAMPLES} dəst üzrə hesablanıb.
          </LiveRegion>
        </>
      }
    />
  );
}
