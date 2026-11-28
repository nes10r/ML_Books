"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { scheduleLr, type ScheduleId } from "@/lib/ml/optim2d";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const SCHEDULES: { id: ScheduleId; label: string; text: string }[] = [
  { id: "constant", label: "Sabit", text: "Sabit öyrənmə sürəti: sadədir, lakin sonda minimum ətrafında “titrəyir” — kiçik addımlarla incə tənzimləmə olmur." },
  { id: "exponential", label: "Eksponensial", text: "Eksponensial azalma: hər dövr η sabit əmsala vurulur (burada bütün təlim boyu 10 dəfə azalır)." },
  { id: "step", label: "Pilləli", text: "Pilləli (step) azalma: müəyyən dövrlərdə η yarıya enir. Klassik və sadə; performansa görə azaltma (ReduceLROnPlateau) da oxşar görünür, sadəcə pillələr validasiya itkisi dayananda baş verir." },
  { id: "cosine", label: "Kosinus", text: "Kosinus azalması: η yarım kosinus dalğası boyunca hamar şəkildə sıfıra enir. Müasir şəbəkələrdə çox populyardır." },
  { id: "warmup-cosine", label: "İsinmə + kosinus", text: "İsinmə (warmup): ilk dövrlərdə η sıfırdan maksimuma xətti qalxır, sonra kosinusla azalır. Böyük paketlər və transformerlər üçün demək olar ki, standartdır — təlimin qeyri-sabit başlanğıcının qarşısını alır." },
  { id: "one-cycle", label: "1cycle", text: "1cycle: η əvvəlcə maksimuma qalxır (təlimin ~30%-i), sonra çox kiçik qiymətə enir. Tez-tez daha az dövrdə daha yaxşı nəticə verir." },
  { id: "restarts", label: "Yenidən başlatma", text: "Yenidən başlatmalı kosinus (SGDR): η periodik olaraq maksimuma qaytarılır, hər dövr əvvəlkindən iki dəfə uzundur. Sıçrayışlar modeli pis yerli minimumlardan çıxara bilər." },
];

export default function LrSchedulesDemo() {
  const [id, setId] = useState<ScheduleId>("cosine");
  const [epochs, setEpochs] = useState(50);
  const [eta, setEta] = useState(0.1);
  const T = epochs;
  const curve = (sid: ScheduleId) => Array.from({ length: T }, (_, t) => ({ x: t, y: scheduleLr(sid, t, T, eta) }));
  const cur = curve(id);
  const selected = SCHEDULES.find((s) => s.id === id)!;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl label="Cədvəl" value={id} onChange={setId} options={SCHEDULES.map((s) => ({ value: s.id, label: s.label }))} />
      </div>
      <DemoLayout
        plot={
          <Plot height={340} xDomain={[0, T - 1]} yDomain={[0, eta * 1.08]} xLabel="Dövr (epoch)" yLabel="Öyrənmə sürəti η" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(eta < 0.05 ? 3 : 2)} ariaLabel={`${selected.label} cədvəli: η ${cur[0]!.y.toFixed(3)}-dən ${cur.at(-1)!.y.toFixed(4)}-ə.`}>
            {(s) => (
              <g>
                {SCHEDULES.filter((o) => o.id !== id).map((o) => (
                  <path key={o.id} d={linePath(curve(o.id), s)} stroke="var(--muted-foreground)" strokeOpacity={0.25} strokeWidth={1.3} fill="none" />
                ))}
                <path d={linePath(cur, s)} stroke="var(--chart-4)" strokeWidth={2.8} fill="none" />
              </g>
            )}
          </Plot>
        }
        controls={
          <>
            <SliderField label="Dövr sayı" value={epochs} min={20} max={100} step={5} onChange={setEpochs} />
            <SliderField label="Maksimal η" value={eta} min={0.01} max={0.5} step={0.01} onChange={setEta} format={(v) => v.toFixed(2)} />
            <div className="grid grid-cols-3 gap-2">
              <Stat label="Başlanğıc" value={cur[0]!.y.toFixed(4)} />
              <Stat label="Orta" value={cur[Math.floor(T / 2)]!.y.toFixed(4)} />
              <Stat label="Son" value={cur.at(-1)!.y.toFixed(4)} />
            </div>
            <LiveRegion>{selected.text}</LiveRegion>
          </>
        }
      />
    </div>
  );
}
