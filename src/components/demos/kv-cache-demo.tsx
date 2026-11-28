"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const PROMPT = 4;
const MAX = 16;

export default function KvCacheDemo() {
  const [step, setStep] = useState(5);
  const [mode, setMode] = useState<"cache" | "nocache">("cache");
  const T = PROMPT + step; // tokens processed so far (after this step)
  // cumulative K/V projections computed during generation of `step` new tokens
  const kvNoCache = (n: number) => Array.from({ length: n }, (_, i) => PROMPT + i + 1).reduce((a, b) => a + b, PROMPT);
  const kvCache = (n: number) => PROMPT + n;
  const scoresNoCache = (n: number) => Array.from({ length: n }, (_, i) => (PROMPT + i + 1) ** 2).reduce((a, b) => a + b, PROMPT ** 2);
  const scoresCache = (n: number) => Array.from({ length: n }, (_, i) => PROMPT + i + 1).reduce((a, b) => a + b, PROMPT ** 2);
  const cell = 22;
  const curve = Array.from({ length: MAX + 1 }, (_, n) => ({ n, a: scoresNoCache(n), b: scoresCache(n) }));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Rejim"
          value={mode}
          onChange={setMode}
          options={[
            { value: "cache", label: "KV-keşlə" },
            { value: "nocache", label: "Keşsiz" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-3 p-2">
            <svg width={(PROMPT + MAX) * cell + 80} height={3 * cell + 40} className="max-w-full" role="img" aria-label={`Addım ${step}: ${T} token, ${mode === "cache" ? "yalnız yeni tokenin" : "bütün tokenlərin"} açar və qiymətləri hesablanır.`}>
              {["token", "K", "V"].map((row, r) => (
                <text key={row} x={50} y={18 + r * (cell + 6) + cell / 2} textAnchor="end" fontSize={11} fill="var(--muted-foreground)">
                  {row}
                </text>
              ))}
              {Array.from({ length: T }, (_, t) => {
                const isNew = t === T - 1;
                const recomputed = mode === "nocache" || isNew;
                return (
                  <g key={t}>
                    <rect x={60 + t * cell} y={10} width={cell - 3} height={cell} rx={4} fill={t < PROMPT ? "var(--chart-2)" : "var(--chart-1)"} opacity={isNew ? 1 : 0.55} />
                    {[1, 2].map((r) => (
                      <rect key={r} x={60 + t * cell} y={10 + r * (cell + 6)} width={cell - 3} height={cell} rx={4} fill={recomputed ? "var(--chart-4)" : "var(--surface-muted)"} stroke="var(--border)" />
                    ))}
                  </g>
                );
              })}
            </svg>
            <p className="text-xs text-muted-foreground">Narıncı: bu addımda yenidən hesablanan açar/qiymətlər. Boz: keşdən götürülən. Sarı: sorğu (prompt) tokenləri.</p>
            <Plot height={180} xDomain={[0, MAX]} yDomain={[0, scoresNoCache(MAX) * 1.05]} xLabel="Yaradılan token sayı" yLabel="Diqqət skorları (cəmi)" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(0)} ariaLabel="Keşli və keşsiz generasiyada diqqət hesablamalarının artımı">
              {(s) => (
                <g>
                  <path d={linePath(curve.map((c) => ({ x: c.n, y: c.a })), s)} stroke="var(--chart-4)" strokeWidth={2.2} fill="none" />
                  <path d={linePath(curve.map((c) => ({ x: c.n, y: c.b })), s)} stroke="var(--chart-1)" strokeWidth={2.2} fill="none" />
                  <line x1={s.x(step)} y1={s.y(0)} x2={s.x(step)} y2={s.y(scoresNoCache(MAX))} stroke="var(--muted-foreground)" strokeDasharray="3 3" />
                </g>
              )}
            </Plot>
          </div>
        }
        controls={
          <>
            <SliderField label="Generasiya addımı" value={step} min={0} max={MAX} onChange={setStep} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="K/V hesablamaları (cəmi)" value={mode === "cache" ? kvCache(step) : kvNoCache(step)} />
              <Stat label="Diqqət skorları (cəmi)" value={mode === "cache" ? scoresCache(step) : scoresNoCache(step)} tone={mode === "cache" ? "good" : "bad"} />
              <Stat label="Keşdə saxlanılan K/V" value={mode === "cache" ? T : 0} />
            </div>
            <LiveRegion>
              Dekodlayıcı hər addımda bir yeni token yaradır. Səbəbli maska sayəsində köhnə tokenlərin açar və qiymətləri dəyişmir — onları yenidən hesablamaq israfdır.
              KV-keş onları yaddaşda saxlayır: hər addımda yalnız yeni tokenin K, V və sorğusu hesablanır və sorğu bütün keşlənmiş açarlarla müqayisə olunur. Hesablama
              kvadratikdən xəttiyə enir, bunun qarşılığında yaddaş tokenlərin sayı ilə böyüyür.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
