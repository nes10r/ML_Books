"use client";

import { useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { fitLinearRegression } from "@/lib/ml/regression";
import { STUDY } from "@/lib/ml/statquest-data";
import { line, meanOf, ssr } from "@/lib/ml/statquest";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const MX = meanOf(STUDY.map((p) => p.x));
const MY = meanOf(STUDY.map((p) => p.y));
const best = fitLinearRegression(STUDY);
/** Every least-squares line passes through (x̄, ȳ); for a given slope, this intercept minimises SSR. */
export const lineThroughMean = (slope: number) => line(MY - slope * MX, slope);
export const ssrAtSlope = (slope: number) => ssr(STUDY, lineThroughMean(slope));
const SLOPES = Array.from({ length: 181 }, (_, i) => i * 0.1);
const SSR_MAX = Math.max(...SLOPES.map(ssrAtSlope));

export default function SqSsrLandscapeDemo() {
  const [slope, setSlope] = useState(3);
  const f = lineThroughMean(slope);
  const cur = ssrAtSlope(slope);
  const h = 1e-3;
  const deriv = (ssrAtSlope(slope + h) - ssrAtSlope(slope - h)) / (2 * h);

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <Plot height={260} xDomain={[0, 6]} yDomain={[10, 110]} xLabel="Dərs saatı" yLabel="Bal" ariaLabel={`Meyl ${slope.toFixed(1)} olan xətt; SSR ${cur.toFixed(0)}`}>
            {(s) => (
              <g>
                <g clipPath={`url(#${s.clipId})`}>
                  {STUDY.map((p) => (
                    <line key={`r${p.x}`} x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(f(p.x))} stroke="var(--chart-4)" strokeWidth={1.5} />
                  ))}
                  <line x1={s.x(0)} y1={s.y(f(0))} x2={s.x(6)} y2={s.y(f(6))} stroke="var(--chart-1)" strokeWidth={2.5} />
                </g>
                {STUDY.map((p) => (
                  <circle key={p.x} cx={s.x(p.x)} cy={s.y(p.y)} r={5} fill="var(--foreground)" />
                ))}
                <circle cx={s.x(MX)} cy={s.y(MY)} r={6} fill="none" stroke="var(--chart-3)" strokeWidth={2.5} />
                <text x={s.x(MX) + 9} y={s.y(MY) + 16} fontSize={11} fill="var(--chart-3)">
                  (x̄, ȳ)
                </text>
              </g>
            )}
          </Plot>
          <Plot
            height={230}
            xDomain={[0, 18]}
            yDomain={[0, SSR_MAX * 1.05]}
            xLabel="Meyl"
            yLabel="SSR"
            formatY={(v) => v.toFixed(0)}
            ariaLabel={`SSR meylin funksiyası kimi; minimum meyl ${best.slope.toFixed(2)}-də`}
          >
            {(s) => (
              <g>
                <path d={linePath(SLOPES.map((m) => ({ x: m, y: ssrAtSlope(m) })), s)} stroke="var(--chart-1)" strokeWidth={2.4} fill="none" />
                <line x1={s.x(best.slope)} x2={s.x(best.slope)} y1={s.y(0)} y2={s.y(SSR_MAX)} stroke="var(--chart-2)" strokeDasharray="4 4" />
                <g clipPath={`url(#${s.clipId})`}>
                  <line x1={s.x(slope - 2)} y1={s.y(cur - 2 * deriv)} x2={s.x(slope + 2)} y2={s.y(cur + 2 * deriv)} stroke="var(--chart-3)" strokeWidth={2} />
                </g>
                <circle cx={s.x(slope)} cy={s.y(cur)} r={6.5} fill="var(--chart-3)" stroke="var(--surface)" strokeWidth={2} />
              </g>
            )}
          </Plot>
        </div>
      }
      controls={
        <>
          <SliderField label="Xəttin meyli" value={slope} min={0} max={18} step={0.1} onChange={setSlope} format={(v) => v.toFixed(1)} />
          <div className="grid grid-cols-1 gap-2">
            <Stat label="SSR" value={cur.toFixed(1)} tone={Math.abs(slope - best.slope) < 0.15 ? "good" : "neutral"} />
            <Stat label="Əyrinin bu nöqtədəki meyli (törəmə)" value={deriv.toFixed(1)} />
            <Stat label="Ən kiçik kvadratlar həlli" value={`meyl ${best.slope.toFixed(2)}, kəsişmə ${best.intercept.toFixed(2)}`} />
          </div>
          <LiveRegion>
            Xətt həmişə (x̄, ȳ) = ({MX.toFixed(2)}, {MY.toFixed(1)}) nöqtəsindən keçir və onun ətrafında fırlanır. Aşağıdakı əyri hər meyl üçün SSR-i göstərir. Ən yaxşı meyl əyrinin dibidir — orada toxunan xətt üfüqidir, yəni törəmə sıfırdır. {Math.abs(deriv) < 20 ? "Siz dibə çox yaxınsınız!" : deriv > 0 ? "Törəmə müsbətdir: meyli azaldın." : "Törəmə mənfidir: meyli artırın."}
          </LiveRegion>
        </>
      }
    />
  );
}
