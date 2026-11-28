"use client";

import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import {
  adamApply,
  batchGradients,
  createAdamState,
  createMLP,
  generateToy,
  meanLoss,
  miniBatches,
  parameterCount,
  predictOutput,
  type Activation,
  type AdamState,
  type MLP,
  type ToyDataset,
} from "@/lib/ml/neural";
import { createRng } from "@/lib/ml/random";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { CLASS_COLORS, linePath, Marker, Plot, type Scales } from "./plot";

const DOMAIN = [-2, 2] as const;
const LRS = [0.001, 0.003, 0.01, 0.03, 0.1, 0.3];
const GRID = 40;
const EPOCHS_PER_TICK = 2;
const MAX_EPOCHS = 400;

interface Config {
  dataset: ToyDataset;
  layers: number;
  neurons: number;
  activation: Activation;
  lrIndex: number;
}

interface Model {
  net: MLP;
  adam: AdamState;
  epoch: number;
  history: { train: number; test: number }[];
}

const deepCopy = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

function build(cfg: Config): Model {
  const sizes = [2, ...Array.from({ length: cfg.layers }, () => cfg.neurons), 1];
  const net = createMLP(sizes, cfg.activation, "sigmoid", 7);
  return { net, adam: createAdamState(net), epoch: 0, history: [] };
}

function Regions({ net, s }: { net: MLP; s: Scales }) {
  const cells = useMemo(() => {
    const out: React.ReactNode[] = [];
    const d = (DOMAIN[1] - DOMAIN[0]) / GRID;
    for (let j = 0; j < GRID; j++)
      for (let i = 0; i < GRID; i++) {
        const p = predictOutput(net, [DOMAIN[0] + (i + 0.5) * d, DOMAIN[0] + (j + 0.5) * d])[0]!;
        out.push(
          <rect key={j * GRID + i} x={i} y={GRID - 1 - j} width={1.03} height={1.03} fill={p >= 0.5 ? CLASS_COLORS[3] : CLASS_COLORS[0]} opacity={0.12 + 0.5 * Math.abs(p - 0.5)} />,
        );
      }
    return out;
  }, [net]);
  const scale = (s.x(DOMAIN[1]) - s.x(DOMAIN[0])) / GRID;
  const scaleY = (s.y(DOMAIN[0]) - s.y(DOMAIN[1])) / GRID;
  return <g transform={`translate(${s.x(DOMAIN[0])} ${s.y(DOMAIN[1])}) scale(${scale} ${scaleY})`}>{cells}</g>;
}

export default function NnPlaygroundDemo() {
  const [cfg, setCfg] = useState<Config>({ dataset: "moons", layers: 1, neurons: 4, activation: "tanh", lrIndex: 4 });
  const [model, setModel] = useState<Model>(() => build(cfg));
  const [running, setRunning] = useState(false);

  const data = useMemo(() => {
    const { X, y } = generateToy(cfg.dataset, 300, cfg.dataset === "spiral" ? 0.08 : 0.15, 3);
    const split = 210;
    return { Xtr: X.slice(0, split), ytr: y.slice(0, split), Xte: X.slice(split), yte: y.slice(split) };
  }, [cfg.dataset]);
  const Ytr = useMemo(() => data.ytr.map((v) => [v]), [data]);
  const Yte = useMemo(() => data.yte.map((v) => [v]), [data]);
  const lr = LRS[cfg.lrIndex]!;

  const update = (patch: Partial<Config>) => {
    const next = { ...cfg, ...patch };
    setCfg(next);
    setModel(build(next));
    setRunning(false);
  };

  const train = (m: Model, epochs: number): Model => {
    if (m.epoch >= MAX_EPOCHS) return m;
    const net = deepCopy(m.net);
    const adam = deepCopy(m.adam);
    const history = [...m.history];
    let epoch = m.epoch;
    for (let e = 0; e < epochs && epoch < MAX_EPOCHS; e++) {
      const rng = createRng(1000 + epoch);
      for (const batch of miniBatches(data.Xtr.length, 16, rng))
        adamApply(net, batchGradients(net, batch.map((i) => data.Xtr[i]!), batch.map((i) => Ytr[i]!)), adam, lr);
      epoch++;
      history.push({ train: meanLoss(net, data.Xtr, Ytr), test: meanLoss(net, data.Xte, Yte) });
    }
    return { net, adam, epoch, history };
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setModel((m) => train(m, EPOCHS_PER_TICK)), 60);
    return () => window.clearInterval(id);
    // train depends only on data/lr which reset the model when changed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, data, lr]);

  const accuracy = (X: number[][], y: number[]) => X.filter((x, i) => (predictOutput(model.net, x)[0]! >= 0.5 ? 1 : 0) === y[i]).length / X.length;
  const trainAcc = accuracy(data.Xtr, data.ytr);
  const testAcc = accuracy(data.Xte, data.yte);
  const last = model.history.at(-1);
  const done = model.epoch >= MAX_EPOCHS;
  const maxLoss = Math.max(0.8, ...model.history.map((h) => Math.max(h.train, h.test)));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Məlumat"
          value={cfg.dataset}
          onChange={(v) => update({ dataset: v })}
          options={[
            { value: "moons", label: "Aylar" },
            { value: "circles", label: "Dairələr" },
            { value: "xor", label: "XOR" },
            { value: "spiral", label: "Spiral" },
          ]}
        />
        <SegmentedControl
          label="Aktivasiya"
          value={cfg.activation}
          onChange={(v) => update({ activation: v })}
          options={[
            { value: "tanh", label: "tanh" },
            { value: "relu", label: "ReLU" },
            { value: "sigmoid", label: "sigmoid" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-3">
            <Plot
              height={360}
              xDomain={DOMAIN}
              yDomain={DOMAIN}
              xLabel="x₁"
              yLabel="x₂"
              formatX={(v) => v.toFixed(0)}
              formatY={(v) => v.toFixed(0)}
              ariaLabel={`Neyron şəbəkənin qərar sahələri, ${model.epoch} dövr. Test dəqiqliyi ${(testAcc * 100).toFixed(0)}%.`}
            >
              {(s) => (
                <g>
                  <Regions net={model.net} s={s} />
                  {data.Xtr.map(([a, b], i) => (
                    <Marker key={i} cx={s.x(a!)} cy={s.y(b!)} cls={data.ytr[i] ? 3 : 0} size={3.5} />
                  ))}
                  {data.Xte.map(([a, b], i) => (
                    <Marker key={`t${i}`} cx={s.x(a!)} cy={s.y(b!)} cls={data.yte[i] ? 3 : 0} size={3.5} filled={false} />
                  ))}
                </g>
              )}
            </Plot>
            <Plot height={150} xDomain={[0, Math.max(20, model.epoch)]} yDomain={[0, maxLoss]} xLabel="Dövr" yLabel="İtki" formatY={(v) => v.toFixed(1)} ariaLabel="Təlim və test itkisinin dövrlərə görə dəyişməsi">
              {(s) => (
                <g>
                  <path d={linePath(model.history.map((h, i) => ({ x: i + 1, y: h.train })), s)} stroke="var(--chart-1)" strokeWidth={2} fill="none" />
                  <path d={linePath(model.history.map((h, i) => ({ x: i + 1, y: h.test })), s)} stroke="var(--chart-4)" strokeWidth={2} strokeDasharray="5 4" fill="none" />
                </g>
              )}
            </Plot>
            <p className="text-xs text-muted-foreground">Dolu işarələr — təlim, boş işarələr — test nümunələri. Xətt: təlim itkisi, qırıq xətt: test itkisi.</p>
          </div>
        }
        controls={
          <>
            <SliderField label="Gizli qat sayı" value={cfg.layers} min={1} max={3} onChange={(v) => update({ layers: v })} />
            <SliderField label="Hər qatda neyron" value={cfg.neurons} min={1} max={8} onChange={(v) => update({ neurons: v })} />
            <SliderField label="Öyrənmə sürəti (Adam)" value={cfg.lrIndex} min={0} max={LRS.length - 1} onChange={(v) => update({ lrIndex: v })} format={(i) => String(LRS[i])} />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => setRunning((r) => !r)} disabled={done}>
                {running ? <Pause /> : <Play />} {running ? "Dayandır" : "Təlimə başla"}
              </Button>
              <Button size="sm" variant="outline" onClick={() => setModel((m) => train(m, 10))} disabled={running || done}>
                <StepForward /> 10 dövr
              </Button>
              <Button size="sm" variant="ghost" onClick={() => update({})}>
                <RotateCcw /> Sıfırla
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Dövr" value={model.epoch} />
              <Stat label="Parametr" value={parameterCount(model.net)} />
              <Stat label="Təlim dəqiqliyi" value={`${(trainAcc * 100).toFixed(1)}%`} />
              <Stat label="Test dəqiqliyi" value={`${(testAcc * 100).toFixed(1)}%`} tone={testAcc > 0.9 ? "good" : "neutral"} />
            </div>
            <LiveRegion>
              {last
                ? `Təlim itkisi ${last.train.toFixed(3)}, test itkisi ${last.test.toFixed(3)}.`
                : "Şəbəkə hələ öyrədilməyib: qərar sahəsi təsadüfi çəkilərdən yaranır."}{" "}
              Spiral üçün bir qatda 1–2 neyron kifayət etmir — qat və neyron əlavə edin. Çox böyük öyrənmə sürəti itkini sıçrayışlı edir, çox kiçik isə təlimi
              ləngidir.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
