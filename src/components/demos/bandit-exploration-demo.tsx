"use client";

import { Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { createRng, randomNormal } from "@/lib/ml/random";
import { runBandit, type BanditStrategy } from "@/lib/ml/rl";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const K = 10;
const STEPS = 1000;
const RUNS = 30;
const STRATS: { id: BanditStrategy; label: string; color: string }[] = [
  { id: "greedy", label: "Acgöz", color: "var(--chart-3)" },
  { id: "epsilon", label: "ε-acgöz", color: "var(--chart-1)" },
  { id: "ucb", label: "UCB", color: "var(--chart-4)" },
];

/** Average of the "optimal action" curves over RUNS independent bandit problems. */
function simulate(strategy: BanditStrategy, epsilon: number, c: number, problemSeed: number) {
  const opt = new Array<number>(STEPS).fill(0);
  let reward = 0;
  for (let r = 0; r < RUNS; r++) {
    const prng = createRng(problemSeed * 1000 + r);
    const means = Array.from({ length: K }, () => randomNormal(prng));
    const res = runBandit(means, strategy, STEPS, epsilon, c, problemSeed * 7919 + r);
    res.optFrac.forEach((v, i) => (opt[i]! += v / RUNS));
    reward += res.avgReward.at(-1)! / RUNS;
  }
  return { opt, reward };
}

export default function BanditExplorationDemo() {
  const [epsilon, setEpsilon] = useState(0.1);
  const [c, setC] = useState(2);
  const [seed, setSeed] = useState(1);
  const results = useMemo(() => STRATS.map((s) => ({ ...s, ...simulate(s.id, epsilon, c, seed) })), [epsilon, c, seed]);

  return (
    <div>
      <DemoLayout
        plot={
          <div className="space-y-2">
            <Plot
              height={320}
              xDomain={[0, STEPS]}
              yDomain={[0, 1]}
              xLabel="Addım (cəhd)"
              yLabel="Optimal qolun seçilmə payı"
              formatX={(v) => v.toFixed(0)}
              formatY={(v) => `${(v * 100).toFixed(0)}%`}
              ariaLabel={results.map((r) => `${r.label}: ${(r.opt.at(-1)! * 100).toFixed(0)}%`).join(", ")}
            >
              {(s) => (
                <g clipPath={`url(#${s.clipId})`}>
                  {results.map((r) => (
                    <path key={r.id} d={linePath(r.opt.filter((_, i) => i % 5 === 0).map((y, i) => ({ x: i * 5 + 1, y })), s)} stroke={r.color} strokeWidth={2.2} fill="none" />
                  ))}
                </g>
              )}
            </Plot>
            <Legend items={results.map((r) => ({ label: r.label, swatch: <line x1={0} y1={7} x2={14} y2={7} stroke={r.color} strokeWidth={2.4} /> }))} />
          </div>
        }
        controls={
          <>
            <SliderField label="ε (ε-acgöz)" value={epsilon} min={0} max={0.5} step={0.01} onChange={setEpsilon} format={(v) => v.toFixed(2)} />
            <SliderField label="c (UCB)" value={c} min={0} max={4} step={0.1} onChange={setC} format={(v) => v.toFixed(1)} />
            <Button size="sm" variant="outline" onClick={() => setSeed((s) => s + 1)}>
              <Shuffle /> Yeni məsələlər
            </Button>
            <div className="grid grid-cols-1 gap-2">
              {results.map((r) => (
                <Stat key={r.id} label={`${r.label}: orta mükafat`} value={`${r.reward.toFixed(3)} · optimal ${(r.opt.at(-1)! * 100).toFixed(0)}%`} />
              ))}
            </div>
            <LiveRegion>
              10 qollu “slot maşını”: hər qolun gizli orta mükafatı var, hər cəhd küylü mükafat verir (σ = 1). Əyrilər {RUNS} təsadüfi məsələ üzrə ortalamadır və
              ilk addımdan bu yana optimal qolun neçə faiz seçildiyini göstərir. Acgöz strategiya ilk “yaxşı görünən” qolda ilişib qalır. ε-acgöz təsadüfi cəhdlərlə
              kəşf edir, lakin həmişə ε payı qədər “israf” edir. UCB qeyri-müəyyənliyi az sınanmış qollara bonus kimi əlavə edir: c·√(ln t / n). c = 0 olduqda UCB (hər
              qolu bir dəfə sınadıqdan sonra) acgöz strategiyaya çevrilir.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
