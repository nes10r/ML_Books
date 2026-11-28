"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { fitLinearRegression, predictLinear } from "@/lib/ml/regression";
import { PASS_MARK, STUDY } from "@/lib/ml/statquest-data";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { CLASS_COLORS, Marker, Plot } from "./plot";

type Mode = "regression" | "classification";

const model = fitLinearRegression(STUDY);
const passed = (y: number) => y >= PASS_MARK;

/** Best single hours threshold for "pass" (first one with maximal training accuracy). */
export function bestThreshold(): { threshold: number; correct: number } {
  const xs = STUDY.map((p) => p.x).sort((a, b) => a - b);
  let best = { threshold: xs[0]!, correct: -1 };
  for (let i = 0; i < xs.length - 1; i++) {
    const t = (xs[i]! + xs[i + 1]!) / 2;
    const correct = STUDY.filter((p) => (p.x > t) === passed(p.y)).length;
    if (correct > best.correct) best = { threshold: t, correct };
  }
  return best;
}
const rule = bestThreshold();

export default function SqPredictionClassificationDemo() {
  const [mode, setMode] = useState<Mode>("regression");
  const [hours, setHours] = useState(3.8);
  const predicted = predictLinear(model, hours);
  const willPass = hours > rule.threshold;

  return (
    <DemoLayout
      plot={
        <div>
          <Plot
            height={340}
            xDomain={[0, 6]}
            yDomain={[20, 100]}
            xLabel="Dərs saatı (gündə)"
            yLabel="İmtahan balı"
            ariaLabel={
              mode === "regression"
                ? `Reqressiya: ${hours.toFixed(1)} saat üçün proqnoz ${predicted.toFixed(1)} bal`
                : `Təsnifat: ${hours.toFixed(1)} saat → ${willPass ? "keçər" : "keçməz"}`
            }
          >
            {(s) => (
              <g>
                {mode === "regression" ? (
                  <>
                    <line x1={s.x(0)} y1={s.y(predictLinear(model, 0))} x2={s.x(6)} y2={s.y(predictLinear(model, 6))} stroke="var(--chart-1)" strokeWidth={2.5} />
                    <line x1={s.x(hours)} x2={s.x(hours)} y1={s.y(20)} y2={s.y(predicted)} stroke="var(--chart-3)" strokeDasharray="4 4" />
                    <line x1={s.x(0)} x2={s.x(hours)} y1={s.y(predicted)} y2={s.y(predicted)} stroke="var(--chart-3)" strokeDasharray="4 4" />
                    <circle cx={s.x(hours)} cy={s.y(predicted)} r={7} fill="var(--chart-3)" stroke="var(--surface)" strokeWidth={2} />
                  </>
                ) : (
                  <>
                    <rect x={s.x(rule.threshold)} y={s.y(100)} width={s.x(6) - s.x(rule.threshold)} height={s.y(20) - s.y(100)} fill="var(--chart-2)" opacity={0.08} />
                    <line x1={s.x(0)} x2={s.x(6)} y1={s.y(PASS_MARK)} y2={s.y(PASS_MARK)} stroke="var(--muted-foreground)" strokeDasharray="2 4" />
                    <text x={s.x(0.1)} y={s.y(PASS_MARK) - 6} fontSize={11} fill="var(--muted-foreground)">
                      keçid balı {PASS_MARK}
                    </text>
                    <line x1={s.x(rule.threshold)} x2={s.x(rule.threshold)} y1={s.y(20)} y2={s.y(100)} stroke="var(--chart-2)" strokeWidth={2} />
                    <line x1={s.x(hours)} x2={s.x(hours)} y1={s.y(20)} y2={s.y(100)} stroke="var(--chart-3)" strokeDasharray="4 4" />
                  </>
                )}
                {STUDY.map((p) => (
                  <Marker key={p.x} cx={s.x(p.x)} cy={s.y(p.y)} cls={mode === "classification" && passed(p.y) ? 1 : 0} size={6} />
                ))}
              </g>
            )}
          </Plot>
          <Legend
            items={
              mode === "regression"
                ? [
                    { label: "Tələbələr (təlim məlumatı)", swatch: <circle cx={7} cy={7} r={4} fill={CLASS_COLORS[0]} /> },
                    { label: "Öyrənilmiş xətt", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-1)" strokeWidth={2.5} /> },
                    { label: "Yeni tələbə üçün proqnoz", swatch: <circle cx={7} cy={7} r={4} fill="var(--chart-3)" /> },
                  ]
                : [
                    { label: "Kəsildi", swatch: <circle cx={7} cy={7} r={4} fill={CLASS_COLORS[0]} /> },
                    { label: "Keçdi", swatch: <rect x={3} y={3} width={8} height={8} fill={CLASS_COLORS[1]} /> },
                    { label: "Öyrənilmiş sərhəd", swatch: <line x1={7} y1={0} x2={7} y2={14} stroke="var(--chart-2)" strokeWidth={2} /> },
                  ]
            }
          />
        </div>
      }
      controls={
        <>
          <SegmentedControl<Mode>
            label="Məsələ növü"
            value={mode}
            onChange={setMode}
            options={[
              { value: "regression", label: "Proqnoz" },
              { value: "classification", label: "Təsnifat" },
            ]}
          />
          <SliderField label="Yeni tələbənin dərs saatı" value={hours} min={0} max={6} step={0.1} onChange={setHours} format={(v) => `${v.toFixed(1)} saat`} />
          {mode === "regression" ? (
            <div className="grid grid-cols-1 gap-2">
              <Stat label="Proqnoz edilən bal" value={predicted.toFixed(1)} />
              <Stat label="Öyrənilmiş qayda" value={`bal ≈ ${model.intercept.toFixed(1)} + ${model.slope.toFixed(1)} × saat`} />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-2">
              <Stat label="Qərar" value={willPass ? "Keçər" : "Keçməz"} tone={willPass ? "good" : "bad"} />
              <Stat label="Öyrənilmiş qayda" value={`saat > ${rule.threshold.toFixed(2)} → keçər`} />
              <Stat label="Təlim məlumatında düzgün" value={`${rule.correct}/${STUDY.length}`} />
            </div>
          )}
          <LiveRegion>
            {mode === "regression"
              ? `Proqnoz məsələsində cavab ədəddir: ${hours.toFixed(1)} saat oxuyan tələbə üçün model ${predicted.toFixed(1)} bal gözləyir.`
              : `Təsnifatda cavab kateqoriyadır. Bu sadə qayda 10 tələbədən ${rule.correct}-ni düz təsnif edir — 3.5 saat oxuyub kəsilən tələbəni heç bir tək sərhəd düzgün ayıra bilmir.`}
          </LiveRegion>
        </>
      }
    />
  );
}
