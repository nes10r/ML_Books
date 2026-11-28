"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { rnnUnroll } from "@/lib/ml/sequence";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

type InputKind = "impulse" | "step" | "alternating";
const T = 30;

function inputs(kind: InputKind): number[] {
  return Array.from({ length: T }, (_, t) => (kind === "impulse" ? (t === 0 ? 1 : 0) : kind === "step" ? 1 : t % 2 === 0 ? 1 : -1));
}

export default function RnnUnrollDemo() {
  const [w, setW] = useState(0.8);
  const [u, setU] = useState(1);
  const [kind, setKind] = useState<InputKind>("impulse");
  const xs = inputs(kind);
  const { hs, grads } = rnnUnroll(w, u, 0, xs);
  const logG = grads.map((g) => Math.log10(Math.max(1e-30, Math.abs(g))));
  const gEnd = Math.abs(grads[T - 1]!);
  const shown = 8; // unrolled cells drawn

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Giriş ardıcıllığı"
          value={kind}
          onChange={setKind}
          options={[
            { value: "impulse", label: "Tək impuls (t = 0)" },
            { value: "step", label: "Sabit 1" },
            { value: "alternating", label: "+1, −1, +1…" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-3">
            <svg viewBox="0 0 640 130" className="w-full" role="img" aria-label="Zaman boyu açılmış rekurrent neyron">
              {Array.from({ length: shown }, (_, t) => {
                const x = 40 + t * 78;
                return (
                  <g key={t}>
                    {t < shown - 1 && <line x1={x + 22} y1={55} x2={x + 56} y2={55} stroke="var(--chart-4)" strokeWidth={2} />}
                    <line x1={x} y1={112} x2={x} y2={78} stroke="var(--muted-foreground)" strokeWidth={1.4} />
                    <circle cx={x} cy={55} r={22} fill="var(--surface)" stroke="var(--chart-1)" strokeWidth={2} />
                    <text x={x} y={51} textAnchor="middle" fontSize={10} fill="var(--muted-foreground)">
                      h{t}
                    </text>
                    <text x={x} y={65} textAnchor="middle" fontSize={11} className="font-mono" fill="var(--foreground)">
                      {hs[t]!.toFixed(2)}
                    </text>
                    <text x={x} y={124} textAnchor="middle" fontSize={11} className="font-mono" fill="var(--muted-foreground)">
                      x={xs[t]}
                    </text>
                    {t < shown - 1 && (
                      <text x={x + 39} y={46} textAnchor="middle" fontSize={10} fill="var(--chart-4)">
                        w
                      </text>
                    )}
                  </g>
                );
              })}
              <text x={630} y={60} textAnchor="end" fontSize={14} fill="var(--muted-foreground)">
                …
              </text>
            </svg>
            <Plot height={170} xDomain={[0, T - 1]} yDomain={[-1.05, 1.05]} xLabel="Zaman addımı t" yLabel="h_t" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(1)} ariaLabel="Gizli vəziyyətin zamanla dəyişməsi">
              {(s) => <path d={linePath(hs.map((h, t) => ({ x: t, y: h })), s)} stroke="var(--chart-1)" strokeWidth={2.2} fill="none" />}
            </Plot>
            <Plot height={170} xDomain={[0, T - 1]} yDomain={[Math.min(-12, Math.floor(Math.min(...logG))), Math.max(2, Math.ceil(Math.max(...logG)))]} xLabel="Zaman addımı t" yLabel="log₁₀ |∂h_t/∂h₀|" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(0)} ariaLabel="Qradiyentin zaman boyu sönməsi və ya artması (loqarifmik)">
              {(s) => <path d={linePath(logG.map((g, t) => ({ x: t, y: g })), s)} stroke="var(--chart-4)" strokeWidth={2.2} fill="none" />}
            </Plot>
          </div>
        }
        controls={
          <>
            <SliderField label="Rekurrent çəki w" value={w} min={-2} max={2} step={0.05} onChange={setW} format={(v) => v.toFixed(2)} />
            <SliderField label="Giriş çəkisi u" value={u} min={-2} max={2} step={0.05} onChange={setU} format={(v) => v.toFixed(2)} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="h₂₉" value={hs[T - 1]!.toFixed(3)} />
              <Stat label="|∂h₂₉/∂h₀|" value={gEnd.toExponential(1)} tone={gEnd < 1e-4 ? "bad" : gEnd > 1e2 ? "bad" : "good"} />
            </div>
            <LiveRegion>
              Eyni çəkilər (w, u) hər zaman addımında təkrar istifadə olunur. Geriyə yayılmada qradiyent hər addımda w·tanh′ ilə vurulur: |w| &lt; 1 olduqda 30 addımda
              praktiki olaraq yox olur — şəbəkə uzaq keçmişi “unudur”. tanh doyduqda (böyük |w| və ya güclü giriş) tanh′ ≈ 0 olur və qradiyent yenə sönür. Bu,
              sadə RNN-lərin qısa yaddaş problemidir; LSTM və GRU bunun üçün yaradılıb.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
