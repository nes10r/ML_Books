"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { batchGradients, createMLP, forward, type Activation, type InitScheme } from "@/lib/ml/neural";
import { createRng, randomNormal } from "@/lib/ml/random";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { Plot } from "./plot";

const WIDTH = 32;
const BATCH = 48;

type Act = Extract<Activation, "sigmoid" | "tanh" | "relu" | "selu">;
type Init = Extract<InitScheme, "normal-1" | "glorot" | "he" | "lecun">;

const finiteOr = (v: number, fallback: number) => (Number.isFinite(v) ? v : fallback);

export default function GradientFlowDemo() {
  const [act, setAct] = useState<Act>("sigmoid");
  const [init, setInit] = useState<Init>("normal-1");
  const [depth, setDepth] = useState(15);

  const inputs = useMemo(() => {
    const rng = createRng(5);
    return Array.from({ length: BATCH }, () => Array.from({ length: WIDTH }, () => randomNormal(rng)));
  }, []);

  const stats = useMemo(() => {
    const net = createMLP([WIDTH, ...Array.from({ length: depth }, () => WIDTH), 1], act, "linear", 3, init);
    // activation spread per hidden layer
    const stds = Array.from({ length: depth }, () => ({ s: 0, s2: 0, n: 0 }));
    for (const x of inputs) {
      const c = forward(net, x);
      for (let l = 0; l < depth; l++)
        for (const a of c.activations[l + 1]!) {
          stds[l]!.s += a;
          stds[l]!.s2 += a * a;
          stds[l]!.n++;
        }
    }
    const actStd = stds.map(({ s, s2, n }) => Math.sqrt(Math.max(0, s2 / n - (s / n) ** 2)));
    // gradient of ½·out² (target 0) with respect to each layer's weights
    const g = batchGradients(net, inputs, inputs.map(() => [0]));
    const gradNorm = g.dW.slice(0, depth).map((layer) => Math.sqrt(layer.reduce((s, row) => s + row.reduce((t, v) => t + v * v, 0), 0)));
    return { actStd, gradNorm };
  }, [act, init, depth, inputs]);

  const logs = stats.gradNorm.map((v) => (v > 0 ? Math.log10(v) : -30));
  const finiteLogs = logs.filter(Number.isFinite);
  const yMin = Math.min(-8, Math.floor(Math.min(...finiteLogs, 0)));
  const yMax = Math.max(2, Math.ceil(Math.max(...finiteLogs, 0)));
  const first = stats.gradNorm[0]!;
  const last = stats.gradNorm[depth - 1]!;
  const ratio = first / last;
  const maxNorm = Math.max(...stats.gradNorm);
  const exploded = !Number.isFinite(maxNorm) || maxNorm > 1e3 || ratio > 100;
  const vanished = !exploded && (ratio < 1e-2 || maxNorm < 1e-3);
  const stdMax = Math.max(1.5, ...stats.actStd.map((v) => finiteOr(v, 0)));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Aktivasiya"
          value={act}
          onChange={setAct}
          options={[
            { value: "sigmoid", label: "sigmoid" },
            { value: "tanh", label: "tanh" },
            { value: "relu", label: "ReLU" },
            { value: "selu", label: "SELU" },
          ]}
        />
        <SegmentedControl
          label="Başlanğıc çəkilər"
          value={init}
          onChange={setInit}
          options={[
            { value: "normal-1", label: "N(0, 1)" },
            { value: "glorot", label: "Glorot" },
            { value: "he", label: "He" },
            { value: "lecun", label: "LeCun" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-3">
            <Plot height={200} xDomain={[0.5, depth + 0.5]} yDomain={[yMin, yMax]} xLabel="Qat (girişdən çıxışa)" yLabel="log₁₀ ‖∇W‖" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(0)} ariaLabel={`Hər qatın çəki qradiyentinin norması (loqarifmik). Birinci qat ${first.toExponential(1)}, sonuncu ${last.toExponential(1)}.`}>
              {(s) => (
                <g>
                  {logs.map((v, l) => {
                    const val = Number.isFinite(v) ? Math.max(yMin, Math.min(yMax, v)) : yMax;
                    const y0 = s.y(Math.max(yMin, Math.min(0, yMax)));
                    const y1 = s.y(val);
                    const w = Math.max(2, (s.x(2) - s.x(1)) * 0.7);
                    return <rect key={l} x={s.x(l + 1) - w / 2} y={Math.min(y0, y1)} width={w} height={Math.abs(y1 - y0)} fill={Number.isFinite(v) ? "var(--chart-4)" : "var(--danger)"} />;
                  })}
                </g>
              )}
            </Plot>
            <Plot height={170} xDomain={[0.5, depth + 0.5]} yDomain={[0, stdMax]} xLabel="Qat" yLabel="Aktivasiyaların std-si" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(1)} ariaLabel="Hər qatda aktivasiyaların standart kənarlaşması">
              {(s) => (
                <g>
                  {stats.actStd.map((v, l) => {
                    const w = Math.max(2, (s.x(2) - s.x(1)) * 0.7);
                    const val = Math.min(stdMax, finiteOr(v, stdMax));
                    return <rect key={l} x={s.x(l + 1) - w / 2} y={s.y(val)} width={w} height={s.y(0) - s.y(val)} fill="var(--chart-1)" />;
                  })}
                </g>
              )}
            </Plot>
          </div>
        }
        controls={
          <>
            <SliderField label="Gizli qat sayı" value={depth} min={2} max={30} onChange={setDepth} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="‖∇W‖ birinci qat" value={Number.isFinite(first) ? first.toExponential(1) : "∞"} tone={vanished || exploded ? "bad" : "good"} />
              <Stat label="‖∇W‖ son qat" value={Number.isFinite(last) ? last.toExponential(1) : "∞"} />
              <Stat label="Nisbət (1-ci / son)" value={exploded ? "partlayış" : ratio.toExponential(1)} tone={vanished || exploded ? "bad" : "good"} />
              <Stat label="Vəziyyət" value={exploded ? "Partlayır" : vanished ? "Yox olur" : "Sağlam"} tone={vanished || exploded ? "bad" : "good"} />
            </div>
            <LiveRegion>
              {exploded
                ? "Qradiyentlər partlayır: çəkilər bu aktivasiya üçün çox böyükdür, siqnal hər qatda güclənir və bir neçə qatdan sonra qiymətlər hədsiz böyüyür."
                : vanished
                  ? ratio < 1e-2
                    ? "Qradiyentlər yox olur: aşağı qatlara çatan qradiyent son qatdakından dəfələrlə kiçikdir — bu qatlar demək olar ki, öyrənmir. Aktivasiyanı və ya başlanğıcı dəyişin."
                    : "Bütün qatlarda qradiyentlər çox kiçikdir: çəkilər bu aktivasiya üçün kiçik seçilib və siqnal qatdan-qata sönür (aktivasiyaların std-sinə baxın)."
                  : "Qradiyentlər bütün qatlarda eyni tərtibdədir: siqnal həm irəli, həm geri sağlam axır. He başlanğıcı ReLU üçün, LeCun isə SELU üçün nəzərdə tutulub."}
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
