"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { quantizeAbsmax, relativeError } from "@/lib/ml/precision";
import { createRng, randomNormal } from "@/lib/ml/random";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";
import { Plot } from "./plot";

const N = 512;

export default function QuantizationDemo() {
  const [bits, setBits] = useState(4);
  const [grouping, setGrouping] = useState<"tensor" | "group">("tensor");
  const [outlier, setOutlier] = useState<"no" | "yes">("no");

  const weights = useMemo(() => {
    const rng = createRng(11);
    const w = Array.from({ length: N }, () => randomNormal(rng, 0, 0.02));
    if (outlier === "yes") w[37] = 0.6; // a single outlier, ~30σ
    return w;
  }, [outlier]);
  const group = grouping === "tensor" ? N : 64;
  const { dequant, scales } = quantizeAbsmax(weights, bits, group);
  const err = relativeError(dequant, weights);
  const levels = 2 ** bits - 1;
  const firstScale = scales[0]!;
  const bitsPerWeight = bits + (grouping === "group" ? 16 / group : 16 / N); // + one fp16 scale per group

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Miqyas"
          value={grouping}
          onChange={setGrouping}
          options={[
            { value: "tensor", label: "Bütün tensor" },
            { value: "group", label: "64-lük qruplar" },
          ]}
        />
        <SegmentedControl
          label="Aykırı qiymət"
          value={outlier}
          onChange={setOutlier}
          options={[
            { value: "no", label: "Yoxdur" },
            { value: "yes", label: "Var (0.6)" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <Plot height={320} xDomain={[-0.08, 0.08]} yDomain={[-0.08, 0.08]} xLabel="Əsl çəki" yLabel="Kvantlaşdırılmış çəki" formatX={(v) => v.toFixed(2)} formatY={(v) => v.toFixed(2)} ariaLabel={`${bits} bitlik kvantlaşdırma: nisbi xəta ${(err * 100).toFixed(1)}%.`}>
            {(s) => (
              <g clipPath={`url(#${s.clipId})`}>
                <line x1={s.x(-0.08)} y1={s.y(-0.08)} x2={s.x(0.08)} y2={s.y(0.08)} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
                {grouping === "tensor" &&
                  Array.from({ length: levels }, (_, i) => (i - (levels - 1) / 2) * firstScale)
                    .filter((v) => Math.abs(v) < 0.08)
                    .map((v, i) => <line key={i} x1={s.x(-0.08)} y1={s.y(v)} x2={s.x(0.08)} y2={s.y(v)} stroke="var(--chart-2)" strokeOpacity={0.35} />)}
                {weights.map((w, i) => (
                  <circle key={i} cx={s.x(w)} cy={s.y(dequant[i]!)} r={2.4} fill="var(--chart-1)" opacity={0.6} />
                ))}
              </g>
            )}
          </Plot>
        }
        controls={
          <>
            <SliderField label="Bit sayı" value={bits} min={2} max={8} onChange={setBits} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Səviyyə sayı" value={levels} />
              <Stat label="Nisbi xəta" value={`${(err * 100).toFixed(1)}%`} tone={err < 0.05 ? "good" : err > 0.2 ? "bad" : "neutral"} />
              <Stat label="Bit / çəki (miqyasla)" value={bitsPerWeight.toFixed(2)} />
              <Stat label="Yaddaş qənaəti (fp16-ya görə)" value={`${(16 / bitsPerWeight).toFixed(1)}×`} />
            </div>
            <LiveRegion>
              Absmax kvantlaşdırma çəkiləri ən böyük mütləq qiymətə görə miqyaslayıb tam ədədlərə yuvarlaqlaşdırır. Bir aykırı qiymət miqyası şişirdir: adi çəkilər
              cəmi bir-iki səviyyəyə sıxışır və xəta kəskin artır. Qruplarla (hər 64 çəki üçün ayrı miqyas) aykırı qiymət yalnız öz qrupunu korlayır — bunun üçün hər
              qrupa bir əlavə miqyas saxlanılır (təxminən 0.25 bit/çəki). Üfüqi xətlər: bütöv tensor rejimində mümkün səviyyələr.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
