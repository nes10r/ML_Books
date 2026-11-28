"use client";

import { RotateCcw, StepForward } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { backward, forward, sampleLoss, sgdApply, type MLP } from "@/lib/ml/neural";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

type View = "forward" | "backward";

const INITIAL: MLP = {
  layers: [
    { W: [[0.5, -0.4], [0.3, 0.8]], b: [0.1, -0.2], activation: "sigmoid" },
    { W: [[0.7, -0.6]], b: [0.05], activation: "sigmoid" },
  ],
};

const IN = [{ x: 90, y: 90 }, { x: 90, y: 230 }];
const HID = [{ x: 320, y: 90 }, { x: 320, y: 230 }];
const OUT = { x: 550, y: 160 };
const R = 30;

const fmt = (v: number) => (Math.abs(v) < 0.0005 ? "0.000" : v.toFixed(3));

function Edge({ from, to, label, highlight }: { from: { x: number; y: number }; to: { x: number; y: number }; label: string; highlight: boolean }) {
  const mx = from.x + (to.x - from.x) * 0.42;
  const my = from.y + (to.y - from.y) * 0.42;
  return (
    <g>
      <line x1={from.x + R} y1={from.y} x2={to.x - R} y2={to.y} stroke={highlight ? "var(--chart-4)" : "var(--border)"} strokeWidth={2} />
      <rect x={mx - 34} y={my - 11} width={68} height={20} rx={4} fill="var(--surface)" stroke="var(--border)" />
      <text x={mx} y={my + 4} textAnchor="middle" fontSize={11} className="font-mono" fill={highlight ? "var(--chart-4)" : "var(--foreground)"}>
        {label}
      </text>
    </g>
  );
}

function Node({ p, title, value, sub }: { p: { x: number; y: number }; title: string; value: string; sub?: string }) {
  return (
    <g>
      <circle cx={p.x} cy={p.y} r={R} fill="var(--surface)" stroke="var(--foreground)" strokeWidth={1.6} />
      <text x={p.x} y={p.y - 4} textAnchor="middle" fontSize={11} fill="var(--muted-foreground)">
        {title}
      </text>
      <text x={p.x} y={p.y + 12} textAnchor="middle" fontSize={12} className="font-mono" fill="var(--foreground)">
        {value}
      </text>
      {sub && (
        <text x={p.x} y={p.y + R + 16} textAnchor="middle" fontSize={11} className="font-mono" fill="var(--chart-4)">
          {sub}
        </text>
      )}
    </g>
  );
}

export default function BackpropDemo() {
  const [x1, setX1] = useState(1);
  const [x2, setX2] = useState(0.5);
  const [target, setTarget] = useState(1);
  const [lr, setLr] = useState(1);
  const [view, setView] = useState<View>("forward");
  const [net, setNet] = useState<MLP>(INITIAL);
  const [history, setHistory] = useState<number[]>([]);

  const x = useMemo(() => [x1, x2], [x1, x2]);
  const cache = useMemo(() => forward(net, x), [net, x]);
  const grads = useMemo(() => backward(net, cache, [target]), [net, cache, target]);
  const out = cache.activations[2]![0]!;
  const loss = sampleLoss(net, [out], [target]);
  const lossCurve = [...history, loss];

  const step = () => {
    setHistory((h) => [...h, loss].slice(-40));
    setNet((n) => sgdApply(n, grads, lr));
  };
  const reset = () => {
    setNet(INITIAL);
    setHistory([]);
  };

  const [L1, L2] = net.layers as [MLP["layers"][0], MLP["layers"][0]];
  const back = view === "backward";
  const edgeLabel = (w: number, g: number) => (back ? `∂=${fmt(g)}` : `w=${w.toFixed(2)}`);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Görünüş"
          value={view}
          onChange={setView}
          options={[
            { value: "forward", label: "İrəli keçid" },
            { value: "backward", label: "Geriyə keçid" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-3">
            <svg viewBox="0 0 640 320" className="w-full" role="img" aria-label={`2-2-1 neyron şəbəkəsi. Çıxış ${out.toFixed(3)}, hədəf ${target}, itki ${loss.toFixed(3)}.`}>
              {IN.map((p, i) => HID.map((h, j) => <Edge key={`${i}${j}`} from={p} to={h} label={edgeLabel(L1.W[j]![i]!, grads.dW[0]![j]![i]!)} highlight={back} />))}
              {HID.map((h, j) => (
                <Edge key={`o${j}`} from={h} to={OUT} label={edgeLabel(L2.W[0]![j]!, grads.dW[1]![0]![j]!)} highlight={back} />
              ))}
              {IN.map((p, i) => (
                <Node key={i} p={p} title={`x${i + 1}`} value={x[i]!.toFixed(2)} />
              ))}
              {HID.map((h, j) => (
                <Node key={j} p={h} title={`h${j + 1}`} value={cache.activations[1]![j]!.toFixed(3)} sub={back ? `δ=${fmt(grads.deltas[0]![j]!)}` : `b=${L1.b[j]!.toFixed(2)}`} />
              ))}
              <Node p={OUT} title="ŷ" value={out.toFixed(3)} sub={back ? `δ=${fmt(grads.deltas[1]![0]!)}` : `b=${L2.b[0]!.toFixed(2)}`} />
              <text x={OUT.x} y={OUT.y - R - 14} textAnchor="middle" fontSize={12} fill="var(--muted-foreground)">
                hədəf y = {target}
              </text>
              <text x={320} y={20} textAnchor="middle" fontSize={12} fill="var(--muted-foreground)">
                {back ? "Geriyə: δ = ∂L/∂z, kənarlarda ∂L/∂w = δ · (giriş aktivasiyası)" : "İrəli: z = Σ w·a + b, a = σ(z)"}
              </text>
            </svg>
            <Plot height={150} xDomain={[0, Math.max(10, lossCurve.length - 1)]} yDomain={[0, Math.max(1, ...lossCurve) * 1.05]} xLabel="Addım" yLabel="İtki" formatY={(v) => v.toFixed(1)} ariaLabel="İtkinin addımlara görə dəyişməsi">
              {(s) => (
                <g>
                  <path d={linePath(lossCurve.map((v, i) => ({ x: i, y: v })), s)} stroke="var(--chart-1)" strokeWidth={2} fill="none" />
                  <circle cx={s.x(lossCurve.length - 1)} cy={s.y(loss)} r={4} fill="var(--chart-4)" />
                </g>
              )}
            </Plot>
          </div>
        }
        controls={
          <>
            <SliderField label="x₁" value={x1} min={-2} max={2} step={0.1} onChange={setX1} format={(v) => v.toFixed(1)} />
            <SliderField label="x₂" value={x2} min={-2} max={2} step={0.1} onChange={setX2} format={(v) => v.toFixed(1)} />
            <SegmentedControl
              label="Hədəf (y)"
              value={String(target) as "0" | "1"}
              onChange={(v) => setTarget(Number(v))}
              options={[
                { value: "0", label: "0" },
                { value: "1", label: "1" },
              ]}
            />
            <SliderField label="Öyrənmə sürəti (η)" value={lr} min={0.1} max={5} step={0.1} onChange={setLr} format={(v) => v.toFixed(1)} />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={step}>
                <StepForward /> Qradiyent addımı
              </Button>
              <Button size="sm" variant="ghost" onClick={reset}>
                <RotateCcw /> Sıfırla
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Çıxış ŷ" value={out.toFixed(3)} />
              <Stat label="İtki (çarpaz entropiya)" value={loss.toFixed(4)} tone={loss < 0.1 ? "good" : "neutral"} />
            </div>
            <LiveRegion>
              Çıxış qatında δ = ŷ − y = {fmt(out - target)}. Bu siqnal çəkilərlə geriyə ötürülür və hər gizli neyronda σ′(z) ilə vurulur — zəncir qaydası. Hər
              addım bütün çəkiləri qradiyentin əksinə dəyişir və itki azalır.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
