"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { fitPolynomialRidge, predictPolynomial } from "@/lib/ml/regression";
import { FERT } from "@/lib/ml/statquest-data";
import { crossValidate, mse } from "@/lib/ml/statquest";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

type Scheme = "5" | "10" | "loo";
const MAX_DEG = 8;
const fitDeg = (deg: number) => (pts: typeof FERT) => {
  const m = fitPolynomialRidge(pts, deg, 0, { xMin: 0, xMax: 10 });
  return (x: number) => predictPolynomial(m, x);
};

/** Training MSE and CV MSE for degrees 1..MAX_DEG. */
export function cvCurve(scheme: Scheme) {
  const k = scheme === "loo" ? FERT.length : Number(scheme);
  return Array.from({ length: MAX_DEG }, (_, i) => {
    const deg = i + 1;
    return { deg, train: mse(FERT, fitDeg(deg)(FERT)), cv: crossValidate(FERT, k, fitDeg(deg), scheme === "loo" ? 0 : 5).mean };
  });
}

const XS = Array.from({ length: 160 }, (_, i) => 0.2 + (i / 159) * 9.7);

export default function SqCvTuningDemo() {
  const [scheme, setScheme] = useState<Scheme>("5");
  const [deg, setDeg] = useState(2);
  const curve = useMemo(() => cvCurve(scheme), [scheme]);
  const best = curve.reduce((b, r) => (r.cv < b.cv ? r : b));
  const cur = curve[deg - 1]!;
  const fn = useMemo(() => fitDeg(deg)(FERT), [deg]);
  const yMax = Math.min(0.6, Math.max(...curve.map((c) => c.cv)) * 1.1);

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <Plot
            height={240}
            xDomain={[0.5, MAX_DEG + 0.5]}
            yDomain={[0, yMax]}
            xTicks={curve.map((c) => c.deg)}
            xLabel="Polinomun dərəcəsi (hiperparametr)"
            yLabel="MSE"
            formatY={(v) => v.toFixed(2)}
            ariaLabel={`Ən kiçik CV xətası dərəcə ${best.deg}-də: ${best.cv.toFixed(3)}`}
          >
            {(s) => (
              <g>
                <line x1={s.x(deg)} x2={s.x(deg)} y1={s.y(0)} y2={s.y(yMax)} stroke="var(--chart-grid)" strokeWidth={10} opacity={0.6} />
                <g clipPath={`url(#${s.clipId})`}>
                  <path d={linePath(curve.map((c) => ({ x: c.deg, y: c.train })), s)} stroke="var(--chart-2)" strokeWidth={2} fill="none" />
                  <path d={linePath(curve.map((c) => ({ x: c.deg, y: c.cv })), s)} stroke="var(--chart-4)" strokeWidth={2.4} fill="none" />
                  {curve.map((c) => (
                    <g key={c.deg}>
                      <circle cx={s.x(c.deg)} cy={s.y(c.train)} r={3.5} fill="var(--chart-2)" />
                      <circle cx={s.x(c.deg)} cy={s.y(Math.min(c.cv, yMax))} r={c.deg === best.deg ? 6.5 : 4} fill="var(--chart-4)" stroke={c.deg === best.deg ? "var(--foreground)" : "none"} strokeWidth={1.5} />
                    </g>
                  ))}
                </g>
              </g>
            )}
          </Plot>
          <Legend
            items={[
              { label: "Təlim MSE (bütün məlumatda)", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-2)" strokeWidth={2} /> },
              { label: "Çarpaz yoxlama MSE", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-4)" strokeWidth={2.4} /> },
            ]}
          />
          <Plot height={220} xDomain={[0, 10]} yDomain={[0.5, 5]} xLabel="Gübrə (q)" yLabel="Məhsul (kq)" ariaLabel={`Dərəcə ${deg} ilə bütün məlumata uyğunlaşdırılmış əyri`}>
            {(s) => (
              <g>
                {FERT.map((p, i) => (
                  <circle key={i} cx={s.x(p.x)} cy={s.y(p.y)} r={4} fill="var(--muted-foreground)" opacity={0.7} />
                ))}
                <path d={linePath(XS.map((x) => ({ x, y: fn(x) })), s)} stroke="var(--chart-1)" strokeWidth={2.4} fill="none" clipPath={`url(#${s.clipId})`} />
              </g>
            )}
          </Plot>
        </div>
      }
      controls={
        <>
          <SegmentedControl<Scheme>
            label="Çarpaz yoxlama sxemi"
            value={scheme}
            onChange={setScheme}
            options={[
              { value: "5", label: "5-qat" },
              { value: "10", label: "10-qat" },
              { value: "loo", label: "LOO" },
            ]}
          />
          <SliderField label="Baxılan dərəcə" value={deg} min={1} max={MAX_DEG} onChange={setDeg} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Təlim MSE" value={cur.train.toFixed(3)} />
            <Stat label="CV MSE" value={cur.cv.toFixed(3)} tone={cur.deg === best.deg ? "good" : "neutral"} />
            <Stat label="CV-nin seçdiyi dərəcə" value={best.deg} tone="good" />
            <Stat label="Ən kiçik CV MSE" value={best.cv.toFixed(3)} />
          </div>
          <LiveRegion>
            Təlim xətası dərəcə artdıqca yalnız azalır, ona görə seçim üçün yararsızdır. Çarpaz yoxlama xətası isə əvvəl azalır, sonra artır — ən kiçik nöqtə (dərəcə {best.deg}) seçdiyimiz hiperparametrdir. Seçimdən sonra son model bütün 24 nöqtədə yenidən öyrədilir (aşağıdakı qrafik).
          </LiveRegion>
        </>
      }
    />
  );
}
