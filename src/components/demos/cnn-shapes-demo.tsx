"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { shapeTrace, type ConvLayerSpec } from "@/lib/ml/vision";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

type InputSize = "28" | "32" | "64" | "224";

export default function CnnShapesDemo() {
  const [input, setInput] = useState<InputSize>("32");
  const [k, setK] = useState(3);
  const [blocks, setBlocks] = useState(3);
  const [filters, setFilters] = useState(32);
  const [pool, setPool] = useState<"yes" | "no">("yes");
  const [padSame, setPadSame] = useState<"same" | "valid">("same");

  const p = padSame === "same" ? Math.floor(k / 2) : 0;
  const layers: ConvLayerSpec[] = [];
  for (let b = 0; b < blocks; b++) {
    const f = filters * 2 ** b; // classic pattern: double the filters after each pooling
    layers.push({ kind: "conv", k, s: 1, p, filters: f }, { kind: "conv", k, s: 1, p, filters: f });
    if (pool === "yes") layers.push({ kind: "pool", k: 2, s: 2, p: 0 });
  }
  const steps = shapeTrace(Number(input), 3, layers);
  const last = steps.at(-1)!;
  const invalid = steps.some((s) => s.size < 1);
  const convParams = steps.reduce((a, s) => a + s.params, 0);
  const flat = last.size * last.size * last.channels;
  const denseParams = invalid ? 0 : (flat + 1) * 10;
  const gapParams = (last.channels + 1) * 10;
  const maxC = Math.max(...steps.map((s) => s.channels));
  const maxS = Number(input);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Giriş ölçüsü"
          value={input}
          onChange={setInput}
          options={[
            { value: "28", label: "28×28" },
            { value: "32", label: "32×32" },
            { value: "64", label: "64×64" },
            { value: "224", label: "224×224" },
          ]}
        />
        <SegmentedControl
          label="Pooling"
          value={pool}
          onChange={setPool}
          options={[
            { value: "yes", label: "Hər blokdan sonra" },
            { value: "no", label: "Yoxdur" },
          ]}
        />
        <SegmentedControl
          label="Doldurma"
          value={padSame}
          onChange={setPadSame}
          options={[
            { value: "same", label: "same" },
            { value: "valid", label: "valid" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="overflow-x-auto p-3">
            <div className="flex min-w-max items-end gap-2" role="list" aria-label="Qatlar boyu tensor formaları">
              {steps.map((s, i) => {
                const h = Math.max(8, (Math.max(0, s.size) / maxS) * 180);
                const w = Math.max(6, (s.channels / maxC) * 46);
                return (
                  <div key={i} role="listitem" className="flex w-20 flex-col items-center gap-1 text-center">
                    <div
                      className="rounded-sm border"
                      style={{ height: h, width: w, background: s.label.startsWith("MaxPool") ? "var(--chart-3)" : i === 0 ? "var(--chart-2)" : "var(--chart-1)", opacity: s.size < 1 ? 0.2 : 0.75 }}
                      aria-hidden
                    />
                    <span className="text-[11px] font-medium leading-tight">{s.label}</span>
                    <span className="font-mono text-[11px] tabular-nums text-muted-foreground">
                      {s.size < 1 ? "xəta" : `${s.size}×${s.size}×${s.channels}`}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">RF {s.receptiveField}</span>
                  </div>
                );
              })}
            </div>
          </div>
        }
        controls={
          <>
            <SliderField label="Filtr ölçüsü (k)" value={k} min={1} max={7} step={2} onChange={setK} format={(v) => `${v}×${v}`} />
            <SliderField label="Blok sayı (hər biri 2 Conv)" value={blocks} min={1} max={5} onChange={setBlocks} />
            <SliderField label="İlk blokda filtr sayı" value={filters} min={8} max={64} step={8} onChange={setFilters} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Son forma" value={invalid ? "xəta" : `${last.size}×${last.size}×${last.channels}`} tone={invalid ? "bad" : "neutral"} />
              <Stat label="Qəbul sahəsi" value={`${last.receptiveField}×${last.receptiveField}`} />
              <Stat label="Conv parametrləri" value={convParams.toLocaleString("az")} />
              <Stat label="Flatten + Dense(10)" value={invalid ? "—" : denseParams.toLocaleString("az")} />
              <Stat label="Qlobal pooling + Dense(10)" value={gapParams.toLocaleString("az")} tone="good" />
            </div>
            <LiveRegion>
              Hər Conv qatının parametr sayı (k·k·C_giriş + 1)·filtr sayıdır — şəklin ölçüsündən asılı deyil. Pooling hər dəfə eni və hündürlüyü yarıya endirir, adətən bundan
              sonra filtrlərin sayı ikiqat artırılır. Qəbul sahəsi (RF) son qatın bir neyronunun girişdə “gördüyü” sahədir. Flatten ilə tam bağlı qat böyük şəkillərdə
              nəhəng ola bilər — qlobal orta pooling bunun əvəzinə hər kanalı bir ədədə endirir.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
