"use client";

import { useState } from "react";
import { SliderField } from "@/components/ui/slider-field";
import { beamSearch, END, type ToyLM } from "@/lib/ml/nlp";
import { cn } from "@/lib/utils";
import { DemoLayout, LiveRegion, Stat } from "./demo-ui";

/** A tiny hand-made language model: probabilities of the next word given the prefix. */
const LM: ToyLM = {
  "": { gözəl: 0.5, küləkli: 0.4, qədim: 0.1 },
  gözəl: { şəhər: 0.34, dəniz: 0.33, hava: 0.33 },
  küləkli: { şəhər: 0.9, gün: 0.1 },
  qədim: { şəhər: 0.95, qala: 0.05 },
  "gözəl şəhər": { [END]: 0.6, idi: 0.4 },
  "gözəl dəniz": { [END]: 0.5, sahili: 0.5 },
  "gözəl hava": { [END]: 0.7, idi: 0.3 },
  "küləkli şəhər": { [END]: 0.8, idi: 0.2 },
  "küləkli gün": { [END]: 1 },
  "qədim şəhər": { [END]: 0.9, idi: 0.1 },
  "qədim qala": { [END]: 1 },
};

const show = (tokens: string[]) => tokens.filter((t) => t !== END).join(" ") || "—";

export default function BeamSearchDemo() {
  const [width, setWidth] = useState(1);
  const { steps, best } = beamSearch(LM, width);
  const exhaustive = beamSearch(LM, 100).best;
  const optimal = Math.abs(best.logp - exhaustive.logp) < 1e-12;

  return (
    <DemoLayout
      plot={
        <div className="space-y-3 p-1">
          <div className="grid gap-3 sm:grid-cols-3" role="list" aria-label="Hər addımda saxlanılan şüalar">
            {steps.map((beams, s) => (
              <div key={s} role="listitem" className="rounded-lg border p-3">
                <p className="mb-2 text-xs font-medium text-muted-foreground">Addım {s + 1}</p>
                <ul className="space-y-1.5">
                  {beams.map((b, i) => (
                    <li key={i} className={cn("flex items-center justify-between gap-2 rounded px-2 py-1 text-sm", i === 0 && "bg-[color-mix(in_oklab,var(--chart-4)_18%,transparent)]")}>
                      <span>
                        {show(b.tokens)}
                        {b.done && <span className="ml-1 text-xs text-muted-foreground">(son)</span>}
                      </span>
                      <span className="font-mono text-xs tabular-nums">{Math.exp(b.logp).toFixed(3)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="rounded-lg border p-3 text-sm">
            <p className="mb-1 text-xs font-medium text-muted-foreground">Dil modelinin ehtimalları (sol: kontekst, sağ: növbəti söz)</p>
            <ul className="grid gap-1 font-mono text-xs sm:grid-cols-2">
              {Object.entries(LM).map(([ctx, next]) => (
                <li key={ctx}>
                  {ctx || "⟨başlanğıc⟩"} → {Object.entries(next).map(([w, p]) => `${w === END ? "⟨son⟩" : w} ${p}`).join(", ")}
                </li>
              ))}
            </ul>
          </div>
        </div>
      }
      controls={
        <>
          <SliderField label="Şüanın eni (k)" value={width} min={1} max={4} onChange={setWidth} format={(v) => (v === 1 ? "1 (acgöz)" : String(v))} />
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Tapılan cümlə" value={show(best.tokens)} />
            <Stat label="Ehtimalı" value={Math.exp(best.logp).toFixed(3)} tone={optimal ? "good" : "bad"} />
            <Stat label="Ən yaxşı mümkün" value={`${show(exhaustive.tokens)} (${Math.exp(exhaustive.logp).toFixed(3)})`} />
          </div>
          <LiveRegion>
            {width === 1
              ? "Acgöz dekodlama birinci addımda ən ehtimallı sözü (“gözəl”, 0.5) seçir və geri qayıtmır. Lakin “gözəl”-dən sonra ehtimallar bölünür və bütöv cümlənin ehtimalı aşağı düşür."
              : optimal
                ? `Şüa axtarışı ${width} ən yaxşı qismən cümləni saxlayır, ona görə ilk addımda daha az ehtimallı “küləkli” də yaddaşda qalır və nəticədə daha ehtimallı bütöv cümlə tapılır.`
                : "Şüa hələ də dardır — ən yaxşı cümlə tapılmadı."}
          </LiveRegion>
        </>
      }
    />
  );
}
