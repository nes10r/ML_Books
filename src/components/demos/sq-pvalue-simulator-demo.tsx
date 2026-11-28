"use client";

import { FlaskConical, RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { createRng, randomNormal } from "@/lib/ml/random";
import { meanOf, tTest } from "@/lib/ml/statquest";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { Plot } from "./plot";

const SD = 0.8;
const BASE = 5;

/** One simulated experiment: n plants per fertilizer, B's true mean is BASE + effect. */
export function experiment(i: number, n: number, effect: number) {
  const rng = createRng(1000 + i * 7919 + n * 31);
  const a = Array.from({ length: n }, () => randomNormal(rng, BASE, SD));
  const b = Array.from({ length: n }, () => randomNormal(rng, BASE + effect, SD));
  return { a, b, ...tTest(a, b) };
}

export default function SqPvalueSimulatorDemo() {
  const [n, setN] = useState(8);
  const [effect, setEffect] = useState(0);
  const [count, setCount] = useState(1);
  const runs = useMemo(() => Array.from({ length: count }, (_, i) => experiment(i, n, effect)), [count, n, effect]);
  const cur = runs.at(-1)!;
  const sig = runs.filter((r) => r.p < 0.05).length;
  const bins = Array.from({ length: 20 }, (_, i) => runs.filter((r) => r.p >= i * 0.05 && (r.p < (i + 1) * 0.05 || (i === 19 && r.p <= 1))).length);
  const binMax = Math.max(...bins, 1);
  const reset = (fn: () => void) => {
    fn();
    setCount(1);
  };

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <Plot height={170} xDomain={[2, 9]} yDomain={[0, 3]} yTicks={[]} xLabel="Bir bitkinin məhsulu (kq)" ariaLabel={`Son təcrübə: A ortası ${meanOf(cur.a).toFixed(2)}, B ortası ${meanOf(cur.b).toFixed(2)}, p = ${cur.p.toFixed(3)}`}>
            {(s) => (
              <g>
                {[
                  { vals: cur.a, row: 2, color: "var(--chart-1)", label: "A" },
                  { vals: cur.b, row: 1, color: "var(--chart-2)", label: "B" },
                ].map((g) => (
                  <g key={g.label}>
                    <text x={s.x(2) + 6} y={s.y(g.row) + 4} fontSize={12} fill="var(--muted-foreground)">
                      {g.label}
                    </text>
                    {g.vals.map((v, i) => (
                      <circle key={i} cx={s.x(v)} cy={s.y(g.row) + ((i % 3) - 1) * 6} r={4.5} fill={g.color} opacity={0.75} />
                    ))}
                    <line x1={s.x(meanOf(g.vals))} x2={s.x(meanOf(g.vals))} y1={s.y(g.row) - 18} y2={s.y(g.row) + 18} stroke={g.color} strokeWidth={3} />
                  </g>
                ))}
              </g>
            )}
          </Plot>
          <Plot
            height={220}
            xDomain={[0, 1]}
            yDomain={[0, binMax * 1.1]}
            xLabel="p-dəyər"
            yLabel="Təcrübə sayı"
            formatX={(v) => v.toFixed(1)}
            formatY={(v) => v.toFixed(0)}
            ariaLabel={`${runs.length} təcrübədən ${sig}-də p < 0.05`}
          >
            {(s) => (
              <g>
                {bins.map((c, i) => (
                  <rect key={i} x={s.x(i * 0.05) + 1} width={s.x(0.05) - s.x(0) - 2} y={s.y(c)} height={s.y(0) - s.y(c)} fill={i === 0 ? "var(--chart-4)" : "var(--chart-grid)"} />
                ))}
                <line x1={s.x(cur.p)} x2={s.x(cur.p)} y1={s.y(0)} y2={s.y(binMax * 1.1)} stroke="var(--foreground)" strokeDasharray="3 3" />
              </g>
            )}
          </Plot>
          <Legend
            items={[
              { label: "p < 0.05 (“statistik əhəmiyyətli”)", swatch: <rect x={2} y={2} width={10} height={10} fill="var(--chart-4)" /> },
              { label: "Son təcrübənin p-dəyəri", swatch: <line x1={7} y1={0} x2={7} y2={14} stroke="var(--foreground)" strokeDasharray="3 2" /> },
            ]}
          />
        </div>
      }
      controls={
        <>
          <SliderField label="Hər qrupda bitki sayı" value={n} min={3} max={40} onChange={(v) => reset(() => setN(v))} />
          <SliderField label="B gübrəsinin həqiqi üstünlüyü" value={effect} min={0} max={1.5} step={0.05} onChange={(v) => reset(() => setEffect(v))} format={(v) => `${v.toFixed(2)} kq`} />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setCount((c) => c + 1)}>
              <FlaskConical /> 1 təcrübə
            </Button>
            <Button size="sm" variant="outline" onClick={() => setCount((c) => c + 100)}>
              +100
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setCount(1)}>
              <RotateCcw /> Sıfırla
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Son təcrübə: p" value={cur.p < 0.001 ? "< 0.001" : cur.p.toFixed(3)} tone={cur.p < 0.05 ? "good" : "neutral"} />
            <Stat label="Ortalar fərqi" value={`${cur.diff.toFixed(2)} kq`} />
            <Stat label="Təcrübə sayı" value={runs.length} />
            <Stat label="p < 0.05 payı" value={`${((sig / runs.length) * 100).toFixed(1)}%`} />
          </div>
          <LiveRegion>
            {effect === 0
              ? `Gübrələr eynidir, yəni fərq yalnız təsadüfdür. Buna baxmayaraq, təcrübələrin təxminən 5%-i p < 0.05 verir — bunlar yalançı müsbətlərdir. Hazırda: ${((sig / runs.length) * 100).toFixed(1)}%.`
              : `Həqiqi fərq ${effect.toFixed(2)} kq. p < 0.05 olan təcrübələrin payı testin bu fərqi “tutma” gücüdür: ${((sig / runs.length) * 100).toFixed(1)}%. Bitki sayını artırıb gücün necə dəyişdiyinə baxın.`}
          </LiveRegion>
        </>
      }
    />
  );
}
