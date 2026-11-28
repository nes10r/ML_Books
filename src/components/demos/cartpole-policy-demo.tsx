"use client";

import { Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { pRight, reinforceUpdate, runCartEpisode, THETA_LIMIT, X_LIMIT, type CartState, type LinearPolicy } from "@/lib/ml/rl";
import { createRng } from "@/lib/ml/random";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

type PolicyKind = "random" | "angle" | "hand" | "learned";
const ZERO: LinearPolicy = { w: [0, 0, 0, 0], b: 0 };
const LR = 0.1;
const W = 420;
const H = 170;

function chooser(kind: PolicyKind, policy: LinearPolicy, seed: number): (s: CartState) => 0 | 1 {
  if (kind === "random") {
    const rng = createRng(seed + 99);
    return () => (rng() < 0.5 ? 0 : 1);
  }
  if (kind === "angle") return (s) => (s[2] > 0 ? 1 : 0);
  if (kind === "hand") return (s) => (s[2] + 0.5 * s[3] > 0 ? 1 : 0);
  return (s) => (pRight(policy, s) > 0.5 ? 1 : 0);
}

export default function CartpolePolicyDemo() {
  const [kind, setKind] = useState<PolicyKind>("learned");
  const [{ policy, curve }, setTrain] = useState<{ policy: LinearPolicy; curve: number[] }>({ policy: ZERO, curve: [] });
  const [seed, setSeed] = useState(0);
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(false);

  const traj = useMemo(() => runCartEpisode(chooser(kind, policy, seed), seed), [kind, policy, seed]);
  const steps = traj.length - 1;
  const shown = Math.min(frame, steps);
  const st = traj[shown]!;

  const isPlaying = playing && frame < steps;

  useEffect(() => {
    if (!isPlaying) return;
    const id = window.setInterval(() => setFrame((f) => f + 2), 40);
    return () => window.clearInterval(id);
  }, [isPlaying]);

  const trainIters = (n: number) =>
    setTrain(({ policy: p0, curve: c0 }) => {
      let p = p0;
      const lens: number[] = [];
      for (let i = 0; i < n; i++) {
        const r = reinforceUpdate(p, 10, 1000 + c0.length + i, LR);
        p = r.policy;
        lens.push(r.meanLength);
      }
      return { policy: p, curve: [...c0, ...lens] };
    });

  const restart = (newSeed = seed) => {
    setSeed(newSeed);
    setFrame(0);
    setPlaying(true);
  };

  // drawing
  const sx = (x: number) => W / 2 + (x / X_LIMIT) * (W / 2 - 30);
  const cartX = sx(st[0]);
  const poleLen = 90;
  const tipX = cartX + poleLen * Math.sin(st[2]);
  const tipY = H - 40 - poleLen * Math.cos(st[2]);
  const failed = shown === steps && steps < 500;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Siyasət"
          value={kind}
          onChange={(v) => {
            setKind(v);
            setFrame(0);
            setPlaying(false);
          }}
          options={[
            { value: "random", label: "Təsadüfi" },
            { value: "angle", label: "Yalnız bucaq" },
            { value: "hand", label: "Bucaq + sürət" },
            { value: "learned", label: "REINFORCE" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-2">
            <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={`Araba x = ${st[0].toFixed(2)} m, dirək bucağı ${((st[2] * 180) / Math.PI).toFixed(1)}°, addım ${shown} / ${steps}.`}>
              <line x1={sx(-X_LIMIT)} y1={H - 22} x2={sx(X_LIMIT)} y2={H - 22} stroke="var(--border)" strokeWidth={3} />
              {[-X_LIMIT, X_LIMIT].map((x) => (
                <line key={x} x1={sx(x)} y1={H - 34} x2={sx(x)} y2={H - 10} stroke="var(--chart-3)" strokeWidth={2} />
              ))}
              <rect x={cartX - 28} y={H - 48} width={56} height={22} rx={4} fill="var(--chart-1)" />
              <line x1={cartX} y1={H - 40} x2={tipX} y2={tipY} stroke={failed ? "var(--chart-3)" : "var(--chart-4)"} strokeWidth={6} strokeLinecap="round" />
              <circle cx={cartX} cy={H - 40} r={4} fill="var(--foreground)" />
            </svg>
            <Plot height={170} xDomain={[0, Math.max(10, curve.length)]} yDomain={[0, 500]} xLabel="REINFORCE iterasiyası (10 epizod)" yLabel="Orta uzunluq" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(0)} ariaLabel={`Təlim əyrisi: ${curve.length} iterasiya, son orta uzunluq ${curve.at(-1)?.toFixed(0) ?? "—"}.`}>
              {(s) => <g clipPath={`url(#${s.clipId})`}>{curve.length > 1 && <path d={linePath(curve.map((y, i) => ({ x: i + 1, y })), s)} stroke="var(--chart-4)" strokeWidth={2} fill="none" />}</g>}
            </Plot>
          </div>
        }
        controls={
          <>
            <div className="flex flex-wrap gap-2">
              <Button size="sm" onClick={() => (isPlaying ? setPlaying(false) : frame >= steps ? restart() : setPlaying(true))}>
                {isPlaying ? <Pause /> : <Play />} {isPlaying ? "Dayandır" : "Epizodu oynat"}
              </Button>
              <Button size="sm" variant="outline" onClick={() => restart(seed + 1)}>
                Yeni başlanğıc
              </Button>
            </div>
            {kind === "learned" && (
              <div className="flex flex-wrap gap-2">
                <Button size="sm" variant="outline" onClick={() => trainIters(10)}>
                  Öyrət: +10 iterasiya
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setTrain({ policy: ZERO, curve: [] })}>
                  <RotateCcw /> Sıfırla
                </Button>
              </div>
            )}
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Epizodun uzunluğu" value={`${steps}${steps >= 500 ? " (maks)" : ""}`} tone={steps >= 500 ? "good" : steps < 100 ? "bad" : "neutral"} />
              <Stat label="Addım" value={shown} />
              <Stat label="Bucaq θ" value={`${((st[2] * 180) / Math.PI).toFixed(1)}° / ±${((THETA_LIMIT * 180) / Math.PI).toFixed(0)}°`} />
              <Stat label="Mövqe x" value={`${st[0].toFixed(2)} / ±${X_LIMIT}`} />
            </div>
            {kind === "learned" && <p className="text-xs text-muted-foreground">w = [{policy.w.map((v) => v.toFixed(2)).join(", ")}], b = {policy.b.toFixed(2)}</p>}
            <LiveRegion>
              Araba sola və ya sağa itələnir (hər addım +1 mükafat); dirək 12°-dən çox əyiləndə və ya araba ±2.4 m-dən çıxanda epizod bitir, maksimum 500 addım.
              REINFORCE siyasəti P(sağa) = σ(w·s + b) xətti logistik modeldir: hər iterasiyada 10 epizod oynanır və yüksək qaytarımlı hərəkətlərin ehtimalı
              artırılır. Oynadılan epizodda öyrənilmiş siyasət acgöz (ehtimal &gt; 0.5) işləyir. “Yalnız bucaq” siyasəti dirəyin sürətini nəzərə almadığı üçün
              salınır və tez yıxılır, “bucaq + sürət” isə adətən 500 addıma çatır.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
