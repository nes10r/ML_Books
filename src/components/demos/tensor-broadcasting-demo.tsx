"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { broadcastShapes } from "@/lib/ml/tensor-shapes";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

type BKind = "scalar" | "row" | "col" | "row2d" | "full" | "wrong";

const fmtShape = (s: readonly number[]) => (s.length === 0 ? "()" : `(${s.join(", ")}${s.length === 1 ? "," : ""})`);

function bShape(kind: BKind, m: number, n: number): number[] {
  switch (kind) {
    case "scalar":
      return [];
    case "row":
      return [n];
    case "col":
      return [m, 1];
    case "row2d":
      return [1, n];
    case "full":
      return [m, n];
    case "wrong":
      return [m]; // incompatible with (m, n) unless m = n or m = 1
  }
}

/** Values of a tensor of the given (≤2-D) shape, laid out as rows × cols. */
function tensorValues(shape: readonly number[], base: number, step: number): number[][] {
  const rows = shape.length === 2 ? shape[0]! : 1;
  const cols = shape.length === 0 ? 1 : shape.length === 1 ? shape[0]! : shape[1]!;
  return Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => base + i * step * 10 + j * step));
}

function Grid({ values, ghostRows = 0, ghostCols = 0, label, tone }: { values: number[][]; ghostRows?: number; ghostCols?: number; label: string; tone: string }) {
  const rows = Math.max(values.length, ghostRows);
  const cols = Math.max(values[0]?.length ?? 1, ghostCols);
  return (
    <figure className="flex flex-col items-center gap-1.5">
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(2.25rem, 1fr))` }} role="table" aria-label={label}>
        {Array.from({ length: rows }, (_, i) =>
          Array.from({ length: cols }, (_, j) => {
            const real = i < values.length && j < (values[0]?.length ?? 1);
            const v = values[Math.min(i, values.length - 1)]![Math.min(j, (values[0]?.length ?? 1) - 1)]!;
            return (
              <div
                key={`${i}-${j}`}
                role="cell"
                className="flex h-9 items-center justify-center rounded-md border font-mono text-xs tabular-nums"
                style={{
                  background: real ? `color-mix(in oklab, ${tone} 22%, var(--surface))` : "transparent",
                  borderStyle: real ? "solid" : "dashed",
                  color: real ? "var(--foreground)" : "var(--muted-foreground)",
                }}
              >
                {v}
              </div>
            );
          }),
        )}
      </div>
      <figcaption className="text-xs text-muted-foreground">{label}</figcaption>
    </figure>
  );
}

export default function TensorBroadcastingDemo() {
  const [m, setM] = useState(2);
  const [n, setN] = useState(3);
  const [kind, setKind] = useState<BKind>("row");

  const aShape = [m, n];
  const bS = bShape(kind, m, n);
  const res = broadcastShapes(aShape, bS);
  const A = tensorValues(aShape, 1, 1);
  const B = tensorValues(bS, 100, 100);
  const result = res.ok ? A.map((row, i) => row.map((a, j) => a + B[B.length === 1 ? 0 : i]![B[0]!.length === 1 ? 0 : j]!)) : null;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="B-nin forması"
          value={kind}
          onChange={setKind}
          options={[
            { value: "scalar", label: "skalyar" },
            { value: "row", label: "(n,)" },
            { value: "row2d", label: "(1, n)" },
            { value: "col", label: "(m, 1)" },
            { value: "full", label: "(m, n)" },
            { value: "wrong", label: "(m,)" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="flex flex-wrap items-start justify-center gap-6 p-4">
            <Grid values={A} label={`A ${fmtShape(aShape)}`} tone="var(--chart-1)" />
            <span className="self-center font-mono text-xl" aria-hidden>
              +
            </span>
            <Grid values={B} ghostRows={res.ok ? m : 0} ghostCols={res.ok ? n : 0} label={`B ${fmtShape(bS)}${res.ok ? " → genişləndirilir" : ""}`} tone="var(--chart-3)" />
            <span className="self-center font-mono text-xl" aria-hidden>
              =
            </span>
            {result ? (
              <Grid values={result} label={`A + B ${fmtShape(res.ok ? res.shape : [])}`} tone="var(--chart-4)" />
            ) : (
              <div role="alert" className="self-center rounded-md border border-[var(--danger)] px-3 py-2 text-sm text-[var(--danger)]">
                RuntimeError: {res.ok ? "" : res.reason}
              </div>
            )}
          </div>
        }
        controls={
          <>
            <SliderField label="A-nın sətirləri (m)" value={m} min={1} max={4} onChange={setM} />
            <SliderField label="A-nın sütunları (n)" value={n} min={1} max={5} onChange={setN} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="A forması" value={fmtShape(aShape)} />
              <Stat label="B forması" value={fmtShape(bS)} />
              <Stat label="Nəticə" value={res.ok ? fmtShape(res.shape) : "xəta"} tone={res.ok ? "good" : "bad"} />
            </div>
            <LiveRegion>
              Formalar <b>sağdan</b> müqayisə olunur. İki ölçü bərabərdirsə və ya biri 1-dirsə, uyğundur: 1 olan ölçü “uzadılır” (qırıq xətli xanalar), yaddaşda
              isə surət çıxarılmır. Çatışmayan ölçülər soldan 1 kimi qəbul edilir. {res.ok ? "" : "Burada son ölçülər fərqlidir və heç biri 1 deyil — PyTorch xəta verir."}
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
