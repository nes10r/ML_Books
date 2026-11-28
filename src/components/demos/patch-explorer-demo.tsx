"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import type { CsvRow } from "@/lib/data/csv";
import { DIGITS_URL, toDigits, type Digit } from "@/lib/data/digits";
import { patchify } from "@/lib/ml/vit";
import { DatasetGate } from "./dataset-gate";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

const parse = ([rows]: CsvRow[][]) => toDigits(rows!);
const PALETTE = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--chart-6)"];

export default function PatchExplorerDemo() {
  return <DatasetGate urls={[DIGITS_URL]} parse={parse}>{(digits) => <Inner digits={digits} />}</DatasetGate>;
}

function Inner({ digits }: { digits: Digit[] }) {
  const [index, setIndex] = useState(0);
  const [p, setP] = useState<"2" | "4">("2");
  const ps = Number(p);
  const digit = digits[index]!;
  const img = Array.from({ length: 8 }, (_, r) => digit.pixels.slice(r * 8, r * 8 + 8).map((v) => v / 16));
  const patches = patchify(img, ps);
  const perRow = 8 / ps;
  const cell = 26;
  const tokens = patches.length + 1;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Yamaq ölçüsü"
          value={p}
          onChange={setP}
          options={[
            { value: "2", label: "2×2" },
            { value: "4", label: "4×4" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="flex flex-wrap items-start gap-6 p-3">
            <figure className="flex flex-col items-center gap-1">
              <svg width={8 * cell} height={8 * cell} role="img" aria-label={`Rəqəm ${digit.label}, ${patches.length} yamağa bölünüb`}>
                {img.map((row, r) =>
                  row.map((v, c) => <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell} height={cell} fill="var(--foreground)" opacity={0.05 + 0.95 * v} />),
                )}
                {patches.map((_, k) => {
                  const r = Math.floor(k / perRow);
                  const c = k % perRow;
                  return (
                    <g key={k}>
                      <rect x={c * ps * cell} y={r * ps * cell} width={ps * cell} height={ps * cell} fill="none" stroke={PALETTE[k % PALETTE.length]} strokeWidth={2.5} />
                      <text x={c * ps * cell + 4} y={r * ps * cell + 13} fontSize={11} fill={PALETTE[k % PALETTE.length]} fontWeight={700}>
                        {k + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
              <figcaption className="text-xs text-muted-foreground">Rəqəm {digit.label}: 8×8 piksel</figcaption>
            </figure>
            <figure className="flex min-w-0 flex-1 flex-col gap-1">
              <figcaption className="text-xs text-muted-foreground">Transformerə verilən ardıcıllıq ({tokens} token)</figcaption>
              <div className="flex flex-wrap gap-1.5" role="list" aria-label="Token ardıcıllığı">
                <div role="listitem" className="flex h-14 w-12 flex-col items-center justify-center rounded border-2 border-[var(--chart-4)] text-[10px] font-semibold">
                  [CLS]
                  <span className="font-mono text-[9px] text-muted-foreground">poz 0</span>
                </div>
                {patches.map((patch, k) => (
                  <div key={k} role="listitem" className="flex flex-col items-center gap-0.5 rounded border-2 p-1" style={{ borderColor: PALETTE[k % PALETTE.length] }}>
                    <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${ps}, 6px)` }} aria-hidden>
                      {patch.map((v, j) => (
                        <span key={j} className="block h-1.5 w-1.5" style={{ background: "var(--foreground)", opacity: 0.08 + 0.92 * v }} />
                      ))}
                    </div>
                    <span className="font-mono text-[9px] text-muted-foreground">poz {k + 1}</span>
                  </div>
                ))}
              </div>
            </figure>
          </div>
        }
        controls={
          <>
            <SliderField label="Şəkil" value={index} min={0} max={Math.min(199, digits.length - 1)} onChange={setIndex} format={(i) => `#${i + 1}`} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Yamaq sayı" value={patches.length} />
              <Stat label="Yamağın ölçüsü" value={`${ps * ps} piksel`} />
              <Stat label="Ardıcıllıq uzunluğu" value={tokens} />
              <Stat label="Diqqət matrisi" value={`${tokens}×${tokens}`} />
            </div>
            <LiveRegion>
              ViT şəkli üst-üstə düşməyən yamaqlara bölür, hər yamağı düzləşdirib xətti qatla vektora çevirir (bu, addımı yamaq ölçüsünə bərabər konvolyusiyadır) və
              sözlər kimi ardıcıllığa düzür. Əvvələ [CLS] tokeni əlavə olunur, hər mövqeyə mövqe yerləşdirməsi toplanır. Kiçik yamaq daha uzun ardıcıllıq və daha
              bahalı diqqət deməkdir: 224×224 şəkil 16×16 yamaqlarla 197 token verir.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
