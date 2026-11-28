"use client";

import { Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { createRng, randomNormal, randomUniform } from "@/lib/ml/random";
import { fitLinearRegression, type Point } from "@/lib/ml/regression";
import { line, meanOf, rSquared, ssMean, ssr, type Predictor } from "@/lib/ml/statquest";
import { LiveRegion, Stat } from "./demo-ui";
import { Plot, type Scales } from "./plot";

const N = 12;

export function makeData(trueSlope: number, noise: number, seed: number): Point[] {
  const rng = createRng(seed);
  return Array.from({ length: N }, () => {
    const x = randomUniform(rng, 0.5, 9.5);
    return { x, y: 4 + trueSlope * x + randomNormal(rng, 0, noise) };
  });
}

function Panel({ data, f, title, color, yDomain }: { data: Point[]; f: Predictor; title: string; color: string; yDomain: [number, number] }) {
  return (
    <figure className="min-w-0 space-y-1">
      <figcaption className="text-center text-sm font-medium">{title}</figcaption>
      <Plot height={260} width={360} xDomain={[0, 10]} yDomain={yDomain} ariaLabel={`${title}: kvadratların cəmi ${ssr(data, f).toFixed(1)}`}>
        {(s: Scales) => (
          <g>
            <g clipPath={`url(#${s.clipId})`}>
              {data.map((p, i) => {
                const r = p.y - f(p.x);
                const side = Math.abs(s.y(p.y) - s.y(p.y - r));
                return <rect key={i} x={s.x(p.x)} y={Math.min(s.y(p.y), s.y(p.y - r))} width={side} height={side} fill={color} opacity={0.18} stroke={color} strokeWidth={0.6} />;
              })}
              <line x1={s.x(0)} y1={s.y(f(0))} x2={s.x(10)} y2={s.y(f(10))} stroke={color} strokeWidth={2.4} />
            </g>
            {data.map((p, i) => (
              <circle key={i} cx={s.x(p.x)} cy={s.y(p.y)} r={4.5} fill="var(--foreground)" />
            ))}
          </g>
        )}
      </Plot>
    </figure>
  );
}

export default function SqRSquaredDemo() {
  const [trueSlope, setTrueSlope] = useState(1);
  const [noise, setNoise] = useState(2);
  const [seed, setSeed] = useState(3);
  const data = useMemo(() => makeData(trueSlope, noise, seed), [trueSlope, noise, seed]);
  const m = fitLinearRegression(data);
  const fit = line(m.intercept, m.slope);
  const avg = meanOf(data.map((p) => p.y));
  const ssm = ssMean(data);
  const ssf = ssr(data, fit);
  const r2 = rSquared(data, fit);
  const ys = data.map((p) => p.y);
  const yDomain: [number, number] = [Math.min(...ys) - 3, Math.max(...ys) + 3];

  return (
    <div className="space-y-4 p-3 sm:p-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <Panel data={data} f={() => avg} title="Model yoxdur: orta xətt" color="var(--chart-4)" yDomain={yDomain} />
        <Panel data={data} f={fit} title="Ən kiçik kvadratlar xətti" color="var(--chart-1)" yDomain={yDomain} />
      </div>
      <div className="space-y-1.5" role="img" aria-label={`R² = ${r2.toFixed(3)}: orta xəttin kvadratlarının ${(r2 * 100).toFixed(0)}%-i xətt ilə izah olunur`}>
        <div className="flex h-7 overflow-hidden rounded-md border text-[11px] font-medium text-white">
          <div className="flex items-center justify-center bg-[var(--chart-2)]" style={{ width: `${Math.max(0, r2) * 100}%` }}>
            {r2 > 0.12 && "xətt ilə izah olunan"}
          </div>
          <div className="flex flex-1 items-center justify-center bg-[var(--chart-1)]">{r2 < 0.88 && "qalan (SSR)"}</div>
        </div>
        <p className="text-xs text-muted-foreground">Bütün zolaq = orta xəttin kvadratlarının cəmi. Yaşıl hissə = xəttə keçəndə “yox olan” kvadratlar.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
        <div className="space-y-4">
          <SliderField label="Əlaqənin gücü (həqiqi meyl)" value={trueSlope} min={0} max={2} step={0.05} onChange={setTrueSlope} format={(v) => v.toFixed(2)} />
          <SliderField label="Küy (səpələnmə)" value={noise} min={0.3} max={6} step={0.1} onChange={setNoise} format={(v) => v.toFixed(1)} />
          <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
            <Shuffle /> Yeni nöqtələr
          </Button>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <Stat label="SS(orta)" value={ssm.toFixed(1)} />
            <Stat label="SS(xətt)" value={ssf.toFixed(1)} />
            <Stat label="R²" value={r2.toFixed(3)} tone={r2 > 0.7 ? "good" : "neutral"} />
          </div>
          <LiveRegion>
            R² = (SS(orta) − SS(xətt)) / SS(orta) = ({ssm.toFixed(1)} − {ssf.toFixed(1)}) / {ssm.toFixed(1)} = {r2.toFixed(3)}. Yəni bal dəyişkənliyinin {(r2 * 100).toFixed(0)}%-i x ilə izah olunur.
            {trueSlope === 0 && " Həqiqi əlaqə yoxdur, amma R² yenə də sıfırdan bir az böyükdür: az nöqtədə təsadüf də “əlaqə” kimi görünə bilər."}
          </LiveRegion>
        </div>
      </div>
    </div>
  );
}
