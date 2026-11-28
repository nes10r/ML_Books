"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import type { CsvRow } from "@/lib/data/csv";
import { METRO_URL, toMetro, type MetroDay } from "@/lib/data/metro";
import { fitAR, meanAbsError, predictAR } from "@/lib/ml/sequence";
import { DatasetGate } from "./dataset-gate";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

type Method = "naive" | "seasonal" | "weekly-mean" | "ar";
const METHODS: { id: Method; label: string; color: string }[] = [
  { id: "naive", label: "Sadəlövh (dünən)", color: "var(--chart-2)" },
  { id: "seasonal", label: "Mövsümi (7 gün əvvəl)", color: "var(--chart-3)" },
  { id: "weekly-mean", label: "4 həftənin ortası", color: "var(--chart-5)" },
  { id: "ar", label: "Xətti AR (28 gecikmə)", color: "var(--chart-4)" },
];

const parse = ([rows]: CsvRow[][]) => toMetro(rows!);

function predict(m: Method, t: number, y: readonly number[], coef: number[] | null): number {
  switch (m) {
    case "naive":
      return y[t - 1]!;
    case "seasonal":
      return y[t - 7]!;
    case "weekly-mean":
      return (y[t - 7]! + y[t - 14]! + y[t - 21]! + y[t - 28]!) / 4;
    case "ar":
      return coef ? predictAR(coef, y, t) : y[t - 7]!;
  }
}

export default function ForecastingBaselinesDemo() {
  return <DatasetGate urls={[METRO_URL]} parse={parse}>{(days) => <Inner days={days} />}</DatasetGate>;
}

function Inner({ days }: { days: MetroDay[] }) {
  const [method, setMethod] = useState<Method>("seasonal");
  const [start, setStart] = useState(60);
  const span = 56;
  const y = useMemo(() => days.map((d) => d.riders), [days]);
  const testStart = useMemo(() => days.findIndex((d) => d.date === "2024-01-01"), [days]);
  const coef = useMemo(() => fitAR(y, 28, 28, testStart), [y, testStart]);

  const maes = useMemo(() => {
    const idx = Array.from({ length: y.length - testStart }, (_, i) => testStart + i);
    return Object.fromEntries(METHODS.map((m) => [m.id, meanAbsError(idx.map((t) => predict(m.id, t, y, coef)), idx.map((t) => y[t]!))])) as Record<Method, number>;
  }, [y, testStart, coef]);

  const from = testStart + start;
  const to = Math.min(y.length, from + span);
  const visible = Array.from({ length: to - from }, (_, i) => from + i);
  const sel = METHODS.find((m) => m.id === method)!;
  const holidays = visible.filter((t) => days[t]!.holiday);
  const best = METHODS.reduce((a, b) => (maes[b.id] < maes[a.id] ? b : a));

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl label="Üsul" value={method} onChange={setMethod} options={METHODS.map((m) => ({ value: m.id, label: m.label }))} />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-2">
            <Plot
              height={340}
              xDomain={[from, to - 1]}
              yDomain={[150, 580]}
              xLabel={`${days[from]!.date} – ${days[to - 1]!.date}`}
              yLabel="Sərnişin (min)"
              formatX={(v) => days[Math.round(v)]?.date.slice(5) ?? ""}
              formatY={(v) => v.toFixed(0)}
              ariaLabel={`${sel.label} proqnozu və həqiqi sərnişin sayı. 2024 üzrə MAE ${maes[method].toFixed(1)} min.`}
            >
              {(s) => (
                <g>
                  {holidays.map((t) => (
                    <rect key={t} x={s.x(t - 0.5)} y={s.y(580)} width={s.x(t + 0.5) - s.x(t - 0.5)} height={s.y(150) - s.y(580)} fill="var(--warning-soft)" />
                  ))}
                  <path d={linePath(visible.map((t) => ({ x: t, y: y[t]! })), s)} stroke="var(--chart-1)" strokeWidth={2.2} fill="none" />
                  {visible.map((t) => (
                    <circle key={t} cx={s.x(t)} cy={s.y(y[t]!)} r={2.4} fill="var(--chart-1)" />
                  ))}
                  <path d={linePath(visible.map((t) => ({ x: t, y: predict(method, t, y, coef) })), s)} stroke={sel.color} strokeWidth={2.2} strokeDasharray="6 4" fill="none" />
                </g>
              )}
            </Plot>
            <Legend
              items={[
                { label: "Həqiqi", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-1)" strokeWidth={2.2} /> },
                { label: "1 gün qabağa proqnoz", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke={sel.color} strokeWidth={2.2} strokeDasharray="4 3" /> },
                { label: "Bayram günü", swatch: <rect x={2} y={1} width={10} height={12} fill="var(--warning-soft)" /> },
              ]}
            />
          </div>
        }
        controls={
          <>
            <SliderField label="Pəncərənin başlanğıcı (2024, gün)" value={start} min={0} max={366 - span} onChange={setStart} />
            <table className="w-full text-sm" aria-label="2024 üzrə MAE">
              <thead>
                <tr className="text-left text-xs text-muted-foreground">
                  <th className="font-medium">Üsul</th>
                  <th className="text-right font-medium">MAE (2024)</th>
                </tr>
              </thead>
              <tbody>
                {METHODS.map((m) => (
                  <tr key={m.id} className={m.id === method ? "font-semibold" : undefined}>
                    <td>{m.label}</td>
                    <td className="text-right font-mono tabular-nums">{maes[m.id].toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Seçilmiş üsulun MAE-si" value={maes[method].toFixed(2)} />
              <Stat label="Ən yaxşı" value={best.label} tone="good" />
            </div>
            <LiveRegion>
              Sıranın güclü həftəlik mövsümiliyi var (həftəsonu sərnişin azdır), ona görə “dünənki qiymət” bazar ertəsi və şənbə günləri böyük səhv edir. 7 gün əvvəlki
              qiymət bu naxışı tutur. Xətti avtoreqressiya (2021–2023 üzrə ən kiçik kvadratlarla öyrədilib) son 28 günün çəkili cəmidir. Bayramlarda bütün üsullar
              səhv edir — onları proqnozlaşdırmaq üçün təqvim məlumatı lazımdır.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
