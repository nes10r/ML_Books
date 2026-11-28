"use client";

import { useMemo, useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { fitPolynomialRidge, predictPolynomial } from "@/lib/ml/regression";
import { FERT_TEST, FERT_TRAIN } from "@/lib/ml/statquest-data";
import { ssr } from "@/lib/ml/statquest";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const DOMAIN = { xMin: 0, xMax: 10 };

export function fitDegree(degree: number) {
  const m = fitPolynomialRidge(FERT_TRAIN, degree, 0, DOMAIN);
  const f = (x: number) => predictPolynomial(m, x);
  return { f, train: ssr(FERT_TRAIN, f), test: ssr(FERT_TEST, f) };
}

export default function SqLineVsSquiggleDemo() {
  const [degree, setDegree] = useState(1);
  const [showTest, setShowTest] = useState(true);
  const all = useMemo(() => Array.from({ length: 11 }, (_, i) => fitDegree(i + 1)), []);
  const cur = all[degree - 1]!;
  const curve = useMemo(() => Array.from({ length: 241 }, (_, i) => ({ x: 0.2 + (i / 240) * 9.8, y: cur.f(0.2 + (i / 240) * 9.8) })), [cur]);
  const bestTest = all.reduce((b, r, i) => (r.test < all[b]!.test ? i : b), 0) + 1;
  const name = degree === 1 ? "düz xətt" : degree === 2 ? "yumşaq əyri" : degree >= 9 ? "qıvrım xətt" : `${degree}-ci dərəcəli əyri`;
  const maxBar = Math.max(cur.train, cur.test, 1);

  return (
    <DemoLayout
      plot={
        <div>
          <Plot
            height={340}
            xDomain={[0, 10]}
            yDomain={[0.5, 5.5]}
            xLabel="Gübrə (q / bitki)"
            yLabel="Məhsul (kq)"
            ariaLabel={`${name}: təlim SSR ${cur.train.toFixed(2)}, test SSR ${cur.test.toFixed(2)}`}
          >
            {(s) => (
              <g>
                <g clipPath={`url(#${s.clipId})`}>
                  {showTest &&
                    FERT_TEST.map((p) => (
                      <line key={`r${p.x}`} x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(cur.f(p.x))} stroke="var(--chart-4)" strokeWidth={1.5} opacity={0.8} />
                    ))}
                  <path d={linePath(curve, s)} stroke="var(--chart-1)" strokeWidth={2.5} fill="none" />
                </g>
                {FERT_TRAIN.map((p) => (
                  <circle key={`t${p.x}`} cx={s.x(p.x)} cy={s.y(p.y)} r={5.5} fill="var(--chart-1)" stroke="var(--surface)" strokeWidth={1.5} />
                ))}
                {showTest &&
                  FERT_TEST.map((p) => (
                    <rect key={`v${p.x}`} x={s.x(p.x) - 5} y={s.y(p.y) - 5} width={10} height={10} fill="var(--surface)" stroke="var(--chart-4)" strokeWidth={2} />
                  ))}
              </g>
            )}
          </Plot>
          <Legend
            items={[
              { label: "Təlim nöqtələri (12)", swatch: <circle cx={7} cy={7} r={4.5} fill="var(--chart-1)" /> },
              { label: "Test nöqtələri (12)", swatch: <rect x={2.5} y={2.5} width={9} height={9} fill="var(--surface)" stroke="var(--chart-4)" strokeWidth={2} /> },
              { label: "Test qalıqları", swatch: <line x1={7} y1={0} x2={7} y2={14} stroke="var(--chart-4)" strokeWidth={1.5} /> },
            ]}
          />
        </div>
      }
      controls={
        <>
          <SliderField label="Modelin çevikliyi (dərəcə)" value={degree} min={1} max={11} onChange={setDegree} format={(v) => `${v}`} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={showTest} onChange={(e) => setShowTest(e.target.checked)} className="size-4 accent-[var(--primary)]" />
            Test nöqtələrini göstər
          </label>
          <div className="space-y-2" aria-hidden>
            {[
              { label: "Təlim SSR", v: cur.train, color: "var(--chart-1)" },
              { label: "Test SSR", v: cur.test, color: "var(--chart-4)" },
            ].map((b) => (
              <div key={b.label}>
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{b.label}</span>
                  <span className="font-mono">{b.v.toFixed(2)}</span>
                </div>
                <div className="h-2 rounded bg-surface-muted">
                  <div className="h-2 rounded" style={{ width: `${Math.min(100, (b.v / maxBar) * 100)}%`, background: b.color }} />
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Təlim SSR" value={cur.train.toFixed(2)} />
            <Stat label="Test SSR" value={cur.test.toFixed(2)} tone={degree === bestTest ? "good" : cur.test > all[0]!.test ? "bad" : "neutral"} />
          </div>
          <LiveRegion>
            {degree === 1
              ? "Düz xətt əyilən əlaqəni tuta bilmir: həm təlim, həm test xətası nisbətən böyükdür (yüksək yanlılıq)."
              : degree >= 8
                ? `Qıvrım xətt təlim nöqtələrinə demək olar ki, toxunur (təlim SSR ${cur.train.toFixed(2)}), amma test nöqtələrində çox səhv edir — həddən artıq uyğunlaşma.`
                : `Dərəcə ${degree}: təlim xətası dərəcə artdıqca həmişə azalır, test xətası isə ən kiçik qiymətini dərəcə ${bestTest}-də alır.`}
          </LiveRegion>
        </>
      }
    />
  );
}
