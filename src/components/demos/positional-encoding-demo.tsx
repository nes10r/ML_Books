"use client";

import { useMemo, useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { cosineSimilarity, positionalEncoding } from "@/lib/ml/transformer";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const MAX_LEN = 64;

export default function PositionalEncodingDemo() {
  const [d, setD] = useState(32);
  const [pos, setPos] = useState(20);
  const pe = useMemo(() => positionalEncoding(MAX_LEN, d), [d]);
  const sims = pe.map((row) => cosineSimilarity(pe[pos]!, row));
  const cell = Math.max(4, Math.floor(320 / d));

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <div className="overflow-x-auto">
            <svg width={d * cell + 40} height={MAX_LEN * 5 + 30} role="img" aria-label={`Sinusoidal mövqe kodlaşdırması: ${MAX_LEN} mövqe × ${d} ölçü. Seçilmiş mövqe ${pos}.`}>
              {pe.map((row, p) =>
                row.map((v, j) => (
                  <rect key={`${p}-${j}`} x={36 + j * cell} y={10 + p * 5} width={cell} height={5} fill={v >= 0 ? "var(--chart-4)" : "var(--chart-1)"} opacity={Math.abs(v) * 0.9 + 0.05} />
                )),
              )}
              <rect x={35} y={9 + pos * 5} width={d * cell + 2} height={7} fill="none" stroke="var(--foreground)" strokeWidth={1.5} />
              <text x={30} y={14} textAnchor="end" fontSize={10} fill="var(--muted-foreground)">
                0
              </text>
              <text x={30} y={10 + (MAX_LEN - 1) * 5 + 4} textAnchor="end" fontSize={10} fill="var(--muted-foreground)">
                {MAX_LEN - 1}
              </text>
              <text x={36} y={MAX_LEN * 5 + 24} fontSize={10} fill="var(--muted-foreground)">
                ← sürətli dəyişən ölçülər · · · yavaş dəyişən ölçülər →
              </text>
            </svg>
          </div>
          <Plot height={170} xDomain={[0, MAX_LEN - 1]} yDomain={[-0.2, 1.02]} xLabel="Mövqe" yLabel="Kosinus oxşarlığı" formatX={(v) => v.toFixed(0)} formatY={(v) => v.toFixed(1)} ariaLabel={`Mövqe ${pos}-un digər mövqelərlə oxşarlığı`}>
            {(s) => (
              <g>
                <path d={linePath(sims.map((v, i) => ({ x: i, y: v })), s)} stroke="var(--chart-1)" strokeWidth={2} fill="none" />
                <circle cx={s.x(pos)} cy={s.y(1)} r={4} fill="var(--chart-4)" />
              </g>
            )}
          </Plot>
        </div>
      }
      controls={
        <>
          <SliderField label="Ölçü (d_model)" value={d} min={8} max={64} step={8} onChange={setD} />
          <SliderField label="Mövqe" value={pos} min={0} max={MAX_LEN - 1} onChange={setPos} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Qonşu ilə oxşarlıq" value={sims[Math.min(MAX_LEN - 1, pos + 1)]!.toFixed(3)} />
            <Stat label="10 mövqe uzaq" value={sims[Math.min(MAX_LEN - 1, pos + 10)]!.toFixed(3)} />
          </div>
          <LiveRegion>
            Diqqət mexanizmi sözlərin sırasını bilmir: tokenləri qarışdırsanız, hər tokenin çıxışı eyni qalar. Ona görə hər mövqeyə unikal vektor əlavə olunur. Hər ölçü
            cütü fərqli tezlikli sinus/kosinus dalğasıdır: sol sütunlar sürətli, sağ sütunlar yavaş dəyişir — saatın saniyə, dəqiqə və saat əqrəbləri kimi. Yaxın
            mövqelərin kodları oxşardır və oxşarlıq yalnız məsafədən asılıdır, mövqenin özündən yox.
          </LiveRegion>
        </>
      }
    />
  );
}
