"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { fitLinearRegression, fitPolynomialRidge, predictLinear, predictPolynomial, type Point } from "@/lib/ml/regression";
import { FERT } from "@/lib/ml/statquest-data";
import { foldAssignment, meanOf, mse, type Predictor } from "@/lib/ml/statquest";
import { cn } from "@/lib/utils";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

type ModelId = "line" | "quad";
const K_OPTIONS = ["2", "3", "4", "6", "8", "24"] as const;
type KOpt = (typeof K_OPTIONS)[number];
const SEED = 5;

const fitters: Record<ModelId, (pts: Point[]) => Predictor> = {
  line: (pts) => {
    const m = fitLinearRegression(pts);
    return (x) => predictLinear(m, x);
  },
  quad: (pts) => {
    const m = fitPolynomialRidge(pts, 2, 0, { xMin: 0, xMax: 10 });
    return (x) => predictPolynomial(m, x);
  },
};

export function kfold(k: number, model: ModelId) {
  const folds = foldAssignment(FERT.length, k, k === FERT.length ? 0 : SEED);
  const runs = Array.from({ length: k }, (_, f) => {
    const train = FERT.filter((_, i) => folds[i] !== f);
    const test = FERT.filter((_, i) => folds[i] === f);
    const fn = fitters[model](train);
    return { fn, test, error: mse(test, fn) };
  });
  return { folds, runs, mean: meanOf(runs.map((r) => r.error)) };
}

const XS = Array.from({ length: 100 }, (_, i) => 0.2 + (i / 99) * 9.7);

export default function SqKfoldVisualDemo() {
  const [kOpt, setKOpt] = useState<KOpt>("4");
  const [model, setModel] = useState<ModelId>("line");
  const [foldRaw, setFold] = useState(0);
  const k = Number(kOpt);
  const res = useMemo(() => kfold(k, model), [k, model]);
  const other = useMemo(() => kfold(k, model === "line" ? "quad" : "line"), [k, model]);
  const fold = Math.min(foldRaw, k - 1);
  const run = res.runs[fold]!;
  const maxErr = Math.max(...res.runs.map((r) => r.error), 0.01);

  return (
    <DemoLayout
      plot={
        <div className="space-y-4">
          <div>
            <p className="mb-1.5 text-xs text-muted-foreground">24 nöqtənin qatlara bölünməsi (x-ə görə sıralanıb). Tünd xanalar cari test qatıdır.</p>
            <div className="grid grid-cols-12 gap-1 sm:grid-cols-24" role="img" aria-label={`Qat ${fold + 1}: ${run.test.length} nöqtə test, ${FERT.length - run.test.length} nöqtə təlim`}>
              {res.folds.map((f, i) => (
                <div
                  key={i}
                  className={cn("h-6 rounded-sm border text-center font-mono text-[10px] leading-6", f === fold ? "border-transparent bg-[var(--chart-4)] text-white" : "bg-surface-muted text-muted-foreground")}
                >
                  {f + 1}
                </div>
              ))}
            </div>
          </div>
          <Plot height={260} xDomain={[0, 10]} yDomain={[0.5, 5]} xLabel="Gübrə (q)" yLabel="Məhsul (kq)" ariaLabel={`Qat ${fold + 1}, test MSE ${run.error.toFixed(3)}`}>
            {(s) => (
              <g>
                <path d={linePath(XS.map((x) => ({ x, y: run.fn(x) })), s)} stroke="var(--chart-1)" strokeWidth={2.4} fill="none" clipPath={`url(#${s.clipId})`} />
                {FERT.map((p, i) =>
                  res.folds[i] === fold ? (
                    <g key={i}>
                      <line x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(run.fn(p.x))} stroke="var(--chart-4)" strokeWidth={1.5} />
                      <rect x={s.x(p.x) - 5} y={s.y(p.y) - 5} width={10} height={10} fill="var(--surface)" stroke="var(--chart-4)" strokeWidth={2} />
                    </g>
                  ) : (
                    <circle key={i} cx={s.x(p.x)} cy={s.y(p.y)} r={4.5} fill="var(--muted-foreground)" opacity={0.6} />
                  ),
                )}
              </g>
            )}
          </Plot>
          <div aria-hidden className="flex h-20 items-end gap-1">
            {res.runs.map((r, i) => (
              <button
                key={i}
                type="button"
                tabIndex={-1}
                onClick={() => setFold(i)}
                className="flex-1 rounded-t"
                style={{ height: `${Math.max(4, (r.error / maxErr) * 100)}%`, background: i === fold ? "var(--chart-4)" : "var(--chart-grid)" }}
                title={`Qat ${i + 1}: ${r.error.toFixed(3)}`}
              />
            ))}
          </div>
          <p className="px-1 text-xs text-muted-foreground">Sütunlar: hər qatın test MSE-si. Onların ortası — çarpaz yoxlama balıdır.</p>
        </div>
      }
      controls={
        <>
          <SegmentedControl<KOpt>
            label="Qat sayı (k)"
            value={kOpt}
            onChange={(v) => {
              setKOpt(v);
              setFold(0);
            }}
            options={K_OPTIONS.map((v) => ({ value: v, label: v === "24" ? "LOO" : v }))}
          />
          <SegmentedControl<ModelId>
            label="Model"
            value={model}
            onChange={setModel}
            options={[
              { value: "line", label: "Düz xətt" },
              { value: "quad", label: "Əyri" },
            ]}
          />
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" aria-label="Əvvəlki qat" onClick={() => setFold((fold - 1 + k) % k)}>
              <ChevronLeft />
            </Button>
            <span className="flex-1 text-center text-sm font-medium">
              Qat {fold + 1} / {k}
            </span>
            <Button size="sm" variant="outline" aria-label="Növbəti qat" onClick={() => setFold((fold + 1) % k)}>
              <ChevronRight />
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Bu qatın test MSE-si" value={run.error.toFixed(3)} />
            <Stat label={`${k}-qat CV ortası`} value={res.mean.toFixed(3)} />
            <Stat label={model === "line" ? "Əyrinin CV ortası" : "Xəttin CV ortası"} value={other.mean.toFixed(3)} />
            <Stat label="Qalib" value={res.mean < other.mean ? (model === "line" ? "Xətt" : "Əyri") : model === "line" ? "Əyri" : "Xətt"} tone="good" />
          </div>
          <LiveRegion>
            {k === FERT.length
              ? "Bir-kənarda (LOO): hər dəfə yalnız 1 nöqtə test olunur, model 24 dəfə öyrədilir."
              : `${k}-qat: məlumat ${k} bərabər hissəyə bölünür; hər hissə bir dəfə test, qalan ${k - 1} hissə təlim olur.`}{" "}
            Hər nöqtə düz bir dəfə test edilir, buna görə nəticə bir bölgünün şansından asılı olmur.
          </LiveRegion>
        </>
      }
    />
  );
}
