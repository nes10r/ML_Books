"use client";

import { RotateCcw } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { ARROWS, GRID, isTerminal, N_STATES, newLearner, qLearningEpisodes, valueIteration, type QLearner } from "@/lib/ml/rl";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

const GAMMA = 0.95;
const ALPHA = 0.1;
const CELL = 72;
const LABELS: Record<string, string> = { S: "Start", H: "Çuxur", G: "Hədəf" };

const greedy = (q: readonly number[]) => q.indexOf(Math.max(...q));
const vmax = (q: readonly number[]) => Math.max(...q);

export default function GridworldQlearningDemo() {
  const [view, setView] = useState<"learned" | "optimal">("learned");
  const [epsilon, setEpsilon] = useState(0.1);
  const [learner, setLearner] = useState<QLearner>(newLearner);
  const optimal = useMemo(() => valueIteration(GAMMA), []);

  const Q = view === "learned" ? learner.Q : optimal;
  const flat = GRID.join("");
  const matches = Array.from({ length: N_STATES }, (_, s) => isTerminal(s) || greedy(learner.Q[s]!) === greedy(optimal[s]!)).filter(Boolean).length;
  const train = (n: number) => setLearner((l) => qLearningEpisodes(l, n, epsilon, ALPHA, GAMMA));
  const visited = learner.Q.some((q) => q.some((v) => v !== 0));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Göstər"
          value={view}
          onChange={setView}
          options={[
            { value: "learned", label: "Q-öyrənmə (təcrübədən)" },
            { value: "optimal", label: "Optimal (dəyər iterasiyası)" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="flex justify-center p-3">
            <svg
              width={4 * CELL}
              height={4 * CELL}
              role="img"
              aria-label={`4×4 buzlu göl. ${view === "learned" ? `Q-öyrənmə, ${learner.episodes} epizod` : "Optimal siyasət"}; başlanğıcın dəyəri ${vmax(Q[0]!).toFixed(3)}.`}
            >
              {Array.from({ length: N_STATES }, (_, s) => {
                const r = Math.floor(s / 4);
                const c = s % 4;
                const ch = flat[s]!;
                const v = vmax(Q[s]!);
                const term = isTerminal(s);
                return (
                  <g key={s} transform={`translate(${c * CELL},${r * CELL})`}>
                    <rect
                      width={CELL - 3}
                      height={CELL - 3}
                      rx={6}
                      fill={ch === "H" ? "var(--surface-muted)" : ch === "G" ? "var(--chart-2)" : "var(--chart-1)"}
                      opacity={ch === "H" ? 1 : ch === "G" ? 0.85 : 0.08 + 0.85 * Math.min(1, v / 0.9)}
                      stroke="var(--border)"
                    />
                    {LABELS[ch] && (
                      <text x={6} y={14} fontSize={10} fill="var(--foreground)">
                        {LABELS[ch]}
                      </text>
                    )}
                    {!term && (
                      <>
                        <text x={(CELL - 3) / 2} y={(CELL - 3) / 2 + 6} textAnchor="middle" fontSize={24} fill="var(--foreground)" opacity={view === "learned" && !Q[s]!.some((x) => x !== 0) ? 0.25 : 1}>
                          {ARROWS[greedy(Q[s]!)]}
                        </text>
                        <text x={(CELL - 3) / 2} y={CELL - 10} textAnchor="middle" fontSize={11} fill="var(--foreground)">
                          {v.toFixed(2)}
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>
        }
        controls={
          <>
            <SliderField label="Kəşfiyyat ε" value={epsilon} min={0} max={1} step={0.05} onChange={setEpsilon} format={(v) => v.toFixed(2)} />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => train(10)}>
                +10 epizod
              </Button>
              <Button size="sm" variant="outline" onClick={() => train(100)}>
                +100
              </Button>
              <Button size="sm" variant="outline" onClick={() => train(1000)}>
                +1000
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setLearner(newLearner())}>
                <RotateCcw /> Sıfırla
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Epizodlar" value={learner.episodes} />
              <Stat label="Təlimdə uğur" value={learner.episodes ? `${((100 * learner.successes) / learner.episodes).toFixed(1)}%` : "—"} />
              <Stat label="V(S): öyrənilən / optimal" value={`${vmax(learner.Q[0]!).toFixed(3)} / ${vmax(optimal[0]!).toFixed(3)}`} />
              <Stat label="Optimalla eyni xana" value={visited ? `${matches}/16` : "—"} tone={matches === 16 ? "good" : "neutral"} />
            </div>
            <LiveRegion>
              Buz sürüşkəndir: agent 80% ehtimalla seçdiyi istiqamətə, 10%+10% isə perpendikulyar istiqamətlərə gedir. Hədəf +1 verir, çuxur epizodu bitirir.
              Xananın rəngi və rəqəmi onun dəyəridir (max Q), ox isə acgöz hərəkətdir. Q-öyrənmə modeli bilmir — yalnız təcrübədən öyrənir və bir neçə min epizoddan
              sonra dəyər iterasiyasının nəticəsinə yaxınlaşır. ε = 0 olduqda agent ilk tapdığı yoldan ayrılmır; çox böyük ε isə təlimdə uğuru azaldır. Bəzi xanalarda
              optimal hərəkət qəribə görünə bilər (məs. divara doğru): sürüşmə riskini azaltmaq üçün agent çuxurdan “uzaq” istiqaməti seçir.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
