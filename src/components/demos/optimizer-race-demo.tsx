"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { SURFACES, trajectory, type OptimizerId, type SurfaceId } from "@/lib/ml/optim2d";
import { cn } from "@/lib/utils";
import { DemoLayout, LiveRegion } from "./demo-ui";
import { linePath, Plot } from "./plot";

const MAX_STEPS = 200;
const OPTIMIZERS: { id: OptimizerId; label: string; color: string }[] = [
  { id: "sgd", label: "SGD", color: "var(--chart-1)" },
  { id: "momentum", label: "Momentum", color: "var(--chart-2)" },
  { id: "nesterov", label: "Nesterov", color: "var(--chart-3)" },
  { id: "adagrad", label: "AdaGrad", color: "var(--chart-5)" },
  { id: "rmsprop", label: "RMSProp", color: "var(--chart-6)" },
  { id: "adam", label: "Adam", color: "var(--chart-4)" },
];
const GRID_X = 48;
const GRID_Y = 32;

export default function OptimizerRaceDemo() {
  const [surfaceId, setSurfaceId] = useState<SurfaceId>("valley");
  const [lr, setLr] = useState(0.1);
  const [steps, setSteps] = useState(60);
  const [enabled, setEnabled] = useState<Record<OptimizerId, boolean>>({ sgd: true, momentum: true, nesterov: false, adagrad: false, rmsprop: true, adam: true });
  const surface = SURFACES[surfaceId];

  const paths = useMemo(
    () => Object.fromEntries(OPTIMIZERS.map((o) => [o.id, trajectory(surface, o.id, lr, MAX_STEPS)])) as Record<OptimizerId, [number, number][]>,
    [surface, lr],
  );

  const heat = useMemo(() => {
    const cells: { i: number; j: number; v: number }[] = [];
    const [x0, x1] = surface.xDomain;
    const [y0, y1] = surface.yDomain;
    let max = -Infinity;
    let min = Infinity;
    for (let j = 0; j < GRID_Y; j++)
      for (let i = 0; i < GRID_X; i++) {
        const v = Math.log10(surface.f([x0 + ((i + 0.5) * (x1 - x0)) / GRID_X, y0 + ((j + 0.5) * (y1 - y0)) / GRID_Y]) + 1e-3);
        max = Math.max(max, v);
        min = Math.min(min, v);
        cells.push({ i, j, v });
      }
    return cells.map((c) => ({ ...c, t: (c.v - min) / (max - min) }));
  }, [surface]);

  const status = OPTIMIZERS.filter((o) => enabled[o.id]).map((o) => {
    const path = paths[o.id];
    const diverged = path.length <= steps && path.length < MAX_STEPS + 1;
    const p = path[Math.min(steps, path.length - 1)]!;
    return { ...o, value: surface.f(p), diverged };
  });

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Funksiya"
          value={surfaceId}
          onChange={setSurfaceId}
          options={[
            { value: "valley", label: "Uzunsov dərə" },
            { value: "rosenbrock", label: "Rozenbrok" },
          ]}
        />
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Optimizatorlar">
          {OPTIMIZERS.map((o) => (
            <button
              key={o.id}
              type="button"
              aria-pressed={enabled[o.id]}
              onClick={() => setEnabled((e) => ({ ...e, [o.id]: !e[o.id] }))}
              className={cn("rounded-full border px-2.5 py-1 text-xs font-medium transition-colors", enabled[o.id] ? "text-[var(--surface)]" : "text-muted-foreground")}
              style={enabled[o.id] ? { background: o.color, borderColor: o.color } : undefined}
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>
      <DemoLayout
        plot={
          <Plot height={380} xDomain={surface.xDomain} yDomain={surface.yDomain} xLabel="θ₁" yLabel="θ₂" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(0)} ariaLabel={`Optimizatorların ${steps} addımlıq trayektoriyaları.`}>
            {(s) => {
              const cw = (s.x(surface.xDomain[1]) - s.x(surface.xDomain[0])) / GRID_X;
              const ch = (s.y(surface.yDomain[0]) - s.y(surface.yDomain[1])) / GRID_Y;
              return (
                <g>
                  <g clipPath={`url(#${s.clipId})`}>
                    {heat.map((c) => (
                      <rect key={c.j * GRID_X + c.i} x={s.x(surface.xDomain[0]) + c.i * cw} y={s.y(surface.yDomain[0]) - (c.j + 1) * ch} width={cw + 0.5} height={ch + 0.5} fill="var(--chart-1)" opacity={0.04 + 0.32 * c.t} />
                    ))}
                    {status.map((o) => {
                      const path = paths[o.id].slice(0, steps + 1);
                      return <path key={o.id} d={linePath(path.map(([x, y]) => ({ x, y })), s)} stroke={o.color} strokeWidth={2} fill="none" />;
                    })}
                    {status.map((o) => {
                      const path = paths[o.id];
                      const [x, y] = path[Math.min(steps, path.length - 1)]!;
                      return <circle key={o.id} cx={s.x(x)} cy={s.y(y)} r={4.5} fill={o.color} stroke="var(--surface)" strokeWidth={1.5} />;
                    })}
                  </g>
                  <path d={`M${s.x(surface.minimum[0]) - 6},${s.y(surface.minimum[1]) - 6} L${s.x(surface.minimum[0]) + 6},${s.y(surface.minimum[1]) + 6} M${s.x(surface.minimum[0]) + 6},${s.y(surface.minimum[1]) - 6} L${s.x(surface.minimum[0]) - 6},${s.y(surface.minimum[1]) + 6}`} stroke="var(--foreground)" strokeWidth={2} />
                </g>
              );
            }}
          </Plot>
        }
        controls={
          <>
            <SliderField label="Öyrənmə sürəti (baza)" value={lr} min={0.01} max={0.5} step={0.01} onChange={setLr} format={(v) => v.toFixed(2)} />
            <SliderField label="Addım" value={steps} min={0} max={MAX_STEPS} onChange={setSteps} />
            <table className="w-full text-sm" aria-label="Hər optimizatorun cari itkisi">
              <thead>
                <tr className="text-left text-xs text-muted-foreground">
                  <th className="font-medium">Optimizator</th>
                  <th className="text-right font-medium">f(θ)</th>
                </tr>
              </thead>
              <tbody>
                {status.map((o) => (
                  <tr key={o.id}>
                    <td>
                      <span className="mr-1.5 inline-block size-2.5 rounded-full" style={{ background: o.color }} aria-hidden />
                      {o.label}
                    </td>
                    <td className="text-right font-mono tabular-nums">{o.diverged ? "dağıldı" : o.value < 1e-4 ? o.value.toExponential(1) : o.value.toFixed(4)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <LiveRegion>
              {surfaceId === "valley"
                ? "Uzunsov dərədə SGD dik istiqamətdə tez enir, yastı istiqamətdə isə çox yavaş irəliləyir. Momentum sürət toplayır, adaptiv üsullar (RMSProp, Adam) isə hər koordinatın addımını ayrıca miqyaslayır."
                : "Rozenbrok funksiyasının minimumu (×) dar, əyri dərənin dibindədir. Dərəni tapmaq asandır, onun boyunca minimuma çatmaq isə çətin."}{" "}
              Hər optimizatorun öyrənmə sürəti bazadan öz əmsalı ilə hesablanır (məs. Adam üçün 2.5×).
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
