"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import attentionData from "@/lib/data/date-attention.json";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

interface AttentionExample {
  input: string;
  output: string;
  attention: number[][];
}

const EXAMPLES = attentionData as AttentionExample[];
const CELL = 15;

export default function AttentionExplorerDemo() {
  const [ex, setEx] = useState<"0" | "1" | "2">("0");
  const [row, setRow] = useState(0);
  const data = EXAMPLES[Number(ex)]!;
  const r = Math.min(row, data.output.length - 1);
  const weights = data.attention[r]!;
  const top = weights.indexOf(Math.max(...weights));
  const inChars = [...data.input];
  const lo = Math.max(0, top - 4);
  const hi = Math.min(inChars.length, top + 5);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Nümunə"
          value={ex}
          onChange={(v) => {
            setEx(v);
            setRow(0);
          }}
          options={EXAMPLES.map((e, i) => ({ value: String(i) as "0" | "1" | "2", label: e.output }))}
        />
      </div>
      <DemoLayout
        plot={
          <div className="overflow-x-auto p-2">
            <svg
              width={inChars.length * CELL + 40}
              height={data.output.length * CELL + 70}
              role="img"
              aria-label={`Diqqət matrisi: “${data.input}” → ${data.output}. Seçilmiş çıxış simvolu “${data.output[r]}” ən çox “${data.input.slice(lo, hi)}” hissəsinə baxır.`}
            >
              {inChars.map((c, j) => (
                <text key={j} x={36 + j * CELL + CELL / 2} y={12} textAnchor="middle" fontSize={11} fill={j >= lo && j < hi ? "var(--foreground)" : "var(--muted-foreground)"} className="font-mono">
                  {c === " " ? "·" : c}
                </text>
              ))}
              {[...data.output].map((c, i) => (
                <g key={i} onClick={() => setRow(i)} style={{ cursor: "pointer" }}>
                  <text x={24} y={20 + i * CELL + CELL * 0.75} textAnchor="end" fontSize={12} className="font-mono" fill={i === r ? "var(--chart-4)" : "var(--foreground)"} fontWeight={i === r ? 700 : 400}>
                    {c}
                  </text>
                  {data.attention[i]!.map((w, j) => (
                    <rect key={j} x={36 + j * CELL} y={20 + i * CELL} width={CELL - 1} height={CELL - 1} fill="var(--chart-1)" opacity={0.05 + 0.95 * w} />
                  ))}
                  {i === r && <rect x={35} y={19 + i * CELL} width={inChars.length * CELL + 1} height={CELL + 1} fill="none" stroke="var(--chart-4)" strokeWidth={2} />}
                </g>
              ))}
              <text x={36} y={data.output.length * CELL + 44} fontSize={11} fill="var(--muted-foreground)">
                Sətirlər: dekodlayıcının çıxış simvolları. Sütunlar: giriş simvolları. Tünd xana — böyük diqqət çəkisi.
              </text>
            </svg>
          </div>
        }
        controls={
          <>
            <label className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium">Çıxış simvolu</span>
              <select value={r} onChange={(e) => setRow(Number(e.target.value))} className="rounded-md border bg-[var(--surface)] px-2 py-1">
                {[...data.output].map((c, i) => (
                  <option key={i} value={i}>
                    {i + 1}. “{c}”
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Giriş" value={data.input} />
              <Stat label="Çıxış" value={data.output} />
              <Stat label="Ən çox baxılan hissə" value={`…${data.input.slice(lo, hi)}…`} />
              <Stat label="Maksimal çəki" value={weights[top]!.toFixed(2)} />
            </div>
            <LiveRegion>
              Bu matris Python-da öyrədilmiş real modeldən (attention_dates.py) götürülüb. Hər çıxış simvolunu yaradarkən dekodlayıcı girişin bütün mövqelərinə çəki
              verir (sətrin cəmi 1-dir). Model heç bir izah almadan özü öyrənib: ilin rəqəmləri üçün “iki min …”, ayın rəqəmləri üçün ayın adına, günün rəqəmləri üçün
              isə cümlənin əvvəlinə baxmaq lazımdır.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
