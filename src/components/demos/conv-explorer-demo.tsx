"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { conv2d, KERNELS, maxPool, sampleImage, type KernelId, type SampleImage } from "@/lib/ml/vision";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

function Heat({ img, cell, highlight, label, signed }: { img: number[][]; cell: number; highlight?: { r: number; c: number; size: number }; label: string; signed?: boolean }) {
  const rows = img.length;
  const cols = img[0]?.length ?? 0;
  const max = Math.max(1e-9, ...img.flat().map(Math.abs));
  return (
    <figure className="flex flex-col items-center gap-1">
      <svg width={cols * cell} height={rows * cell} viewBox={`0 0 ${cols * cell} ${rows * cell}`} role="img" aria-label={`${label}: ${rows}×${cols}`} className="max-w-full">
        {img.map((row, r) =>
          row.map((v, c) => {
            const t = v / max;
            const fill = signed ? (t >= 0 ? "var(--chart-4)" : "var(--chart-1)") : "var(--foreground)";
            return <rect key={`${r}-${c}`} x={c * cell} y={r * cell} width={cell - 0.5} height={cell - 0.5} fill={fill} opacity={signed ? Math.abs(t) * 0.9 + 0.04 : Math.max(0.04, t)} />;
          }),
        )}
        {highlight && (
          <rect x={highlight.c * cell} y={highlight.r * cell} width={highlight.size * cell} height={highlight.size * cell} fill="none" stroke="var(--chart-2)" strokeWidth={2.5} />
        )}
      </svg>
      <figcaption className="text-xs text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export default function ConvExplorerDemo() {
  const [image, setImage] = useState<SampleImage>("cross");
  const [kernelId, setKernelId] = useState<KernelId>("vertical");
  const [stride, setStride] = useState(1);
  const [padding, setPadding] = useState<"valid" | "same">("valid");
  const [pos, setPos] = useState(0);

  const img = sampleImage(image);
  const kernel = KERNELS[kernelId].k;
  const p = padding === "same" ? 1 : 0;
  const fmap = conv2d(img, kernel, stride, p);
  const relu = fmap.map((r) => r.map((v) => Math.max(0, v)));
  const pooled = relu.length >= 2 ? maxPool(relu, 2) : relu;
  const outH = fmap.length;
  const outW = fmap[0]?.length ?? 0;
  const total = outH * outW;
  const idx = Math.min(pos, total - 1);
  const oi = Math.floor(idx / outW);
  const oj = idx % outW;
  // window position in the (unpadded) input coordinates
  const wr = oi * stride - p;
  const wc = oj * stride - p;
  const value = fmap[oi]?.[oj] ?? 0;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Şəkil"
          value={image}
          onChange={setImage}
          options={[
            { value: "cross", label: "Xaç" },
            { value: "square", label: "Kvadrat" },
            { value: "circle", label: "Halqa" },
            { value: "diagonal", label: "Diaqonal" },
          ]}
        />
        <SegmentedControl label="Filtr" value={kernelId} onChange={setKernelId} options={(Object.keys(KERNELS) as KernelId[]).map((k) => ({ value: k, label: KERNELS[k].label }))} />
      </div>
      <DemoLayout
        plot={
          <div className="flex flex-wrap items-start justify-center gap-5 p-3">
            <Heat img={img} cell={16} highlight={{ r: wr, c: wc, size: 3 }} label={`Giriş ${img.length}×${img.length}`} />
            <figure className="flex flex-col items-center gap-1">
              <table className="border-collapse font-mono text-xs" aria-label="Filtrin çəkiləri">
                <tbody>
                  {kernel.map((row, r) => (
                    <tr key={r}>
                      {row.map((v, c) => (
                        <td key={c} className="h-8 w-10 border text-center tabular-nums">
                          {Number.isInteger(v) ? v : v.toFixed(2)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <figcaption className="text-xs text-muted-foreground">Filtr 3×3</figcaption>
            </figure>
            <Heat img={fmap} cell={16} highlight={{ r: oi, c: oj, size: 1 }} label={`Əlamət xəritəsi ${outH}×${outW}`} signed />
            <Heat img={pooled} cell={16} label={`ReLU + MaxPool 2×2 → ${pooled.length}×${pooled[0]?.length ?? 0}`} />
          </div>
        }
        controls={
          <>
            <SliderField label="Çıxış mövqeyi" value={idx} min={0} max={Math.max(0, total - 1)} onChange={setPos} format={() => `(${oi}, ${oj})`} />
            <SliderField label="Addım (stride)" value={stride} min={1} max={3} onChange={(v) => { setStride(v); setPos(0); }} />
            <SegmentedControl
              label="Doldurma (padding)"
              value={padding}
              onChange={(v) => { setPadding(v); setPos(0); }}
              options={[
                { value: "valid", label: "valid (p = 0)" },
                { value: "same", label: "same (p = 1)" },
              ]}
            />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Çıxış forması" value={`${outH}×${outW}`} />
              <Stat label="Bu mövqedə cavab" value={value.toFixed(2)} />
            </div>
            <LiveRegion>
              Filtr pəncərəsi (sarı) giriş üzərində sürüşür: hər mövqedə 9 pikselin filtr çəkilərinə hasillərinin cəmi əlamət xəritəsinin bir xanası olur (narıncı
              — müsbət, bənövşəyi — mənfi). Ölçü: ⌊(H + 2p − k)/s⌋ + 1 = ⌊({img.length} + {2 * p} − 3)/{stride}⌋ + 1 = {outH}. Şaquli kənar filtri şaquli xətlərə
              güclü cavab verir, üfüqi xətlərə isə demək olar ki, heç cavab vermir.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
