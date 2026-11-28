"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { adamApply, batchGradients, createAdamState, createMLP, forward, predictOutput } from "@/lib/ml/neural";
import { createRng, randomNormal } from "@/lib/ml/random";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const X_DOMAIN = [-4, 4] as const;
const truth = (x: number) => Math.sin(1.5 * x) + 0.3 * x;
const GRID = Array.from({ length: 81 }, (_, i) => X_DOMAIN[0] + (i * (X_DOMAIN[1] - X_DOMAIN[0])) / 80);
const inGap = (x: number) => x > -0.6 && x < 0.9;
const outside = (x: number) => Math.abs(x) > 2.8;

function makeData() {
  const rng = createRng(17);
  const pts: { x: number; y: number }[] = [];
  while (pts.length < 60) {
    const x = -2.8 + rng() * 5.6;
    if (inGap(x)) continue; // a hole in the data
    pts.push({ x, y: truth(x) + randomNormal(rng, 0, 0.12) });
  }
  return pts;
}

type Rate = "0.1" | "0.2" | "0.3";

export default function McDropoutDemo() {
  const data = useMemo(() => makeData(), []);
  const [rate, setRate] = useState<Rate>("0.2");
  const [samples, setSamples] = useState(50);
  const p = Number(rate);

  const net = useMemo(() => {
    const model = createMLP([1, 48, 48, 1], "relu", "linear", 4);
    const state = createAdamState(model);
    const rng = createRng(99);
    const X = data.map((d) => [d.x]);
    const Y = data.map((d) => [d.y]);
    for (let epoch = 0; epoch < 500; epoch++) adamApply(model, batchGradients(model, X, Y, { dropout: p, rng }), state, 0.01);
    return model;
  }, [data, p]);

  const mc = useMemo(() => {
    const rng = createRng(2024);
    return GRID.map((x) => {
      const preds = Array.from({ length: samples }, () => forward(net, [x], { dropout: p, rng }).activations.at(-1)![0]!);
      const mean = preds.reduce((a, b) => a + b, 0) / samples;
      const std = Math.sqrt(preds.reduce((a, b) => a + (b - mean) ** 2, 0) / Math.max(1, samples - 1));
      return { x, mean, std, det: predictOutput(net, [x])[0]! };
    });
  }, [net, p, samples]);

  const avgStd = (pred: (x: number) => boolean) => {
    const sel = mc.filter((m) => pred(m.x));
    return sel.reduce((a, m) => a + m.std, 0) / sel.length;
  };
  const stdData = avgStd((x) => !inGap(x) && !outside(x));
  const stdGap = avgStd(inGap);
  const stdOut = avgStd(outside);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Dropout dərəcəsi"
          value={rate}
          onChange={setRate}
          options={[
            { value: "0.1", label: "p = 0.1" },
            { value: "0.2", label: "p = 0.2" },
            { value: "0.3", label: "p = 0.3" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-2">
            <Plot height={360} xDomain={X_DOMAIN} yDomain={[-3, 3]} xLabel="x" yLabel="y" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(0)} ariaLabel={`MC dropout proqnozu: məlumat olan yerdə orta std ${stdData.toFixed(2)}, boşluqda ${stdGap.toFixed(2)}, kənarda ${stdOut.toFixed(2)}.`}>
              {(s) => {
                const upper = mc.map((m) => ({ x: m.x, y: m.mean + 2 * m.std }));
                const lower = mc.map((m) => ({ x: m.x, y: m.mean - 2 * m.std })).reverse();
                return (
                  <g clipPath={`url(#${s.clipId})`}>
                    <rect x={s.x(-0.6)} y={s.y(3)} width={s.x(0.9) - s.x(-0.6)} height={s.y(-3) - s.y(3)} fill="var(--surface-muted)" opacity={0.5} />
                    <path d={`${linePath(upper, s)} ${linePath(lower, s).replace(/^M/, "L")} Z`} fill="var(--chart-4)" opacity={0.2} />
                    <path d={linePath(GRID.map((x) => ({ x, y: truth(x) })), s)} stroke="var(--muted-foreground)" strokeDasharray="4 4" strokeWidth={1.4} fill="none" />
                    <path d={linePath(mc.map((m) => ({ x: m.x, y: m.mean })), s)} stroke="var(--chart-4)" strokeWidth={2.5} fill="none" />
                    {data.map((d, i) => (
                      <circle key={i} cx={s.x(d.x)} cy={s.y(d.y)} r={3.2} fill="var(--chart-1)" />
                    ))}
                  </g>
                );
              }}
            </Plot>
            <Legend
              items={[
                { label: "MC ortası", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-4)" strokeWidth={2.5} /> },
                { label: "± 2σ (qeyri-müəyyənlik)", swatch: <rect x={0} y={2} width={14} height={10} fill="var(--chart-4)" opacity={0.25} /> },
                { label: "Həqiqi funksiya", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--muted-foreground)" strokeDasharray="3 3" /> },
                { label: "Məlumat boşluğu", swatch: <rect x={0} y={2} width={14} height={10} fill="var(--surface-muted)" /> },
              ]}
            />
          </div>
        }
        controls={
          <>
            <SliderField label="MC nümunə sayı (T)" value={samples} min={2} max={100} onChange={setSamples} />
            <div className="grid grid-cols-3 gap-2">
              <Stat label="σ: məlumatda" value={stdData.toFixed(2)} tone="good" />
              <Stat label="σ: boşluqda" value={stdGap.toFixed(2)} />
              <Stat label="σ: kənarda" value={stdOut.toFixed(2)} tone="bad" />
            </div>
            <LiveRegion>
              Şəbəkə dropout ilə (p = {rate}) brauzerdə öyrədilib. Proqnoz zamanı dropout söndürülmür: hər keçid fərqli “alt şəbəkə” verir. {samples} proqnozun ortası daha
              dəqiq qiymət, yayılması isə modelin <b>qeyri-müəyyənliyidir</b>. Məlumat olmayan yerlərdə — boşluqda və xüsusən kənarlarda — yayılma böyüyür: model “bilmədiyini
              bilir”.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
