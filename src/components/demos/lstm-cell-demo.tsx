"use client";

import { useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { lstmRun, rnnUnroll, type LstmParams } from "@/lib/ml/sequence";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const T = 40;
const SIGNAL_AT = 3;
// a single “+1” signal at t = 3, then silence; the task: still remember it at the end
const XS = Array.from({ length: T }, (_, t) => (t === SIGNAL_AT ? 1 : 0));

export default function LstmCellDemo() {
  const [forgetBias, setForgetBias] = useState(5);
  const [inputBias, setInputBias] = useState(-3);
  const [inputGain, setInputGain] = useState(8);

  const params: LstmParams = {
    forget: [0, 0, forgetBias],
    input: [inputGain, 0, inputBias], // the input gate opens only when x is large
    candidate: [3, 0, 0],
    output: [0, 0, 2],
  };
  const steps = lstmRun(params, XS);
  const rnn = rnnUnroll(0.9, 3, 0, XS).hs;
  const cEnd = steps[T - 1]!.c;
  const cPeak = Math.max(...steps.map((s) => s.c));
  const kept = cPeak > 0 ? cEnd / cPeak : 0;

  const series = [
    { key: "f", label: "Unutma qapısı f", color: "var(--chart-3)" },
    { key: "i", label: "Giriş qapısı i", color: "var(--chart-2)" },
    { key: "o", label: "Çıxış qapısı o", color: "var(--chart-5)" },
  ] as const;

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <Plot height={200} xDomain={[0, T - 1]} yDomain={[-0.05, 1.05]} xLabel="Zaman addımı" yLabel="Qapılar" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(1)} ariaLabel="LSTM qapılarının zamanla dəyişməsi">
            {(s) => (
              <g>
                <line x1={s.x(SIGNAL_AT)} y1={s.y(1.05)} x2={s.x(SIGNAL_AT)} y2={s.y(-0.05)} stroke="var(--muted-foreground)" strokeDasharray="3 3" />
                {series.map((sr) => (
                  <path key={sr.key} d={linePath(steps.map((st, t) => ({ x: t, y: st[sr.key] })), s)} stroke={sr.color} strokeWidth={2} fill="none" />
                ))}
              </g>
            )}
          </Plot>
          <Plot height={200} xDomain={[0, T - 1]} yDomain={[-0.1, Math.max(1.1, cPeak * 1.1)]} xLabel="Zaman addımı" yLabel="Vəziyyət" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(1)} ariaLabel="LSTM hüceyrə vəziyyəti və sadə RNN-in gizli vəziyyəti">
            {(s) => (
              <g>
                <line x1={s.x(SIGNAL_AT)} y1={s.y(Math.max(1.1, cPeak * 1.1))} x2={s.x(SIGNAL_AT)} y2={s.y(-0.1)} stroke="var(--muted-foreground)" strokeDasharray="3 3" />
                <path d={linePath(steps.map((st, t) => ({ x: t, y: st.c })), s)} stroke="var(--chart-4)" strokeWidth={2.6} fill="none" />
                <path d={linePath(rnn.map((h, t) => ({ x: t, y: h })), s)} stroke="var(--chart-1)" strokeWidth={2} strokeDasharray="6 4" fill="none" />
              </g>
            )}
          </Plot>
          <Legend
            items={[
              ...series.map((sr) => ({ label: sr.label, swatch: <line x1={0} y1={7} x2={14} y2={7} stroke={sr.color} strokeWidth={2} /> })),
              { label: "LSTM hüceyrə vəziyyəti c", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-4)" strokeWidth={2.6} /> },
              { label: "Sadə RNN h (w = 0.9)", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-1)" strokeWidth={2} strokeDasharray="4 3" /> },
            ]}
          />
        </div>
      }
      controls={
        <>
          <SliderField label="Unutma qapısının sürüşməsi b_f" value={forgetBias} min={-2} max={6} step={0.25} onChange={setForgetBias} format={(v) => v.toFixed(2)} />
          <SliderField label="Giriş qapısının sürüşməsi b_i" value={inputBias} min={-6} max={2} step={0.25} onChange={setInputBias} format={(v) => v.toFixed(2)} />
          <SliderField label="Giriş qapısının həssaslığı" value={inputGain} min={0} max={12} step={0.5} onChange={setInputGain} format={(v) => v.toFixed(1)} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="c (son addım)" value={cEnd.toFixed(3)} />
            <Stat label="Yadda qalan pay" value={`${(kept * 100).toFixed(0)}%`} tone={kept > 0.5 ? "good" : "bad"} />
            <Stat label="Sadə RNN h (son)" value={rnn[T - 1]!.toExponential(1)} />
            <Stat label="f (sakit vaxtda)" value={steps[T - 1]!.f.toFixed(3)} />
          </div>
          <LiveRegion>
            t = {SIGNAL_AT} anında bir siqnal gəlir, sonra giriş sıfırdır. Giriş qapısı yalnız siqnal anında açılır və onu hüceyrə vəziyyətinə yazır. Sonra hər addımda
            c ← f·c: unutma qapısı 1-ə yaxın olduqca (böyük b_f) yaddaş onlarla addım qorunur. Sadə RNN-in vəziyyəti isə hər addımda w·tanh ilə vurulub tez sönür. b_f-i
            0-a endirin: LSTM də unutmağa başlayır.
          </LiveRegion>
        </>
      }
    />
  );
}
