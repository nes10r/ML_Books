"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { discriminator, GAN_INITIAL, ganStep, normalPdf, targetPdf, type GanState, type GanTarget } from "@/lib/ml/generative";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const XS = Array.from({ length: 161 }, (_, i) => -5 + i * 0.0625);
const STEPS_PER_TICK = 10;

export default function Gan1dDemo() {
  const [target, setTarget] = useState<GanTarget>("unimodal");
  const [lr, setLr] = useState(0.05);
  const [{ state, trail }, setSim] = useState<{ state: GanState; trail: { mu: number; s: number }[] }>({ state: GAN_INITIAL, trail: [] });
  const [running, setRunning] = useState(false);

  const advance = (n: number, chunk: number) =>
    setSim(({ state: s0, trail: tr }) => {
      let cur = s0;
      const pts: { mu: number; s: number }[] = [];
      for (let i = 1; i <= n; i++) {
        cur = ganStep(cur, target, lr, lr);
        if (i % chunk === 0) pts.push({ mu: cur.mu, s: Math.exp(cur.logSigma) });
      }
      return { state: cur, trail: [...tr, ...pts].slice(-150) };
    });

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => advance(STEPS_PER_TICK, STEPS_PER_TICK), 60);
    return () => window.clearInterval(id);
    // advance only depends on target and lr, both listed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, target, lr]);

  const reset = (t = target) => {
    setTarget(t);
    setSim({ state: GAN_INITIAL, trail: [] });
    setRunning(false);
  };

  const sigma = Math.exp(state.logSigma);
  const yMax = 0.9;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Real məlumat"
          value={target}
          onChange={(v) => reset(v)}
          options={[
            { value: "unimodal", label: "Bir zirvə" },
            { value: "bimodal", label: "İki zirvə" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-2">
            <Plot height={320} xDomain={[-5, 5]} yDomain={[0, yMax]} xLabel="x" yLabel="Sıxlıq / D(x)" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(1)} ariaLabel={`Generator N(${state.mu.toFixed(2)}, ${sigma.toFixed(2)}²), addım ${state.step}.`}>
              {(s) => (
                <g clipPath={`url(#${s.clipId})`}>
                  <path d={`${linePath(XS.map((x) => ({ x, y: targetPdf(target, x) })), s)} L${s.x(5)},${s.y(0)} L${s.x(-5)},${s.y(0)} Z`} fill="var(--chart-1)" opacity={0.2} />
                  <path d={linePath(XS.map((x) => ({ x, y: targetPdf(target, x) })), s)} stroke="var(--chart-1)" strokeWidth={2} fill="none" />
                  <path d={linePath(XS.map((x) => ({ x, y: Math.min(yMax, normalPdf(x, state.mu, sigma)) })), s)} stroke="var(--chart-4)" strokeWidth={2.4} fill="none" />
                  <path d={linePath(XS.map((x) => ({ x, y: discriminator(state.w, x) * 0.8 })), s)} stroke="var(--chart-3)" strokeWidth={1.8} strokeDasharray="5 4" fill="none" />
                </g>
              )}
            </Plot>
            <Legend
              items={[
                { label: "Real paylanma", swatch: <rect x={1} y={3} width={12} height={8} fill="var(--chart-1)" opacity={0.4} /> },
                { label: "Generator", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-4)" strokeWidth={2.4} /> },
                { label: "Diskriminator D(x) × 0.8", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-3)" strokeDasharray="4 3" strokeWidth={2} /> },
              ]}
            />
            <Plot height={150} xDomain={[-4, 4]} yDomain={[0, 2]} xLabel="Generatorun ortası μ" yLabel="σ" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(1)} ariaLabel="Generator parametrlərinin trayektoriyası">
              {(s) => (
                <g>
                  {trail.length > 1 && <path d={linePath(trail.map((p) => ({ x: p.mu, y: p.s })), s)} stroke="var(--chart-4)" strokeWidth={1.5} fill="none" />}
                  <circle cx={s.x(state.mu)} cy={s.y(Math.min(2, sigma))} r={4} fill="var(--chart-4)" />
                </g>
              )}
            </Plot>
          </div>
        }
        controls={
          <>
            <SliderField label="Öyrənmə sürəti" value={lr} min={0.01} max={0.3} step={0.01} onChange={setLr} format={(v) => v.toFixed(2)} />
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => setRunning((r) => !r)}>
                {running ? <Pause /> : <Play />} {running ? "Dayandır" : "Təlim"}
              </Button>
              <Button size="sm" variant="outline" onClick={() => advance(200, 10)} disabled={running}>
                +200 addım
              </Button>
              <Button size="sm" variant="ghost" onClick={() => reset()}>
                <RotateCcw /> Sıfırla
              </Button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Addım" value={state.step} />
              <Stat label="Generator" value={`N(${state.mu.toFixed(2)}, ${sigma.toFixed(2)}²)`} />
            </div>
            <LiveRegion>
              Generator Qauss paylanmasıdır (2 parametr), diskriminator x və x²-ə görə logistik reqressiyadır. Onlar növbə ilə qradiyent addımları atır: diskriminator
              real və saxta nümunələri ayırmağı, generator onu aldatmağı öyrənir. Bir zirvəli məlumatda generator ortanı tez tapır, lakin σ adətən həqiqi qiymətdən
              (0.5) kiçik qalır — GAN-lar müxtəlifliyi azaltmağa meyllidir. İki zirvəli məlumatı bir Qauss təsvir edə bilmir: kiçik öyrənmə sürətində generator hər
              iki zirvəni geniş paylanma ilə “örtür” (kütlənin çoxu zirvələrin arasına düşür), böyük sürətdə isə zirvələr arasında atılır və bəzən birinə “çökür” —
              rejim çöküşünün sadə modeli.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
