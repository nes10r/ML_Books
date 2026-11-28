"use client";

import { useMemo, useState } from "react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { SliderField } from "@/components/ui/slider-field";
import { attentionWeights, matVec } from "@/lib/ml/transformer";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

/**
 * A hand-built 4-dimensional toy: features = [noun, adjective/verb, “metro” topic, “weather” topic].
 * The query/key projections make every word look for nouns that share its topic.
 */
const SENTENCE = ["dünən", "metro", "çox", "dolu", "idi", "çünki", "hava", "soyuq", "idi"];
const EMB: Record<string, number[]> = {
  dünən: [0.2, 0, 0.1, 0.1],
  metro: [1, 0, 1, 0],
  çox: [0, 0.4, 0, 0],
  dolu: [0, 1, 0.9, 0],
  idi: [0, 0.3, 0, 0],
  çünki: [0, 0, 0, 0],
  hava: [1, 0, 0, 1],
  soyuq: [0, 1, 0, 0.9],
};
// queries: “which topic am I about?”; keys: “I am a noun with this topic”
const WQ = [
  [0, 0, 3, 0],
  [0, 0, 0, 3],
  [0.5, 0.5, 0, 0],
  [0, 0, 0, 0],
];
const WK = [
  [2, 0, 1, 0],
  [2, 0, 0, 1],
  [0, 0.5, 0, 0],
  [0, 0, 0, 0],
];

export default function SelfAttentionDemo() {
  const [query, setQuery] = useState(3); // "dolu"
  const [causal, setCausal] = useState<"off" | "on">("off");
  const [temperature, setTemperature] = useState(1);

  const { Q, K } = useMemo(() => {
    const X = SENTENCE.map((w) => EMB[w]!);
    return { Q: X.map((x) => matVec(WQ, x).map((v) => v / temperature)), K: X.map((x) => matVec(WK, x)) };
  }, [temperature]);
  const W = attentionWeights(Q, K, causal === "on");
  const row = W[query]!;
  const top = row.indexOf(Math.max(...row));
  const n = SENTENCE.length;

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 border-b px-4 py-3">
        <SegmentedControl
          label="Səbəbli maska"
          value={causal}
          onChange={setCausal}
          options={[
            { value: "off", label: "Yoxdur (kodlayıcı)" },
            { value: "on", label: "Var (dekodlayıcı)" },
          ]}
        />
      </div>
      <DemoLayout
        plot={
          <div className="space-y-4 p-2">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Sorğu sözünü seçin">
              {SENTENCE.map((w, i) => (
                <button
                  key={i}
                  type="button"
                  aria-pressed={i === query}
                  onClick={() => setQuery(i)}
                  className="rounded-md border px-2 py-1 text-sm transition-colors"
                  style={{
                    background: i === query ? "var(--chart-4)" : `color-mix(in oklab, var(--chart-1) ${Math.round(row[i]! * 80)}%, var(--surface))`,
                    color: i === query ? "var(--surface)" : "var(--foreground)",
                  }}
                >
                  {w}
                  <span className="ml-1 font-mono text-[10px] opacity-80">{i === query ? "" : row[i]!.toFixed(2)}</span>
                </button>
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="border-collapse text-xs" aria-label="Diqqət matrisi: sətir — sorğu, sütun — açar">
                <thead>
                  <tr>
                    <th />
                    {SENTENCE.map((w, j) => (
                      <th key={j} className="px-1 pb-1 font-normal text-muted-foreground">
                        {w}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {W.map((r, i) => (
                    <tr key={i} onClick={() => setQuery(i)} className="cursor-pointer">
                      <th className={`pr-2 text-right font-normal ${i === query ? "font-semibold text-[var(--chart-4)]" : "text-muted-foreground"}`}>{SENTENCE[i]}</th>
                      {r.map((v, j) => (
                        <td key={j} className="h-7 w-11 border text-center font-mono tabular-nums" style={{ background: `color-mix(in oklab, var(--chart-1) ${Math.round(v * 85)}%, var(--surface))`, color: v > 0.55 ? "var(--surface)" : "var(--foreground)", outline: i === query ? "2px solid var(--chart-4)" : undefined }}>
                          {v < 0.005 ? "·" : v.toFixed(2)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        }
        controls={
          <>
            <SliderField label="Sorğu sözü" value={query} min={0} max={n - 1} onChange={setQuery} format={(i) => SENTENCE[i]!} />
            <SliderField label="Kəskinlik (1 / temperatur)" value={1 / temperature} min={0.25} max={3} step={0.25} onChange={(v) => setTemperature(1 / v)} format={(v) => v.toFixed(2)} />
            <div className="grid grid-cols-2 gap-2">
              <Stat label="Ən çox diqqət" value={SENTENCE[top]!} tone="good" />
              <Stat label="Çəkisi" value={row[top]!.toFixed(2)} />
            </div>
            <LiveRegion>
              Hər söz sorğu (Q), açar (K) və qiymət (V) vektorları yaradır. Sorğunun hər açarla skalyar hasili √d-yə bölünür və softmax ilə çəkiyə çevrilir. Burada
              çəkilər əl ilə seçilib ki, sifətlər öz mövzusundakı isimə baxsın: “dolu” → “metro”, “soyuq” → “hava”. Real modeldə bu proyeksiyalar öyrənilir və çoxlu
              baş müxtəlif əlaqələri tutur. Səbəbli maskada hər söz yalnız özünə və əvvəlkilərə baxa bilir.
            </LiveRegion>
          </>
        }
      />
    </div>
  );
}
