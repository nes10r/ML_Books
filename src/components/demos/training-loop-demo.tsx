"use client";

import { RotateCcw, StepForward } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { generateGdData } from "@/lib/ml/datasets";
import { mseAndGrads, type LinParams } from "@/lib/ml/tensor-shapes";
import { cn } from "@/lib/utils";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const LINES = [
  { code: "y_pred = model(X)", text: "İrəli keçid: cari w və b ilə proqnozlar hesablanır." },
  { code: "loss = loss_fn(y_pred, y)", text: "İtki: proqnozlar həqiqi qiymətlərlə müqayisə olunur (MSE)." },
  { code: "loss.backward()", text: "Geriyə keçid: autograd ∂L/∂w və ∂L/∂b qradiyentlərini hesablayıb .grad-a yazır." },
  { code: "optimizer.step()", text: "Yeniləmə: hər parametr qradiyentin əksinə addım atır, θ ← θ − η·∂L/∂θ." },
  { code: "optimizer.zero_grad()", text: "Sıfırlama: qradiyentlər silinir ki, növbəti iterasiyada toplanmasın." },
] as const;

const INITIAL: LinParams = { w: -0.5, b: 6 };

interface State {
  p: LinParams;
  line: number; // next line to execute (0..4)
  iteration: number;
  predicted: boolean;
  loss: number | null;
  grad: { dW: number; dB: number } | null;
  history: number[];
}

const START: State = { p: INITIAL, line: 0, iteration: 0, predicted: false, loss: null, grad: null, history: [] };

export default function TrainingLoopDemo() {
  const data = useMemo(() => {
    // standardised x keeps plain gradient descent stable (as in the lesson)
    const pts = generateGdData(21, 40);
    const mean = pts.reduce((s, p) => s + p.x, 0) / pts.length;
    const std = Math.sqrt(pts.reduce((s, p) => s + (p.x - mean) ** 2, 0) / pts.length);
    return pts.map((p) => ({ x: (p.x - mean) / std, y: p.y }));
  }, []);
  const xs = useMemo(() => data.map((d) => d.x), [data]);
  const ys = useMemo(() => data.map((d) => d.y), [data]);
  const [lr, setLr] = useState(0.1);
  const [s, setS] = useState<State>(START);

  const exec = (st: State): State => {
    const r = mseAndGrads(st.p, xs, ys);
    switch (st.line) {
      case 0:
        return { ...st, predicted: true, line: 1 };
      case 1:
        return { ...st, loss: r.loss, line: 2 };
      case 2:
        return { ...st, grad: { dW: r.dW, dB: r.dB }, line: 3 };
      case 3:
        return { ...st, p: { w: st.p.w - lr * st.grad!.dW, b: st.p.b - lr * st.grad!.dB }, line: 4 };
      default:
        return { ...st, grad: null, predicted: false, line: 0, iteration: st.iteration + 1, history: [...st.history, st.loss!] };
    }
  };
  const runIteration = (st: State) => {
    let cur = exec(st);
    while (cur.line !== 0) cur = exec(cur);
    return cur;
  };

  const currentLoss = mseAndGrads(s.p, xs, ys).loss;
  const curve = [...s.history, currentLoss];

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <ol className="rounded-lg border bg-[var(--surface)] p-3 font-mono text-sm" aria-label="Təlim dövrünün kodu">
            <li className="text-muted-foreground">for epoch in range(n_epochs):</li>
            {LINES.map((l, i) => (
              <li key={l.code} className={cn("rounded px-2 py-0.5 pl-6", i === s.line && "bg-[color-mix(in_oklab,var(--chart-4)_22%,transparent)] font-semibold")} aria-current={i === s.line ? "step" : undefined}>
                {l.code}
              </li>
            ))}
          </ol>
          <Plot height={260} xDomain={[-2, 2]} yDomain={[0, 12]} xLabel="x (standartlaşdırılmış)" yLabel="y" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(0)} ariaLabel={`Məlumat və model xətti: w = ${s.p.w.toFixed(2)}, b = ${s.p.b.toFixed(2)}.`}>
            {(sc) => (
              <g>
                {data.map((d, i) => (
                  <g key={i}>
                    {s.predicted && <line x1={sc.x(d.x)} y1={sc.y(d.y)} x2={sc.x(d.x)} y2={sc.y(s.p.w * d.x + s.p.b)} stroke="var(--danger)" strokeOpacity={0.45} />}
                    <circle cx={sc.x(d.x)} cy={sc.y(d.y)} r={3.5} fill="var(--chart-1)" />
                  </g>
                ))}
                <path d={linePath([-2, 2].map((x) => ({ x, y: s.p.w * x + s.p.b })), sc)} stroke="var(--chart-4)" strokeWidth={2.5} />
              </g>
            )}
          </Plot>
          <Plot height={120} xDomain={[0, Math.max(10, curve.length - 1)]} yDomain={[0, Math.max(...curve) * 1.05]} xLabel="İterasiya" yLabel="MSE" formatY={(v) => v.toFixed(0)} ariaLabel="İtkinin iterasiyalara görə azalması">
            {(sc) => <path d={linePath(curve.map((v, i) => ({ x: i, y: v })), sc)} stroke="var(--chart-1)" strokeWidth={2} fill="none" />}
          </Plot>
        </div>
      }
      controls={
        <>
          <SliderField label="Öyrənmə sürəti (lr)" value={lr} min={0.01} max={1.1} step={0.01} onChange={setLr} format={(v) => v.toFixed(2)} />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setS(exec)}>
              <StepForward /> Növbəti sətir
            </Button>
            <Button size="sm" variant="outline" onClick={() => setS(runIteration)}>
              Bütün iterasiya
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setS(START)}>
              <RotateCcw /> Sıfırla
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="İterasiya" value={s.iteration} />
            <Stat label="MSE" value={currentLoss.toFixed(3)} />
            <Stat label="w, b" value={`${s.p.w.toFixed(2)}, ${s.p.b.toFixed(2)}`} />
            <Stat label="w.grad, b.grad" value={s.grad ? `${s.grad.dW.toFixed(2)}, ${s.grad.dB.toFixed(2)}` : "None"} />
          </div>
          <LiveRegion>
            {LINES[s.line]!.text}
            {lr > 1 ? " Öyrənmə sürəti 1-dən böyükdür: bu məlumatda addımlar minimumdan o tərəfə tullanır və itki artır." : ""}
          </LiveRegion>
        </>
      }
    />
  );
}
