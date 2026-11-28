"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { createRng, randomNormal } from "@/lib/ml/random";
import { histogram, std } from "@/lib/ml/stats";
import { APPLES } from "@/lib/ml/statquest-data";
import { meanOf, normalCdf, normalPdf } from "@/lib/ml/statquest";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

type Source = "orchard" | "500" | "5000";
const LO = 90;
const HI = 210;

export function applesFor(source: Source): number[] {
  if (source === "orchard") return [...APPLES];
  const rng = createRng(source === "500" ? 21 : 22);
  return Array.from({ length: Number(source) }, () => Math.round(randomNormal(rng, 150, 16)));
}

export default function SqHistogramBinsDemo() {
  const [source, setSource] = useState<Source>("orchard");
  const [width, setWidth] = useState(10);
  const [lo, setLo] = useState(140);
  const [hi, setHi] = useState(160);
  const [showCurve, setShowCurve] = useState(false);

  const data = useMemo(() => applesFor(source), [source]);
  const bins = useMemo(() => histogram(data, Math.round((HI - LO) / width), [LO, HI]), [data, width]);
  const mu = meanOf(data);
  const sd = std(data);
  const a = Math.min(lo, hi);
  const b = Math.max(lo, hi);
  const share = data.filter((w) => w >= a && w <= b).length / data.length;
  const normalShare = normalCdf(b, mu, sd) - normalCdf(a, mu, sd);
  // Plot densities so that changing the bin width does not rescale the y-axis.
  const binWidth = bins[0] ? bins[0].x1 - bins[0].x0 : width;
  const density = (count: number) => count / (data.length * binWidth);
  const yMax = Math.max(0.032, ...bins.map((x) => density(x.count))) * 1.1;
  const curve = Array.from({ length: 121 }, (_, i) => ({ x: LO + i, y: normalPdf(LO + i, mu, sd) }));

  return (
    <DemoLayout
      plot={
        <div>
          <Plot
            height={330}
            xDomain={[LO, HI]}
            yDomain={[0, yMax]}
            xLabel="Almanın çəkisi (q)"
            yLabel="Sıxlıq (pay / qram)"
            formatY={(v) => v.toFixed(3)}
            ariaLabel={`${data.length} alma, qutu eni ${binWidth.toFixed(1)} q; ${a}–${b} q aralığında ${(share * 100).toFixed(0)}%`}
          >
            {(s) => (
              <g>
                <rect x={s.x(a)} width={s.x(b) - s.x(a)} y={s.y(yMax)} height={s.y(0) - s.y(yMax)} fill="var(--chart-3)" opacity={0.12} />
                {bins.map((bin) => (
                  <rect
                    key={bin.x0}
                    x={s.x(bin.x0) + 0.5}
                    width={Math.max(0, s.x(bin.x1) - s.x(bin.x0) - 1)}
                    y={s.y(density(bin.count))}
                    height={s.y(0) - s.y(density(bin.count))}
                    fill={bin.x0 >= a && bin.x1 <= b ? "var(--chart-3)" : "var(--chart-1)"}
                    opacity={0.85}
                  />
                ))}
                {showCurve && <path d={linePath(curve, s)} stroke="var(--foreground)" strokeWidth={2.2} fill="none" />}
              </g>
            )}
          </Plot>
          <Legend
            items={[
              { label: "Qutular (histoqram)", swatch: <rect x={2} y={2} width={10} height={10} fill="var(--chart-1)" /> },
              { label: "Seçilmiş aralıq", swatch: <rect x={2} y={2} width={10} height={10} fill="var(--chart-3)" /> },
              ...(showCurve ? [{ label: "Normal paylanma (eyni orta və standart kənarlaşma)", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--foreground)" strokeWidth={2} /> }] : []),
            ]}
          />
        </div>
      }
      controls={
        <>
          <SegmentedControl<Source>
            label="Məlumat"
            value={source}
            onChange={setSource}
            options={[
              { value: "orchard", label: "60 alma" },
              { value: "500", label: "500" },
              { value: "5000", label: "5000" },
            ]}
          />
          <SliderField label="Qutunun eni" value={width} min={2} max={30} step={2} onChange={setWidth} format={(v) => `${v} q`} />
          <SliderField label="Aralığın başlanğıcı" value={lo} min={LO} max={HI} onChange={setLo} format={(v) => `${v} q`} />
          <SliderField label="Aralığın sonu" value={hi} min={LO} max={HI} onChange={setHi} format={(v) => `${v} q`} />
          <label className="flex items-center gap-2 text-sm">
            <input type="checkbox" checked={showCurve} onChange={(e) => setShowCurve(e.target.checked)} className="size-4 accent-[var(--primary)]" />
            Normal əyrini üstünə qoy
          </label>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Orta" value={`${mu.toFixed(1)} q`} />
            <Stat label="Standart kənarlaşma" value={`${sd.toFixed(1)} q`} />
            <Stat label={`${a}–${b} q (məlumat)`} value={`${(share * 100).toFixed(1)}%`} />
            <Stat label={`${a}–${b} q (normal əyri)`} value={`${(normalShare * 100).toFixed(1)}%`} />
          </div>
          <LiveRegion>
            {width <= 4
              ? "Çox dar qutular: hər qutuya bir-iki alma düşür, şəkil “dişli” və təsadüfi görünür."
              : width >= 24
                ? "Çox geniş qutular: bütün detallar itir, paylanmanın forması görünmür."
                : "Qutu eni orta: paylanmanın forması — ortada zirvə, kənarlara doğru azalma — aydın görünür."}{" "}
            Yeni alma {a}–{b} q aralığında olacaqmı? Məlumata görə ehtimal təxminən {(share * 100).toFixed(0)}%-dir.
          </LiveRegion>
        </>
      }
    />
  );
}
