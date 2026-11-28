"use client";

import { useMemo, useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { GD3 } from "@/lib/ml/statquest-data";
import { gradientDescent, line, ssr } from "@/lib/ml/statquest";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const B: [number, number] = [-4, 6];
const M: [number, number] = [-1, 5];
const CELLS = 44;

export function twoParamPath(start: { intercept: number; slope: number }, lr: number) {
  return gradientDescent(GD3, start, lr, { maxSteps: 3000, minStep: 1e-4 });
}

const grid = (() => {
  const out: { b: number; m: number; v: number }[] = [];
  for (let i = 0; i < CELLS; i++)
    for (let j = 0; j < CELLS; j++) {
      const b = B[0] + ((i + 0.5) / CELLS) * (B[1] - B[0]);
      const m = M[0] + ((j + 0.5) / CELLS) * (M[1] - M[0]);
      out.push({ b, m, v: ssr(GD3, line(b, m)) });
    }
  return out;
})();
const LOG_MIN = Math.log(Math.min(...grid.map((g) => g.v)));
const LOG_MAX = Math.log(Math.max(...grid.map((g) => g.v)));

export default function SqGdTwoParamsDemo() {
  const [lr, setLr] = useState(0.03);
  const [start, setStart] = useState({ intercept: -3, slope: 4.5 });
  const path = useMemo(() => twoParamPath(start, lr), [start, lr]);
  const last = path.at(-1)!;
  const diverged = !Number.isFinite(last.ssr) || last.ssr > path[0]!.ssr;
  const shown = path.filter((_, i) => i < 400);
  const cw = (B[1] - B[0]) / CELLS;
  const ch = (M[1] - M[0]) / CELLS;

  return (
    <DemoLayout
      plot={
        <div>
          <Plot
            height={380}
            xDomain={B}
            yDomain={M}
            xLabel="Kəsişmə"
            yLabel="Meyl"
            onDataClick={(p) => setStart({ intercept: Math.round(p.x * 10) / 10, slope: Math.round(p.y * 10) / 10 })}
            ariaLabel={`SSR səthi; başlanğıc (${start.intercept}, ${start.slope}); ${path.length - 1} addım`}
          >
            {(s) => (
              <g>
                <g clipPath={`url(#${s.clipId})`}>
                  {grid.map((g, k) => (
                    <rect
                      key={k}
                      x={s.x(g.b - cw / 2)}
                      y={s.y(g.m + ch / 2)}
                      width={s.x(cw) - s.x(0) + 0.5}
                      height={s.y(0) - s.y(ch) + 0.5}
                      fill="var(--chart-1)"
                      opacity={0.06 + 0.8 * ((Math.log(g.v) - LOG_MIN) / (LOG_MAX - LOG_MIN))}
                    />
                  ))}
                  <path d={linePath(shown.map((p) => ({ x: p.intercept, y: p.slope })), s)} stroke="var(--chart-3)" strokeWidth={2} fill="none" />
                  {shown.map((p, i) => (i % 5 === 0 || i < 10 ? <circle key={i} cx={s.x(p.intercept)} cy={s.y(p.slope)} r={2.6} fill="var(--chart-3)" /> : null))}
                </g>
                <circle cx={s.x(1)} cy={s.y(2.5)} r={7} fill="none" stroke="var(--foreground)" strokeWidth={2} />
                <circle cx={s.x(start.intercept)} cy={s.y(start.slope)} r={6} fill="var(--chart-4)" stroke="var(--surface)" strokeWidth={2} />
              </g>
            )}
          </Plot>
          <Legend
            items={[
              { label: "Tünd = böyük SSR, açıq = kiçik SSR", swatch: <rect x={2} y={2} width={10} height={10} fill="var(--chart-1)" opacity={0.6} /> },
              { label: "Başlanğıc (qrafikə klikləyib dəyişin)", swatch: <circle cx={7} cy={7} r={4.5} fill="var(--chart-4)" /> },
              { label: "Minimum (1, 2.5)", swatch: <circle cx={7} cy={7} r={4.5} fill="none" stroke="var(--foreground)" strokeWidth={1.5} /> },
            ]}
          />
        </div>
      }
      controls={
        <>
          <SliderField label="Öyrənmə sürəti" value={lr} min={0.005} max={0.07} step={0.005} onChange={setLr} format={(v) => v.toFixed(3)} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Addım sayı" value={path.length - 1} />
            <Stat label="Son SSR" value={Number.isFinite(last.ssr) ? last.ssr.toFixed(3) : "∞"} tone={diverged ? "bad" : "good"} />
            <Stat label="Kəsişmə" value={Number.isFinite(last.intercept) ? last.intercept.toFixed(3) : "—"} />
            <Stat label="Meyl" value={Number.isFinite(last.slope) ? last.slope.toFixed(3) : "—"} />
          </div>
          <LiveRegion>
            {diverged
              ? "Sürət çox böyükdür: yol vadinin divarları arasında getdikcə böyüyən zıqzaqla “sıçrayır” və dağılır."
              : path.length - 1 >= 3000
                ? "Sürət çox kiçikdir: 3000 addım da minimuma çatmaq üçün kifayət etmədi."
                : `Hər addımda hər iki parametr eyni anda öz törəməsinə görə yenilənir. Səth uzunsov vadi şəklindədir: əvvəl sürətlə vadinin dibinə enirik, sonra dibi boyunca yavaş-yavaş minimuma doğru gedirik (${path.length - 1} addım).`}
          </LiveRegion>
        </>
      }
    />
  );
}
