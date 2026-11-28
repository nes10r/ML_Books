"use client";

import { Eraser, Undo2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { linearBackward, linearForward } from "@/lib/ml/tensor-shapes";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

interface GNode {
  id: string;
  x: number;
  y: number;
  label: string;
  kind: "leaf" | "op" | "out";
}

const NODES: GNode[] = [
  { id: "w", x: 70, y: 70, label: "w", kind: "leaf" },
  { id: "x", x: 70, y: 190, label: "x", kind: "leaf" },
  { id: "mul", x: 210, y: 130, label: "×", kind: "op" },
  { id: "b", x: 210, y: 260, label: "b", kind: "leaf" },
  { id: "add", x: 340, y: 190, label: "+", kind: "op" },
  { id: "y", x: 340, y: 300, label: "y", kind: "leaf" },
  { id: "sub", x: 460, y: 240, label: "−", kind: "op" },
  { id: "sq", x: 570, y: 240, label: "( )²", kind: "op" },
];
const EDGES: [string, string][] = [
  ["w", "mul"],
  ["x", "mul"],
  ["mul", "add"],
  ["b", "add"],
  ["add", "sub"],
  ["y", "sub"],
  ["sub", "sq"],
];
const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

export default function AutogradGraphDemo() {
  const [w, setW] = useState(0.5);
  const [x, setX] = useState(2);
  const [b, setB] = useState(0.2);
  const [y, setY] = useState(3);
  // accumulated .grad of the leaves that require grad (w and b), like PyTorch
  const [acc, setAcc] = useState<{ w: number; b: number; calls: number }>({ w: 0, b: 0, calls: 0 });

  const v = linearForward(w, x, b, y);
  const g = linearBackward(w, x, v);
  const forwardVal: Record<string, number> = { w, x, b, y, mul: v.mul, add: v.z, sub: v.err, sq: v.loss };
  const gradVal: Record<string, number> = { mul: g.dMul, add: g.dZ, sub: g.dErr, sq: g.dLoss, w: g.dW, b: g.dB };

  const backwardCall = () => setAcc((a) => ({ w: a.w + g.dW, b: a.b + g.dB, calls: a.calls + 1 }));
  const zeroGrad = () => setAcc({ w: 0, b: 0, calls: 0 });
  const accumulated = acc.calls > 1;

  return (
    <DemoLayout
      plot={
        <svg viewBox="0 0 640 340" className="w-full" role="img" aria-label={`Hesablama qrafı: L = (w·x + b − y)² = ${v.loss.toFixed(3)}. dL/dw = ${g.dW.toFixed(3)}, dL/db = ${g.dB.toFixed(3)}.`}>
          {EDGES.map(([a, c]) => (
            <line key={`${a}-${c}`} x1={byId[a]!.x} y1={byId[a]!.y} x2={byId[c]!.x} y2={byId[c]!.y} stroke="var(--border)" strokeWidth={2} />
          ))}
          {NODES.map((n) => {
            const grad = gradVal[n.id];
            const needsGrad = n.id === "w" || n.id === "b";
            return (
              <g key={n.id}>
                {n.kind === "op" ? (
                  <rect x={n.x - 30} y={n.y - 20} width={60} height={40} rx={10} fill="var(--surface)" stroke="var(--chart-1)" strokeWidth={1.8} />
                ) : (
                  <circle cx={n.x} cy={n.y} r={22} fill="var(--surface)" stroke={needsGrad ? "var(--chart-4)" : "var(--muted-foreground)"} strokeWidth={needsGrad ? 2.4 : 1.4} />
                )}
                <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize={14} fontWeight={600} fill="var(--foreground)">
                  {n.label}
                </text>
                <text x={n.x} y={n.y - 30} textAnchor="middle" fontSize={11} className="font-mono" fill="var(--foreground)">
                  {forwardVal[n.id]!.toFixed(2)}
                </text>
                {grad !== undefined && (
                  <text x={n.x} y={n.y + (n.kind === "op" ? 36 : 38)} textAnchor="middle" fontSize={11} className="font-mono" fill="var(--chart-4)">
                    ∂L={grad.toFixed(2)}
                  </text>
                )}
              </g>
            );
          })}
          <text x={600} y={200} textAnchor="end" fontSize={12} fill="var(--muted-foreground)">
            L = {v.loss.toFixed(3)}
          </text>
          <text x={20} y={325} fontSize={11} fill="var(--muted-foreground)">
            Qara rəqəmlər: irəli keçidin qiymətləri. Narıncı: ∂L/∂(qovşaq) — geriyə keçid. Narıncı çevrə: requires_grad=True.
          </text>
        </svg>
      }
      controls={
        <>
          <SliderField label="w" value={w} min={-2} max={2} step={0.1} onChange={setW} format={(t) => t.toFixed(1)} />
          <SliderField label="x" value={x} min={-3} max={3} step={0.1} onChange={setX} format={(t) => t.toFixed(1)} />
          <SliderField label="b" value={b} min={-2} max={2} step={0.1} onChange={setB} format={(t) => t.toFixed(1)} />
          <SliderField label="y (hədəf)" value={y} min={-3} max={3} step={0.1} onChange={setY} format={(t) => t.toFixed(1)} />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={backwardCall}>
              <Undo2 /> loss.backward()
            </Button>
            <Button size="sm" variant="outline" onClick={zeroGrad}>
              <Eraser /> grad.zero_()
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="w.grad" value={acc.w.toFixed(2)} tone={accumulated ? "bad" : "neutral"} />
            <Stat label="b.grad" value={acc.b.toFixed(2)} tone={accumulated ? "bad" : "neutral"} />
            <Stat label="backward() çağırışı" value={acc.calls} />
            <Stat label="Düzgün dL/dw" value={g.dW.toFixed(2)} tone="good" />
          </div>
          <LiveRegion>
            {accumulated
              ? `Diqqət: backward() ${acc.calls} dəfə çağırılıb və qradiyentlər TOPLANIB — w.grad artıq ${acc.w.toFixed(2)}-dir, düzgün qiymət isə ${g.dW.toFixed(2)}. Hər addımdan əvvəl grad.zero_() (və ya optimizer.zero_grad()) çağırın.`
              : "Geriyə keçid çıxışdan başlayır (∂L/∂L = 1) və hər əməliyyatın lokal törəməsi ilə vurulur: (·)² → 2·(z − y), çıxma və toplama → 1, vurma → digər giriş. Nəticədə ∂L/∂w = 2(z − y)·x."}
          </LiveRegion>
        </>
      }
    />
  );
}
