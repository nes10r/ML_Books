"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import {
  binomialPmf,
  exponentialCdf,
  exponentialPdf,
  normalCdf,
  normalPdf,
  poissonPmf,
  uniformCdf,
  uniformPdf,
} from "@/lib/ml/statquest";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

type Dist = "binomial" | "poisson" | "normal" | "exponential" | "uniform";

const INFO: Record<Dist, { label: string; example: string; discrete: boolean }> = {
  binomial: { label: "Binomial", example: "n atışdan neçəsi uğurlu olacaq (məs., 10 penaltidən neçəsi qol)", discrete: true },
  poisson: { label: "Puasson", example: "müəyyən vaxtda neçə hadisə baş verəcək (məs., bir saatda neçə zəng)", discrete: true },
  normal: { label: "Normal", example: "ortaya yaxın qiymətlər daha tez-tez (məs., almaların çəkisi)", discrete: false },
  exponential: { label: "Eksponensial", example: "növbəti hadisəyə qədər gözləmə vaxtı (məs., növbəti avtobus)", discrete: false },
  uniform: { label: "Bərabər", example: "aralıqdakı hər qiymət eyni dərəcədə mümkündür (məs., təsadüfi ədəd generatoru)", discrete: false },
};

/** Probability that the variable lands in [a, b] (inclusive for discrete distributions). */
export function intervalProbability(dist: Dist, p: Params, a: number, b: number): number {
  switch (dist) {
    case "binomial": {
      let s = 0;
      for (let k = Math.ceil(a); k <= Math.floor(b); k++) s += binomialPmf(k, p.n, p.p);
      return s;
    }
    case "poisson": {
      let s = 0;
      for (let k = Math.max(0, Math.ceil(a)); k <= Math.floor(b); k++) s += poissonPmf(k, p.lambda);
      return s;
    }
    case "normal":
      return normalCdf(b, p.mu, p.sigma) - normalCdf(a, p.mu, p.sigma);
    case "exponential":
      return exponentialCdf(b, p.rate) - exponentialCdf(a, p.rate);
    case "uniform":
      return uniformCdf(b, p.ua, p.ub) - uniformCdf(a, p.ua, p.ub);
  }
}

interface Params {
  n: number;
  p: number;
  lambda: number;
  mu: number;
  sigma: number;
  rate: number;
  ua: number;
  ub: number;
}

const X_RANGE: Record<Dist, [number, number]> = {
  binomial: [-0.5, 20.5],
  poisson: [-0.5, 20.5],
  normal: [0, 20],
  exponential: [0, 20],
  uniform: [0, 20],
};

export default function SqDistributionExplorerDemo() {
  const [dist, setDist] = useState<Dist>("binomial");
  const [params, setParams] = useState<Params>({ n: 10, p: 0.3, lambda: 3.5, mu: 10, sigma: 2.5, rate: 0.4, ua: 4, ub: 14 });
  const [a, setA] = useState(2);
  const [b, setB] = useState(4);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const set = (k: keyof Params) => (v: number) => setParams((p) => ({ ...p, [k]: v }));
  const info = INFO[dist];
  const prob = intervalProbability(dist, params, lo, hi);

  const bars = info.discrete
    ? Array.from({ length: 21 }, (_, k) => ({ k, y: dist === "binomial" ? binomialPmf(k, params.n, params.p) : poissonPmf(k, params.lambda) }))
    : [];
  const pdf = (x: number) => (dist === "normal" ? normalPdf(x, params.mu, params.sigma) : dist === "exponential" ? exponentialPdf(x, params.rate) : uniformPdf(x, params.ua, params.ub));
  const xs = Array.from({ length: 401 }, (_, i) => (i / 400) * 20);
  const yMax = info.discrete ? Math.max(...bars.map((x) => x.y)) * 1.15 : Math.max(...xs.map(pdf)) * 1.15;
  const area = xs.filter((x) => x >= lo && x <= hi);

  return (
    <DemoLayout
      plot={
        <Plot
          height={340}
          xDomain={X_RANGE[dist]}
          yDomain={[0, yMax || 1]}
          xLabel={info.discrete ? "Nəticə (k)" : "Qiymət (x)"}
          yLabel={info.discrete ? "Ehtimal P(X = k)" : "Ehtimal sıxlığı"}
          formatY={(v) => v.toFixed(2)}
          xTicks={[0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]}
          ariaLabel={`${info.label} paylanması: P(${lo} ≤ X ≤ ${hi}) = ${prob.toFixed(3)}`}
        >
          {(s) =>
            info.discrete ? (
              <g>
                {bars.map(({ k, y }) => (
                  <rect key={k} x={s.x(k - 0.38)} width={s.x(k + 0.38) - s.x(k - 0.38)} y={s.y(y)} height={s.y(0) - s.y(y)} fill={k >= lo && k <= hi ? "var(--chart-3)" : "var(--chart-1)"} opacity={k >= lo && k <= hi ? 1 : 0.55} />
                ))}
              </g>
            ) : (
              <g clipPath={`url(#${s.clipId})`}>
                {area.length > 1 && (
                  <path
                    d={`M${s.x(area[0]!)},${s.y(0)} ${area.map((x) => `L${s.x(x)},${s.y(pdf(x))}`).join(" ")} L${s.x(area.at(-1)!)},${s.y(0)} Z`}
                    fill="var(--chart-3)"
                    opacity={0.35}
                  />
                )}
                <path d={linePath(xs.map((x) => ({ x, y: pdf(x) })), s)} stroke="var(--chart-1)" strokeWidth={2.4} fill="none" />
              </g>
            )
          }
        </Plot>
      }
      controls={
        <>
          <SegmentedControl<Dist>
            label="Paylanma"
            value={dist}
            onChange={setDist}
            className="flex-wrap"
            options={(Object.keys(INFO) as Dist[]).map((d) => ({ value: d, label: INFO[d].label }))}
          />
          {dist === "binomial" && (
            <>
              <SliderField label="Cəhd sayı n" value={params.n} min={1} max={20} onChange={set("n")} />
              <SliderField label="Uğur ehtimalı p" value={params.p} min={0.05} max={0.95} step={0.05} onChange={set("p")} format={(v) => v.toFixed(2)} />
            </>
          )}
          {dist === "poisson" && <SliderField label="Orta say λ" value={params.lambda} min={0.5} max={12} step={0.5} onChange={set("lambda")} format={(v) => v.toFixed(1)} />}
          {dist === "normal" && (
            <>
              <SliderField label="Orta μ" value={params.mu} min={3} max={17} step={0.5} onChange={set("mu")} format={(v) => v.toFixed(1)} />
              <SliderField label="Standart kənarlaşma σ" value={params.sigma} min={0.5} max={5} step={0.1} onChange={set("sigma")} format={(v) => v.toFixed(1)} />
            </>
          )}
          {dist === "exponential" && <SliderField label="Sürət (λ)" value={params.rate} min={0.1} max={2} step={0.05} onChange={set("rate")} format={(v) => v.toFixed(2)} />}
          {dist === "uniform" && (
            <>
              <SliderField label="Aşağı sərhəd" value={params.ua} min={0} max={19} onChange={(v) => setParams((p) => ({ ...p, ua: Math.min(v, p.ub - 1) }))} />
              <SliderField label="Yuxarı sərhəd" value={params.ub} min={1} max={20} onChange={(v) => setParams((p) => ({ ...p, ub: Math.max(v, p.ua + 1) }))} />
            </>
          )}
          <SliderField label="Aralıq: a" value={a} min={0} max={20} step={info.discrete ? 1 : 0.5} onChange={setA} />
          <SliderField label="Aralıq: b" value={b} min={0} max={20} step={info.discrete ? 1 : 0.5} onChange={setB} />
          <Stat label={`P(${lo} ≤ X ≤ ${hi})`} value={prob.toFixed(4)} />
          <LiveRegion>
            {info.label}: {info.example}.{" "}
            {info.discrete
              ? "Diskret paylanmada ehtimal sütunların hündürlüklərinin cəmidir."
              : lo === hi
                ? "Kəsilməz paylanmada tam bir qiymətin ehtimalı sıfırdır — eni sıfır olan zolağın sahəsi yoxdur."
                : "Kəsilməz paylanmada ehtimal əyrinin altındakı sahədir (rənglənmiş hissə)."}
          </LiveRegion>
        </>
      }
    />
  );
}
