"use client";

import { RotateCcw, SkipForward, StepForward } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SliderField } from "@/components/ui/slider-field";
import { GD3 } from "@/lib/ml/statquest-data";
import { gradientDescent, line, ssr } from "@/lib/ml/statquest";
import { LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const SLOPE = 2.5;
const ssrAt = (b: number) => ssr(GD3, line(b, SLOPE));
const BS = Array.from({ length: 141 }, (_, i) => -3 + i * 0.05);

export function interceptPath(start: number, lr: number) {
  return gradientDescent(GD3, { intercept: start, slope: SLOPE }, lr, { fitSlope: false, maxSteps: 60 });
}

export default function SqGdInterceptDemo() {
  const [lr, setLr] = useState(0.1);
  const [start, setStart] = useState(0);
  const [stepRaw, setStep] = useState(0);
  const path = useMemo(() => interceptPath(start, lr), [start, lr]);
  const step = Math.min(stepRaw, path.length - 1);
  const cur = path[step]!;
  const diverging = path.at(-1)!.ssr > path[0]!.ssr;
  const yMax = 40;
  const restart = (fn: () => void) => {
    fn();
    setStep(0);
  };

  return (
    <div className="space-y-4 p-3 sm:p-4">
      <div className="grid gap-3 md:grid-cols-2">
        <figure className="min-w-0">
          <figcaption className="mb-1 text-center text-sm font-medium">Məlumat və cari xətt (meyl = 2.5 sabit)</figcaption>
          <Plot height={280} width={380} xDomain={[0, 4]} yDomain={[0, 12]} xLabel="x" yLabel="y" ariaLabel={`Kəsişmə ${cur.intercept.toFixed(3)}`}>
            {(s) => (
              <g>
                <g clipPath={`url(#${s.clipId})`}>
                  {GD3.map((p) => (
                    <line key={p.x} x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(cur.intercept + SLOPE * p.x)} stroke="var(--chart-4)" strokeWidth={2} />
                  ))}
                  <line x1={s.x(0)} y1={s.y(cur.intercept)} x2={s.x(4)} y2={s.y(cur.intercept + SLOPE * 4)} stroke="var(--chart-1)" strokeWidth={2.5} />
                </g>
                {GD3.map((p) => (
                  <circle key={p.x} cx={s.x(p.x)} cy={s.y(p.y)} r={6} fill="var(--foreground)" />
                ))}
              </g>
            )}
          </Plot>
        </figure>
        <figure className="min-w-0">
          <figcaption className="mb-1 text-center text-sm font-medium">SSR kəsişmənin funksiyası kimi</figcaption>
          <Plot height={280} width={380} xDomain={[-3, 4]} yDomain={[0, yMax]} xLabel="Kəsişmə" yLabel="SSR" ariaLabel={`SSR ${cur.ssr.toFixed(3)}, törəmə ${cur.dIntercept.toFixed(3)}`}>
            {(s) => (
              <g>
                <path d={linePath(BS.map((b) => ({ x: b, y: ssrAt(b) })), s)} stroke="var(--chart-1)" strokeWidth={2.2} fill="none" clipPath={`url(#${s.clipId})`} />
                <g clipPath={`url(#${s.clipId})`}>
                  <line x1={s.x(cur.intercept - 1)} y1={s.y(cur.ssr - cur.dIntercept)} x2={s.x(cur.intercept + 1)} y2={s.y(cur.ssr + cur.dIntercept)} stroke="var(--chart-3)" strokeWidth={2} />
                  {path.slice(0, step + 1).map((p, i) => (
                    <circle key={i} cx={s.x(p.intercept)} cy={s.y(p.ssr)} r={i === step ? 6.5 : 3.5} fill={i === step ? "var(--chart-3)" : "var(--chart-2)"} stroke={i === step ? "var(--surface)" : "none"} strokeWidth={2} />
                  ))}
                </g>
              </g>
            )}
          </Plot>
        </figure>
      </div>
      <div className="grid gap-4 md:grid-cols-[1fr_1fr]">
        <div className="space-y-4">
          <SliderField label="Öyrənmə sürəti" value={lr} min={0.01} max={0.4} step={0.01} onChange={(v) => restart(() => setLr(v))} format={(v) => v.toFixed(2)} />
          <SliderField label="Başlanğıc kəsişmə" value={start} min={-3} max={4} step={0.5} onChange={(v) => restart(() => setStart(v))} format={(v) => v.toFixed(1)} />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setStep((s) => Math.min(s + 1, path.length - 1))} disabled={step >= path.length - 1}>
              <StepForward /> Bir addım
            </Button>
            <Button size="sm" variant="outline" onClick={() => setStep(path.length - 1)}>
              <SkipForward /> Sona qədər
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setStep(0)}>
              <RotateCcw /> Sıfırla
            </Button>
          </div>
        </div>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Addım" value={`${step} / ${path.length - 1}`} />
            <Stat label="Kəsişmə" value={cur.intercept.toFixed(4)} />
            <Stat label="Törəmə dSSR/dkəsişmə" value={cur.dIntercept.toFixed(4)} />
            <Stat label="Addım ölçüsü = törəmə × sürət" value={cur.stepIntercept.toFixed(4)} />
          </div>
          <LiveRegion>
            {diverging
              ? "Öyrənmə sürəti çox böyükdür: hər addım minimumu aşıb o biri tərəfə daha uzağa düşür, SSR artır — alqoritm dağılır."
              : step === 0
                ? `Başlanğıcda törəmə ${cur.dIntercept.toFixed(2)}-dir. Yeni kəsişmə = köhnə − addım ölçüsü. “Bir addım” düyməsini basın.`
                : step === path.length - 1
                  ? `${step} addımdan sonra addım ölçüsü 0.001-dən kiçikdir — dayanırıq. Kəsişmə ≈ ${cur.intercept.toFixed(3)} (dəqiq həll: 1).`
                  : `Minimuma yaxınlaşdıqca əyri düzlənir, törəmə kiçilir və addımlar da avtomatik kiçilir.`}
          </LiveRegion>
        </div>
      </div>
    </div>
  );
}
