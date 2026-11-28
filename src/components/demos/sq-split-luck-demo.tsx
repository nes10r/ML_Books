"use client";

import { RotateCcw, Shuffle } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { fitLinearRegression, fitPolynomialRidge, predictLinear, predictPolynomial, type Point } from "@/lib/ml/regression";
import { FERT } from "@/lib/ml/statquest-data";
import { mse, randomSplit, type Predictor } from "@/lib/ml/statquest";
import { DemoLayout, Legend, LiveRegion, Stat } from "./demo-ui";
import { linePath, Plot } from "./plot";

const fitLine = (pts: Point[]): Predictor => {
  const m = fitLinearRegression(pts);
  return (x) => predictLinear(m, x);
};
const fitQuad = (pts: Point[]): Predictor => {
  const m = fitPolynomialRidge(pts, 2, 0, { xMin: 0, xMax: 10 });
  return (x) => predictPolynomial(m, x);
};

/** Test MSE of the line and the quadratic for one random 75/25 split. */
export function evaluateSplit(seed: number) {
  const { train, test } = randomSplit(FERT, 0.25, seed);
  const fl = fitLine(train);
  const fq = fitQuad(train);
  return { train, test, fl, fq, line: mse(test, fl), quad: mse(test, fq) };
}

const XS = Array.from({ length: 100 }, (_, i) => 0.2 + (i / 99) * 9.7);

export default function SqSplitLuckDemo() {
  const [seeds, setSeeds] = useState<number[]>([1]);
  const history = useMemo(() => seeds.map(evaluateSplit), [seeds]);
  const cur = history.at(-1)!;
  const lineWins = history.filter((h) => h.line < h.quad).length;
  const testSet = new Set(cur.test.map((p) => `${p.x},${p.y}`));
  const maxM = Math.max(0.5, ...history.flatMap((h) => [h.line, h.quad]));

  return (
    <DemoLayout
      plot={
        <div className="space-y-3">
          <Plot height={280} xDomain={[0, 10]} yDomain={[0.5, 5]} xLabel="Gübrə (q)" yLabel="Məhsul (kq)" ariaLabel={`Bu bölgüdə test MSE: xətt ${cur.line.toFixed(3)}, əyri ${cur.quad.toFixed(3)}`}>
            {(s) => (
              <g>
                <g clipPath={`url(#${s.clipId})`}>
                  <path d={linePath(XS.map((x) => ({ x, y: cur.fl(x) })), s)} stroke="var(--chart-2)" strokeWidth={2.2} fill="none" />
                  <path d={linePath(XS.map((x) => ({ x, y: cur.fq(x) })), s)} stroke="var(--chart-1)" strokeWidth={2.2} fill="none" />
                </g>
                {FERT.map((p, i) =>
                  testSet.has(`${p.x},${p.y}`) ? (
                    <rect key={i} x={s.x(p.x) - 5} y={s.y(p.y) - 5} width={10} height={10} fill="var(--surface)" stroke="var(--chart-4)" strokeWidth={2} />
                  ) : (
                    <circle key={i} cx={s.x(p.x)} cy={s.y(p.y)} r={4.5} fill="var(--muted-foreground)" opacity={0.7} />
                  ),
                )}
              </g>
            )}
          </Plot>
          <Legend
            items={[
              { label: "Təlim (18)", swatch: <circle cx={7} cy={7} r={4} fill="var(--muted-foreground)" /> },
              { label: "Test (6)", swatch: <rect x={2.5} y={2.5} width={9} height={9} fill="var(--surface)" stroke="var(--chart-4)" strokeWidth={2} /> },
              { label: "Düz xətt", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-2)" strokeWidth={2.2} /> },
              { label: "Kvadratik əyri", swatch: <line x1={0} y1={7} x2={14} y2={7} stroke="var(--chart-1)" strokeWidth={2.2} /> },
            ]}
          />
          <Plot
            height={200}
            xDomain={[0, maxM * 1.05]}
            yDomain={[0, maxM * 1.05]}
            xLabel="Test MSE — düz xətt"
            yLabel="Test MSE — əyri"
            formatX={(v) => v.toFixed(2)}
            formatY={(v) => v.toFixed(2)}
            ariaLabel={`${history.length} bölgü: ${lineWins} dəfə düz xətt qalib gəldi`}
          >
            {(s) => (
              <g>
                <line x1={s.x(0)} y1={s.y(0)} x2={s.x(maxM * 1.05)} y2={s.y(maxM * 1.05)} stroke="var(--muted-foreground)" strokeDasharray="4 4" />
                {history.map((h, i) => (
                  <circle key={i} cx={s.x(h.line)} cy={s.y(h.quad)} r={i === history.length - 1 ? 6 : 4} fill={h.line < h.quad ? "var(--chart-2)" : "var(--chart-1)"} opacity={i === history.length - 1 ? 1 : 0.6} stroke={i === history.length - 1 ? "var(--foreground)" : "none"} />
                ))}
              </g>
            )}
          </Plot>
          <p className="px-1 text-xs text-muted-foreground">Hər nöqtə bir bölgüdür. Diaqonaldan yuxarıdakı nöqtələrdə düz xətt qalib gəlib.</p>
        </div>
      }
      controls={
        <>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setSeeds((s) => [...s, s.length + 1])}>
              <Shuffle /> Yenidən böl
            </Button>
            <Button size="sm" variant="outline" onClick={() => setSeeds((s) => [...s, ...Array.from({ length: 20 }, (_, i) => s.length + i + 1)])}>
              +20 bölgü
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setSeeds([1])}>
              <RotateCcw /> Sıfırla
            </Button>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Stat label="Xətt: test MSE" value={cur.line.toFixed(3)} tone={cur.line < cur.quad ? "good" : "neutral"} />
            <Stat label="Əyri: test MSE" value={cur.quad.toFixed(3)} tone={cur.quad <= cur.line ? "good" : "neutral"} />
            <Stat label="Bölgü sayı" value={history.length} />
            <Stat label="Xətt qalib gəldi" value={`${lineWins} dəfə`} />
          </div>
          <LiveRegion>
            Eyni məlumat, eyni iki model — yalnız hansı 6 nöqtənin testə düşdüyü dəyişir. {history.length > 1 ? `${history.length} bölgüdən ${lineWins}-də “yanlış” model (düz xətt) qalib görünür.` : "Bir neçə dəfə yenidən bölün və nəticənin necə dəyişdiyinə baxın."} Tək bölgüyə güvənmək təhlükəlidir — çarpaz yoxlama məhz bunu həll edir.
          </LiveRegion>
        </>
      }
    />
  );
}
