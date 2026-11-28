"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { attentionPairs, canAttend, type AttentionMode } from "@/lib/ml/vit";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

const SIDE = 8;
const W = 4;
const CELL = 34;

export default function WindowAttentionDemo() {
  const [mode, setMode] = useState<AttentionMode>("window");
  const [q, setQ] = useState(27);
  const qr = Math.floor(q / SIDE);
  const qc = q % SIDE;
  const visible = Array.from({ length: SIDE * SIDE }, (_, k) => canAttend(mode, SIDE, W, qr, qc, Math.floor(k / SIDE), k % SIDE)).filter(Boolean).length;
  const pairs = attentionPairs(mode, SIDE, W);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Diqqət növü"
          value={mode}
          onChange={setMode}
          options={[
            { value: "global", label: "Qlobal (ViT)" },
            { value: "window", label: "Pəncərəli (Swin)" },
            { value: "shifted", label: "Sürüşdürülmüş pəncərə" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="flex justify-center p-3">
            <svg width={SIDE * CELL} height={SIDE * CELL} role="img" aria-label={`${SIDE}×${SIDE} token şəbəkəsi; seçilmiş token ${visible} tokenə diqqət yetirir.`}>
              {Array.from({ length: SIDE * SIDE }, (_, k) => {
                const r = Math.floor(k / SIDE);
                const c = k % SIDE;
                const ok = canAttend(mode, SIDE, W, qr, qc, r, c);
                return (
                  <rect
                    key={k}
                    x={c * CELL}
                    y={r * CELL}
                    width={CELL - 2}
                    height={CELL - 2}
                    rx={4}
                    fill={k === q ? "var(--chart-4)" : ok ? "var(--chart-1)" : "var(--surface-muted)"}
                    opacity={k === q ? 1 : ok ? 0.55 : 1}
                    onClick={() => setQ(k)}
                    style={{ cursor: "pointer" }}
                  />
                );
              })}
              {mode !== "global" &&
                [1, 2].map((i) => {
                  const off = mode === "shifted" ? W / 2 : 0;
                  const pos = ((i * W + off) % SIDE) * CELL - 1;
                  return (
                    <g key={i} stroke="var(--foreground)" strokeWidth={2} strokeDasharray="6 4">
                      {pos > 0 && pos < SIDE * CELL - 2 && <line x1={pos} y1={0} x2={pos} y2={SIDE * CELL} />}
                      {pos > 0 && pos < SIDE * CELL - 2 && <line x1={0} y1={pos} x2={SIDE * CELL} y2={pos} />}
                    </g>
                  );
                })}
            </svg>
          </div>
        }
        controls={
          <>
            <SliderField label="Sorğu tokeni" value={q} min={0} max={SIDE * SIDE - 1} onChange={setQ} format={(k) => `(${Math.floor(k / SIDE)}, ${k % SIDE})`} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Görünən tokenlər" value={`${visible} / ${SIDE * SIDE}`} />
              <Stat label="Bütün cütlər" value={pairs.toLocaleString("az")} tone={mode === "global" ? "bad" : "good"} />
            </div>
            <LiveRegion>
              Qlobal diqqətdə hər token bütün {SIDE * SIDE} tokenə baxır — dəyər tokenlərin sayının kvadratı ilə artır. Swin şəbəkəni {W}×{W} pəncərələrə bölür və diqqəti
              yalnız pəncərə daxilində hesablayır: dəyər xətti olur. Pəncərələr arasında məlumat axını üçün növbəti qatda pəncərələr yarım pəncərə qədər sürüşdürülür
              (dövri sürüşmə) — kənarlardakı tokenlər indi qonşu pəncərələrin tokenləri ilə birlikdədir. Tokenə klikləyin.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
