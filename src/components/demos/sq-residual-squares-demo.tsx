"use client";

import { Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { fitLinearRegression } from "@/lib/ml/regression";
import { STUDY } from "@/lib/ml/statquest-data";
import { line, mse, residualsOf, ssr } from "@/lib/ml/statquest";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { Plot } from "./plot";

const best = fitLinearRegression(STUDY);
const BEST_SSR = ssr(STUDY, line(best.intercept, best.slope));

export default function SqResidualSquaresDemo() {
  const [intercept, setIntercept] = useState(45);
  const [slope, setSlope] = useState(4);
  const [squares, setSquares] = useState(true);
  const f = line(intercept, slope);
  const res = residualsOf(STUDY, f);
  const total = ssr(STUDY, f);

  return (
    <DemoLayout
      plot={
        <div>
          <Plot height={360} xDomain={[0, 6]} yDomain={[10, 110]} xLabel="Dərs saatı" yLabel="İmtahan balı" ariaLabel={`Xətt: bal = ${intercept} + ${slope} × saat. SSR ${total.toFixed(0)}`}>
            {(s) => (
              <g>
                <g clipPath={`url(#${s.clipId})`}>
                  {squares &&
                    STUDY.map((p, i) => {
                      const r = res[i]!;
                      const side = Math.abs(s.y(p.y) - s.y(p.y - r));
                      const top = Math.min(s.y(p.y), s.y(p.y - r));
                      return <rect key={`sq${i}`} x={s.x(p.x)} y={top} width={side} height={side} fill={r > 0 ? "var(--chart-2)" : "var(--chart-4)"} opacity={0.18} stroke={r > 0 ? "var(--chart-2)" : "var(--chart-4)"} strokeWidth={0.8} />;
                    })}
                  <line x1={s.x(0)} y1={s.y(f(0))} x2={s.x(6)} y2={s.y(f(6))} stroke="var(--chart-1)" strokeWidth={2.5} />
                  {STUDY.map((p, i) => (
                    <line key={`r${i}`} x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(f(p.x))} stroke={res[i]! > 0 ? "var(--chart-2)" : "var(--chart-4)"} strokeWidth={2} />
                  ))}
                </g>
                {STUDY.map((p) => (
                  <circle key={p.x} cx={s.x(p.x)} cy={s.y(p.y)} r={5.5} fill="var(--foreground)" stroke="var(--surface)" strokeWidth={1.5} />
                ))}
              </g>
            )}
          </Plot>
          <Legend
            items={[
              { label: "Müsbət qalıq (nöqtə xəttdən yuxarı)", swatch: <rect x={2} y={2} width={10} height={10} fill="var(--chart-2)" opacity={0.5} /> },
              { label: "Mənfi qalıq (nöqtə xəttdən aşağı)", swatch: <rect x={2} y={2} width={10} height={10} fill="var(--chart-4)" opacity={0.5} /> },
            ]}
          />
        </div>
      }
      controls={
        <>
          <SliderField label="Kəsişmə (intercept)" value={intercept} min={0} max={80} step={0.5} onChange={setIntercept} format={(v) => v.toFixed(1)} />
          <SliderField label="Meyl (slope)" value={slope} min={-5} max={20} step={0.1} onChange={setSlope} format={(v) => v.toFixed(1)} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={squares} onChange={(e) => setSquares(e.target.checked)} className="size-4 accent-[var(--primary)]" />
            Qalıqların kvadratlarını çək
          </label>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant="soft" onClick={() => { setIntercept(Math.round(best.intercept * 2) / 2); setSlope(Math.round(best.slope * 10) / 10); }}>
              <Sparkles /> Ən yaxşı xətt
            </Button>
            <Button size="sm" variant="outline" onClick={() => { setIntercept(57.8); setSlope(0); }}>
              Orta xətt
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="SSR (kvadratların cəmi)" value={total.toFixed(1)} tone={total < BEST_SSR * 1.02 ? "good" : "neutral"} />
            <Stat label="MSE = SSR / 10" value={mse(STUDY, f).toFixed(1)} />
            <Stat label="Qalıqların cəmi" value={res.reduce((a, r) => a + r, 0).toFixed(1)} />
            <Stat label="Mümkün ən kiçik SSR" value={BEST_SSR.toFixed(1)} />
          </div>
          <LiveRegion>
            Hər şaquli xətt bir qalıqdır: müşahidə − proqnoz. Kvadratlar onların kvadratını göstərir — böyük səhv kvadratik böyüyür. Xətti elə tənzimləyin ki, kvadratların ümumi sahəsi (SSR) ən kiçik olsun. Diqqət: qalıqların sadə cəmi sıfır ola bilər, halbuki xətt pisdir — ona görə kvadratlar götürülür.
          </LiveRegion>
        </>
      }
    />
  );
}
