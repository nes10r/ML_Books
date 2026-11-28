"use client";

import { useId, useState } from "react";
import { bitFields, formatInfo, FORMATS, roundToFormat, type FormatId } from "@/lib/ml/precision";
import { DemoLayout, LiveRegion } from "./demo-ui";

const PRESETS = [3.14159265, 0.1, 70000, 1e-8, 65504, 1000.7];

function Bits({ s, color }: { s: string; color: string }) {
  return (
    <span className="font-mono text-[11px] tracking-tight" style={{ color }}>
      {s}
    </span>
  );
}

export default function NumberFormatsDemo() {
  const id = useId();
  const [text, setText] = useState("3.14159265");
  const x = Number(text.replace(",", "."));
  const valid = Number.isFinite(x);

  return (
    <DemoLayout
      plot={
        <div className="overflow-x-auto p-2">
          <table className="w-full text-sm" aria-label="Ədədin müxtəlif formatlarda təsviri">
            <thead>
              <tr className="text-left text-xs text-muted-foreground">
                <th className="py-1 font-medium">Format</th>
                <th className="font-medium">Saxlanılan qiymət</th>
                <th className="font-medium">Nisbi xəta</th>
                <th className="font-medium">Bitlər: işarə · eksponent · mantissa</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(FORMATS) as FormatId[]).map((k) => {
                const f = FORMATS[k];
                const r = valid ? roundToFormat(x, f) : NaN;
                const err = valid && x !== 0 ? Math.abs(r - x) / Math.abs(x) : 0;
                const b = bitFields(r, f);
                return (
                  <tr key={k} className="border-t align-top">
                    <td className="py-2 font-medium">
                      {f.name}
                      <div className="text-[11px] text-muted-foreground">{formatInfo(f).bits} bit</div>
                    </td>
                    <td className="py-2 font-mono tabular-nums">{Number.isFinite(r) ? r.toPrecision(10).replace(/\.?0+$/, "") : r > 0 ? "∞ (daşma)" : "—"}</td>
                    <td className={`py-2 font-mono tabular-nums ${err > 0.01 || !Number.isFinite(r) ? "text-[var(--danger)]" : ""}`}>
                      {!Number.isFinite(r) ? "∞" : r === 0 && x !== 0 ? "100% (sıfıra düşdü)" : err.toExponential(1)}
                    </td>
                    <td className="py-2">
                      <Bits s={b.sign} color="var(--chart-4)" /> <Bits s={b.exponent} color="var(--chart-1)" /> <Bits s={b.mantissa} color="var(--chart-3)" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <table className="mt-4 w-full text-xs" aria-label="Formatların diapazonu">
            <thead>
              <tr className="text-left text-muted-foreground">
                <th className="font-medium">Format</th>
                <th className="font-medium">Maksimum</th>
                <th className="font-medium">Ən kiçik normal</th>
                <th className="font-medium">eps (1-dən sonrakı addım)</th>
              </tr>
            </thead>
            <tbody>
              {(Object.keys(FORMATS) as FormatId[]).map((k) => {
                const i = formatInfo(FORMATS[k]);
                return (
                  <tr key={k} className="font-mono tabular-nums">
                    <td className="font-sans">{FORMATS[k].name}</td>
                    <td>{i.max.toPrecision(3)}</td>
                    <td>{i.minNormal.toPrecision(3)}</td>
                    <td>{i.eps.toPrecision(3)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      }
      controls={
        <>
          <label htmlFor={id} className="text-sm font-medium">
            Ədəd
          </label>
          <input id={id} value={text} onChange={(e) => setText(e.target.value)} inputMode="decimal" className="rounded-md border bg-[var(--surface)] px-2 py-1 font-mono" />
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button key={p} type="button" onClick={() => setText(String(p))} className="rounded-full border px-2 py-0.5 font-mono text-xs">
                {p}
              </button>
            ))}
          </div>
          <LiveRegion>
            {!valid
              ? "Düzgün ədəd daxil edin."
              : "float16 yalnız 5 eksponent biti saxlayır: 65 504-dən böyük ədədlər sonsuzluğa “daşır”, 6·10⁻⁵-dən kiçik ədədlər isə dəqiqliyini itirir və sıfıra düşə bilər — ona görə fp16 təlimində itki miqyaslanır. bfloat16 float32 qədər geniş diapazona malikdir (8 eksponent biti), lakin cəmi 7 mantissa biti var — təxminən 2–3 onluq rəqəm dəqiqliyi."}
          </LiveRegion>
        </>
      }
    />
  );
}
