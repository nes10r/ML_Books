"use client";

import { useId, useMemo, useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { bpeEncode, learnBpe } from "@/lib/ml/nlp";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

const DEFAULT_TEXT =
  "Modellər məlumatdan öyrənir. Modellərin öyrəndiyi qanunauyğunluqlar yeni məlumatda yoxlanılır. Öyrənmə sürəti çox böyük olanda model yaxşı öyrənmir, çox kiçik olanda isə öyrənmə uzun çəkir. Dərin modellər daha çox məlumat və daha çox hesablama tələb edir.";

const PALETTE = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)", "var(--chart-6)"];

export default function BpeTokenizerDemo() {
  const id = useId();
  const [text, setText] = useState(DEFAULT_TEXT);
  const [nMerges, setNMerges] = useState(25);
  const [probe, setProbe] = useState("öyrənməyənlər");

  const full = useMemo(() => learnBpe(text, 80), [text]);
  const merges = full.merges.slice(0, nMerges);
  const tokens = useMemo(() => learnBpe(text, nMerges).tokens, [text, nMerges]);
  const nTokens = tokens.reduce((s, t) => s + t.length, 0);
  const nChars = tokens.reduce((s, t) => s + t.join("").length, 0); // characters incl. the ▁ word markers
  const vocab = new Set(tokens.flat());
  const probeTokens = bpeEncode(probe, merges);

  return (
    <DemoLayout
      plot={
        <div className="space-y-3 p-1">
          <label htmlFor={id} className="text-sm font-medium">
            Təlim mətni (redaktə edə bilərsiniz)
          </label>
          <textarea id={id} value={text} onChange={(e) => setText(e.target.value)} rows={4} className="w-full rounded-md border bg-[var(--surface)] p-2 text-sm" />
          <div className="flex flex-wrap gap-1.5 rounded-md border p-3" aria-label="Tokenləşdirilmiş mətn">
            {tokens.slice(0, 60).map((word, i) => (
              <span key={i} className="inline-flex">
                {word.map((tok, j) => (
                  <span
                    key={j}
                    className="rounded px-1 py-0.5 font-mono text-xs"
                    style={{ background: `color-mix(in oklab, ${PALETTE[(i + j) % PALETTE.length]} 22%, var(--surface))` }}
                  >
                    {tok}
                  </span>
                ))}
              </span>
            ))}
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-muted-foreground">Birləşmələr (öyrənildiyi sıra ilə)</p>
            <ol className="flex flex-wrap gap-1.5 text-xs" aria-label="BPE birləşmələri">
              {merges.map(([a, b], i) => (
                <li key={i} className="rounded border px-1.5 py-0.5 font-mono">
                  {i + 1}. {a}+{b}
                </li>
              ))}
            </ol>
          </div>
        </div>
      }
      controls={
        <>
          <SliderField label="Birləşmə sayı" value={nMerges} min={0} max={Math.max(1, full.merges.length)} onChange={setNMerges} />
          <div className="flex flex-col gap-1.5 text-sm">
            <label htmlFor={`${id}-probe`} className="font-medium">
              Yeni söz
            </label>
            <input id={`${id}-probe`} value={probe} onChange={(e) => setProbe(e.target.value)} className="rounded-md border bg-[var(--surface)] px-2 py-1" />
            <p className="font-mono text-xs" aria-live="polite">
              {probeTokens.join(" · ")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Token sayı" value={nTokens} />
            <Stat label="Simvol sayı" value={nChars} />
            <Stat label="Sıxılma" value={`${(nChars / Math.max(1, nTokens)).toFixed(2)}×`} tone="good" />
            <Stat label="Fərqli token" value={vocab.size} />
          </div>
          <LiveRegion>
            BPE hər addımda mətndə ən çox təkrarlanan qonşu cütünü (məs. “l” + “ə”) yeni tokenə birləşdirir. Tez-tez rast gəlinən şəkilçilər (“lər”, “ın”) və köklər
            (“model”, “öyrən”) tez bir token olur. Mətndə heç vaxt görünməmiş söz də hissələrə bölünərək kodlaşdırılır — naməlum söz problemi yoxdur. ▁ işarəsi sözün
            başlanğıcıdır.
          </LiveRegion>
        </>
      }
    />
  );
}
