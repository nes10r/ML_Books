"use client";

import { RotateCcw, SkipForward, StepForward } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { generateToy, perceptronPredict, perceptronUpdate, type Perceptron } from "@/lib/ml/neural";
import { createRng, randomNormal } from "@/lib/ml/random";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { Marker, Plot } from "./plot";

type DataKind = "separable" | "xor";
const DOMAIN = [-2, 2] as const;
const MAX_EPOCHS = 25;

function separableData() {
  const rng = createRng(12);
  const X: number[][] = [];
  const y: number[] = [];
  for (let i = 0; i < 40; i++) {
    const label = i % 2;
    X.push([randomNormal(rng, label ? 0.8 : -0.8, 0.4), randomNormal(rng, label ? 0.5 : -0.6, 0.4)]);
    y.push(label);
  }
  return { X, y };
}

interface State {
  p: Perceptron;
  next: number;
  epoch: number;
  updates: number;
  epochUpdates: number;
  converged: boolean;
  last: number | null;
}

const INITIAL: State = { p: { w: [0.2, -1], b: 0.3 }, next: 0, epoch: 0, updates: 0, epochUpdates: 0, converged: false, last: null };

export default function PerceptronDemo() {
  const [kind, setKind] = useState<DataKind>("separable");
  const [eta, setEta] = useState(0.5);
  const [state, setState] = useState<State>(INITIAL);
  const data = useMemo(() => (kind === "separable" ? separableData() : generateToy("xor", 40, 0.08, 4)), [kind]);
  const n = data.X.length;
  const stuck = !state.converged && state.epoch >= MAX_EPOCHS;

  const stepOnce = (s: State): State => {
    if (s.converged || s.epoch >= MAX_EPOCHS) return s;
    const i = s.next;
    const r = perceptronUpdate(s.p, data.X[i]!, data.y[i]!, eta);
    const epochUpdates = s.epochUpdates + (r.updated ? 1 : 0);
    const endOfEpoch = i === n - 1;
    return {
      p: r.model,
      next: endOfEpoch ? 0 : i + 1,
      epoch: endOfEpoch ? s.epoch + 1 : s.epoch,
      updates: s.updates + (r.updated ? 1 : 0),
      epochUpdates: endOfEpoch ? 0 : epochUpdates,
      converged: endOfEpoch && epochUpdates === 0,
      last: i,
    };
  };

  const runEpoch = () =>
    setState((s) => {
      let cur = stepOnce(s);
      while (cur.next !== 0 && !cur.converged && cur.epoch < MAX_EPOCHS) cur = stepOnce(cur);
      return cur;
    });

  const reset = (k = kind) => {
    setKind(k);
    setState(INITIAL);
  };

  const errors = data.X.filter((x, i) => perceptronPredict(state.p, x) !== data.y[i]).length;
  const { w, b } = state.p;
  // decision line w0·x + w1·y + b = 0, clipped to the plot
  const line = useMemo(() => {
    if (Math.abs(w[1]) > 1e-9) return [DOMAIN[0], DOMAIN[1]].map((x) => ({ x, y: -(w[0] * x + b) / w[1] }));
    if (Math.abs(w[0]) > 1e-9) return [DOMAIN[0], DOMAIN[1]].map((y) => ({ x: -b / w[0], y }));
    return null;
  }, [w, b]);

  const status = state.converged ? "Yığıldı" : stuck ? "Yığılmır" : "Davam edir";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Məlumat"
          value={kind}
          onChange={(v) => reset(v)}
          options={[
            { value: "separable", label: "Xətti ayrılan" },
            { value: "xor", label: "XOR" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <Plot
            height={380}
            xDomain={DOMAIN}
            yDomain={DOMAIN}
            xLabel="x₁"
            yLabel="x₂"
            formatX={(v) => v.toFixed(0)}
            formatY={(v) => v.toFixed(0)}
            ariaLabel={`Perseptronun qərar xətti. ${errors} nöqtə səhv təsnif olunub, ${state.epoch} dövr keçib.`}
          >
            {(s) => (
              <g>
                {line && (
                  <line
                    clipPath={`url(#${s.clipId})`}
                    x1={s.x(line[0]!.x)}
                    y1={s.y(line[0]!.y)}
                    x2={s.x(line[1]!.x)}
                    y2={s.y(line[1]!.y)}
                    stroke="var(--foreground)"
                    strokeWidth={2.2}
                  />
                )}
                {data.X.map(([a, c], i) => {
                  const wrong = perceptronPredict(state.p, data.X[i]!) !== data.y[i];
                  return (
                    <g key={i}>
                      <Marker cx={s.x(a!)} cy={s.y(c!)} cls={data.y[i] ? 3 : 0} size={5} />
                      {wrong && <circle cx={s.x(a!)} cy={s.y(c!)} r={9} fill="none" stroke="var(--danger)" strokeWidth={1.6} />}
                      {state.last === i && <circle cx={s.x(a!)} cy={s.y(c!)} r={13} fill="none" stroke="var(--foreground)" strokeDasharray="3 3" />}
                    </g>
                  );
                })}
              </g>
            )}
          </Plot>
        }
        controls={
          <>
            <SliderField label="Öyrənmə sürəti (η)" value={eta} min={0.1} max={2} step={0.1} onChange={setEta} format={(v) => v.toFixed(1)} />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => setState(stepOnce)} disabled={state.converged || stuck}>
                <StepForward /> Bir nümunə
              </Button>
              <Button size="sm" variant="outline" onClick={runEpoch} disabled={state.converged || stuck}>
                <SkipForward /> Bir dövr
              </Button>
              <Button size="sm" variant="ghost" onClick={() => reset()}>
                <RotateCcw /> Sıfırla
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Dövr" value={state.epoch} />
              <Stat label="Yeniləmə" value={state.updates} />
              <Stat label="Səhv təsnif" value={`${errors} / ${n}`} tone={errors === 0 ? "good" : "neutral"} />
              <Stat label="Vəziyyət" value={status} tone={state.converged ? "good" : stuck ? "bad" : "neutral"} />
            </div>
            <p className="font-mono text-xs text-muted-foreground">
              w = ({w[0].toFixed(2)}, {w[1].toFixed(2)}), b = {b.toFixed(2)}
            </p>
            <LiveRegion>
              {stuck
                ? `${MAX_EPOCHS} dövrdən sonra da səhvlər qalır: XOR nöqtələrini heç bir düz xətt ayıra bilməz, ona görə perseptron yığılmır.`
                : state.converged
                  ? "Bütün nöqtələr düzgün təsnif olunub — tam bir dövr ərzində heç bir yeniləmə olmadı. Məlumat xətti ayrılandırsa, perseptron həmişə belə bir xətt tapır."
                  : "Hər səhv təsnif olunmuş nümunə xətti özünə doğru çəkir: w ← w + η(y − ŷ)x. Düzgün təsnif olunan nümunələr heç nəyi dəyişmir."}
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
