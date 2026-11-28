"use client";

import { Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { createRng, randomNormal, randomUniform } from "@/lib/ml/random";
import { fitLinearRegression, type Point } from "@/lib/ml/regression";
import { line, regressionFTest } from "@/lib/ml/statquest";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { Plot } from "./plot";

export function sample(n: number, trueSlope: number, noise: number, seed: number): Point[] {
  const rng = createRng(seed * 101 + n);
  return Array.from({ length: n }, () => {
    const x = randomUniform(rng, 0.5, 9.5);
    return { x, y: 10 + trueSlope * x + randomNormal(rng, 0, noise) };
  });
}

export function analyse(points: Point[]) {
  const m = fitLinearRegression(points);
  return { model: m, ...regressionFTest(points, line(m.intercept, m.slope)) };
}

export default function SqRegressionSignificanceDemo() {
  const [n, setN] = useState(3);
  const [trueSlope, setTrueSlope] = useState(0.5);
  const [noise, setNoise] = useState(3);
  const [seed, setSeed] = useState(1);
  const pts = useMemo(() => sample(n, trueSlope, noise, seed), [n, trueSlope, noise, seed]);
  const res = analyse(pts);
  // How often would p < 0.05 with these settings? 200 fresh samples.
  const power = useMemo(() => {
    let hits = 0;
    for (let s = 0; s < 200; s++) if (analyse(sample(n, trueSlope, noise, 5000 + s)).p < 0.05) hits++;
    return hits / 200;
  }, [n, trueSlope, noise]);
  const f = line(res.model.intercept, res.model.slope);

  return (
    <DemoLayout
      plot={
        <Plot height={340} xDomain={[0, 10]} yDomain={[-5, 35]} xLabel="x" yLabel="y" ariaLabel={`${n} nöqtə: R² ${res.r2.toFixed(2)}, p ${res.p.toFixed(3)}`}>
          {(s) => (
            <g>
              <g clipPath={`url(#${s.clipId})`}>
                <line x1={s.x(0)} y1={s.y(10)} x2={s.x(10)} y2={s.y(10 + trueSlope * 10)} stroke="var(--muted-foreground)" strokeDasharray="5 4" />
                <line x1={s.x(0)} y1={s.y(f(0))} x2={s.x(10)} y2={s.y(f(10))} stroke="var(--chart-1)" strokeWidth={2.5} />
              </g>
              {pts.map((p, i) => (
                <circle key={i} cx={s.x(p.x)} cy={s.y(p.y)} r={5} fill="var(--foreground)" />
              ))}
            </g>
          )}
        </Plot>
      }
      controls={
        <>
          <SliderField label="Nöqtə sayı (n)" value={n} min={3} max={60} onChange={setN} />
          <SliderField label="Həqiqi meyl" value={trueSlope} min={0} max={2} step={0.05} onChange={setTrueSlope} format={(v) => v.toFixed(2)} />
          <SliderField label="Küy" value={noise} min={0.5} max={8} step={0.5} onChange={setNoise} format={(v) => v.toFixed(1)} />
          <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
            <Shuffle /> Yeni nümunə
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="R²" value={res.r2.toFixed(3)} />
            <Stat label="F" value={Number.isFinite(res.F) ? res.F.toFixed(2) : "∞"} />
            <Stat label="p-dəyər" value={res.p < 0.001 ? "< 0.001" : res.p.toFixed(3)} tone={res.p < 0.05 ? "good" : "bad"} />
            <Stat label="p < 0.05 tezliyi (200 nümunə)" value={`${(power * 100).toFixed(0)}%`} />
          </div>
          <LiveRegion>
            {n <= 4
              ? "Cəmi bir neçə nöqtə ilə xətt təsadüfən də yaxşı uyğun gələ bilər: R² böyük görünsə də, p-dəyər bunun təsadüf olmadığına zəmanət vermir."
              : res.p < 0.05
                ? `R² = ${res.r2.toFixed(2)} və p = ${res.p < 0.001 ? "< 0.001" : res.p.toFixed(3)}: əlaqə həm görünür, həm də təsadüfə çətin yazıla bilər.`
                : `p = ${res.p.toFixed(3)} ≥ 0.05: bu nümunədə əlaqəni təsadüfdən ayırmaq olmur.`}{" "}
            Qırıq xətt həqiqi əlaqədir, mavi xətt nümunədən öyrənilmiş xətdir.
          </LiveRegion>
        </>
      }
    />
  );
}
