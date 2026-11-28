"use client";

import { useMemo, useState } from "react";
import { MULTI_HOURS, MULTI_SCORE, MULTI_SHOE, MULTI_SLEEP } from "@/lib/ml/statquest-data";
import { fitOLS, meanOf, predictOLS } from "@/lib/ml/statquest";
import { cn } from "@/lib/utils";
import { LiveRegion, Stat } from "./demo-ui";
import { Plot } from "./plot";

const FEATURES = [
  { id: "hours", label: "Dərs saatı", unit: "saat", values: MULTI_HOURS },
  { id: "sleep", label: "Yuxu saatı", unit: "saat", values: MULTI_SLEEP },
  { id: "shoe", label: "Ayaqqabı ölçüsü", unit: "", values: MULTI_SHOE },
] as const;
type FeatureId = (typeof FEATURES)[number]["id"];
const Y = [...MULTI_SCORE];
const N = Y.length;

/** OLS on the chosen features: coefficients, fitted values, R² and adjusted R². */
export function fitSubset(ids: FeatureId[]) {
  const cols = FEATURES.filter((f) => ids.includes(f.id));
  const X = Y.map((_, i) => cols.map((c) => c.values[i]!));
  const coef = cols.length ? fitOLS(X, Y) : [meanOf(Y)];
  const pred = X.map((row) => (cols.length ? predictOLS(coef, row) : coef[0]!));
  const my = meanOf(Y);
  const ssm = Y.reduce((s, y) => s + (y - my) ** 2, 0);
  const ssf = Y.reduce((s, y, i) => s + (y - pred[i]!) ** 2, 0);
  const r2 = 1 - ssf / ssm;
  const p = cols.length;
  const adj = 1 - ((1 - r2) * (N - 1)) / (N - p - 1);
  return { cols, coef, pred, r2, adj };
}

const SUBSETS: FeatureId[][] = [["hours"], ["sleep"], ["shoe"], ["hours", "sleep"], ["hours", "shoe"], ["sleep", "shoe"], ["hours", "sleep", "shoe"]];

export default function SqMultipleRegressionDemo() {
  const [chosen, setChosen] = useState<FeatureId[]>(["hours"]);
  const res = fitSubset(chosen);
  const table = useMemo(() => SUBSETS.map((ids) => ({ ids, ...fitSubset(ids) })), []);
  const toggle = (id: FeatureId) => setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));
  const eq = `bal ≈ ${res.coef[0]!.toFixed(1)}${res.cols.map((c, i) => ` ${res.coef[i + 1]! >= 0 ? "+" : "−"} ${Math.abs(res.coef[i + 1]!).toFixed(2)}·${c.label.toLowerCase()}`).join("")}`;
  const key = (ids: FeatureId[]) => [...ids].sort().join("+");

  return (
    <div className="grid gap-0 md:grid-cols-[1fr_300px]">
      <div className="min-w-0 space-y-3 p-3 sm:p-4">
        <Plot height={320} xDomain={[35, 95]} yDomain={[35, 95]} xLabel="Proqnoz edilən bal" yLabel="Həqiqi bal" ariaLabel={`Proqnoz və həqiqi bal; R² ${res.r2.toFixed(3)}`}>
          {(s) => (
            <g>
              <line x1={s.x(35)} y1={s.y(35)} x2={s.x(95)} y2={s.y(95)} stroke="var(--muted-foreground)" strokeDasharray="5 4" />
              {Y.map((y, i) => (
                <circle key={i} cx={s.x(res.pred[i]!)} cy={s.y(y)} r={5} fill="var(--chart-1)" opacity={0.8} />
              ))}
            </g>
          )}
        </Plot>
        <p className="px-1 text-xs text-muted-foreground">Mükəmməl modeldə bütün nöqtələr qırıq diaqonalın üstündə olardı. Model yoxdursa (heç bir xüsusiyyət seçilməyib), hamısı bir şaquli xəttə — ortaya düşür.</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <caption className="sr-only">Xüsusiyyət kombinasiyalarına görə R² və düzəldilmiş R²</caption>
            <thead className="text-left text-xs text-muted-foreground">
              <tr>
                <th scope="col" className="py-1.5 pr-3">Xüsusiyyətlər</th>
                <th scope="col" className="py-1.5 pr-3 text-right">R²</th>
                <th scope="col" className="py-1.5 text-right">Düzəldilmiş R²</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {table.map((r) => (
                <tr key={key(r.ids)} className={cn(key(r.ids) === key(chosen) && "bg-primary-soft/60 font-medium")}>
                  <td className="py-1.5 pr-3">{r.cols.map((c) => c.label).join(" + ")}</td>
                  <td className="py-1.5 pr-3 text-right font-mono tabular-nums">{r.r2.toFixed(3)}</td>
                  <td className="py-1.5 text-right font-mono tabular-nums">{r.adj.toFixed(3)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="space-y-5 border-t p-4 md:border-t-0 md:border-l">
        <fieldset className="space-y-2">
          <legend className="mb-1 text-sm font-medium">Modelə daxil olan xüsusiyyətlər</legend>
          {FEATURES.map((f) => (
            <label key={f.id} className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={chosen.includes(f.id)} onChange={() => toggle(f.id)} className="size-4 accent-[var(--primary)]" />
              {f.label}
            </label>
          ))}
        </fieldset>
        <div className="grid grid-cols-2 gap-2">
          <Stat label="R²" value={res.r2.toFixed(3)} />
          <Stat label="Düzəldilmiş R²" value={res.adj.toFixed(3)} />
        </div>
        <p className="rounded-lg bg-surface-muted/70 px-3 py-2 font-mono text-xs leading-relaxed">{eq}</p>
        <LiveRegion>
          {chosen.length === 0
            ? "Heç bir xüsusiyyət yoxdur: model hər kəs üçün orta balı proqnoz edir, R² = 0."
            : chosen.includes("shoe") && chosen.length > 1
              ? "Ayaqqabı ölçüsü əlavə olunanda R² bir az da olsa artır (heç vaxt azalmır!), amma düzəldilmiş R² azalır: lazımsız xüsusiyyət cəzalandırılır."
              : chosen.includes("sleep") && chosen.includes("hours")
                ? "Yuxu saatı tək başına zəif proqnozlaşdırır (R² ≈ 0.07), amma dərs saatı ilə birlikdə izah olunan payı 0.80-dən 0.88-ə qaldırır."
                : "Bir xüsusiyyət əlavə edin və R² ilə düzəldilmiş R²-ın necə dəyişdiyini müqayisə edin."}
        </LiveRegion>
      </div>
    </div>
  );
}
