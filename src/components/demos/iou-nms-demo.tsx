"use client";

import { useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { iou, nms, type Box } from "@/lib/ml/vision";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";

// Candidate detections a detector might output for two objects (a cat-like blob and a ball), coordinates in a 400×260 scene
const CANDIDATES: (Box & { score: number })[] = [
  { x1: 40, y1: 50, x2: 190, y2: 210, score: 0.92 },
  { x1: 52, y1: 40, x2: 200, y2: 200, score: 0.85 },
  { x1: 30, y1: 64, x2: 172, y2: 222, score: 0.71 },
  { x1: 60, y1: 70, x2: 170, y2: 200, score: 0.44 },
  { x1: 250, y1: 110, x2: 350, y2: 210, score: 0.88 },
  { x1: 262, y1: 102, x2: 366, y2: 204, score: 0.63 },
  { x1: 240, y1: 126, x2: 330, y2: 222, score: 0.57 },
  { x1: 180, y1: 30, x2: 260, y2: 100, score: 0.22 },
];
const TRUTH: Box[] = [
  { x1: 45, y1: 52, x2: 188, y2: 206 },
  { x1: 255, y1: 108, x2: 352, y2: 208 },
];

export default function IouNmsDemo() {
  const [iouThr, setIouThr] = useState(0.5);
  const [scoreThr, setScoreThr] = useState(0.3);
  const [shift, setShift] = useState(30);

  const kept = nms(CANDIDATES, CANDIDATES.map((c) => c.score), iouThr, scoreThr);
  const keptSet = new Set(kept);
  // IoU calculator: ground-truth box vs. a copy shifted to the right
  const a = TRUTH[1]!;
  const b: Box = { x1: a.x1 + shift, y1: a.y1, x2: a.x2 + shift, y2: a.y2 };
  const iouAB = iou(a, b);
  const matched = kept.filter((i) => TRUTH.some((t) => iou(t, CANDIDATES[i]!) >= 0.5)).length;

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <svg viewBox="0 0 400 260" className="w-full rounded-md border bg-[var(--surface)]" role="img" aria-label={`${CANDIDATES.length} namizəd qutudan NMS sonrası ${kept.length} qutu qaldı.`}>
            <circle cx={115} cy={130} r={70} fill="var(--surface-muted)" />
            <circle cx={302} cy={158} r={48} fill="var(--surface-muted)" />
            {TRUTH.map((t, i) => (
              <rect key={`t${i}`} x={t.x1} y={t.y1} width={t.x2 - t.x1} height={t.y2 - t.y1} fill="none" stroke="var(--success)" strokeWidth={2} strokeDasharray="6 4" />
            ))}
            {CANDIDATES.map((c, i) => {
              const k = keptSet.has(i);
              const below = c.score < scoreThr;
              return (
                <g key={i} opacity={below ? 0.15 : k ? 1 : 0.35}>
                  <rect x={c.x1} y={c.y1} width={c.x2 - c.x1} height={c.y2 - c.y1} fill="none" stroke={k ? "var(--chart-4)" : "var(--muted-foreground)"} strokeWidth={k ? 2.6 : 1.3} />
                  <rect x={c.x1} y={c.y1 - 14} width={34} height={14} fill={k ? "var(--chart-4)" : "var(--muted-foreground)"} />
                  <text x={c.x1 + 3} y={c.y1 - 3} fontSize={10} fill="var(--surface)" className="font-mono">
                    {c.score.toFixed(2)}
                  </text>
                </g>
              );
            })}
          </svg>
          <Legend
            items={[
              { label: "NMS sonrası saxlanılan", swatch: <rect x={1} y={2} width={12} height={10} fill="none" stroke="var(--chart-4)" strokeWidth={2.4} /> },
              { label: "Silinən / hədd altında", swatch: <rect x={1} y={2} width={12} height={10} fill="none" stroke="var(--muted-foreground)" /> },
              { label: "Həqiqi qutu", swatch: <rect x={1} y={2} width={12} height={10} fill="none" stroke="var(--success)" strokeDasharray="3 2" strokeWidth={2} /> },
            ]}
          />
          <svg viewBox="0 0 400 120" className="w-full rounded-md border bg-[var(--surface)]" role="img" aria-label={`İki qutunun IoU-su ${iouAB.toFixed(2)}.`}>
            {(() => {
              const sx = (v: number) => (v - 200) * 0.9 + 20;
              const sy = (v: number) => (v - 100) * 0.9 + 6;
              const ix1 = Math.max(a.x1, b.x1);
              const ix2 = Math.min(a.x2, b.x2);
              return (
                <g>
                  <rect x={sx(a.x1)} y={sy(a.y1)} width={(a.x2 - a.x1) * 0.9} height={(a.y2 - a.y1) * 0.9} fill="var(--chart-1)" opacity={0.25} stroke="var(--chart-1)" />
                  <rect x={sx(b.x1)} y={sy(b.y1)} width={(b.x2 - b.x1) * 0.9} height={(b.y2 - b.y1) * 0.9} fill="var(--chart-4)" opacity={0.25} stroke="var(--chart-4)" />
                  {ix2 > ix1 && <rect x={sx(ix1)} y={sy(a.y1)} width={(ix2 - ix1) * 0.9} height={(a.y2 - a.y1) * 0.9} fill="var(--chart-3)" opacity={0.55} />}
                  <text x={390} y={60} textAnchor="end" fontSize={13} className="font-mono" fill="var(--foreground)">
                    IoU = {iouAB.toFixed(3)}
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>
      }
      controls={
        <>
          <SliderField label="NMS IoU həddi" value={iouThr} min={0.1} max={0.95} step={0.05} onChange={setIouThr} format={(v) => v.toFixed(2)} />
          <SliderField label="Əminlik həddi" value={scoreThr} min={0} max={0.9} step={0.05} onChange={setScoreThr} format={(v) => v.toFixed(2)} />
          <SliderField label="İkinci qutunun sürüşməsi (IoU)" value={shift} min={0} max={110} onChange={setShift} format={(v) => `${v} px`} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Saxlanılan qutu" value={kept.length} tone={kept.length === 2 && matched === 2 ? "good" : "neutral"} />
            <Stat label="Həqiqi obyekt" value={2} />
            <Stat label="İki qutunun IoU-su" value={iouAB.toFixed(3)} />
          </div>
          <LiveRegion>
            NMS əminliyə görə sıralanmış qutulardan ən güclüsünü saxlayır və onunla IoU-su həddən böyük olan bütün qutuları silir; sonra növbəti ən güclüyə keçir. Çox
            aşağı hədd yaxın yerləşmiş fərqli obyektləri birləşdirə, çox yüksək hədd isə eyni obyektə bir neçə qutu saxlaya bilər. IoU = kəsişmənin sahəsi / birləşmənin
            sahəsi.
          </LiveRegion>
        </>
      }
    />
  );
}
