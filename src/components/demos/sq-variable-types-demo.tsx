"use client";

import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { LiveRegion } from "./demo-ui";

type Kind = "" | "continuous" | "discrete" | "categorical";
type Role = "" | "independent" | "dependent";

export interface Column {
  name: string;
  sample: string[];
  kind: Exclude<Kind, "">;
  role: Exclude<Role, "">;
  why: string;
}

export const COLUMNS: Column[] = [
  { name: "Dərs saatı", sample: ["1.5", "3.25", "0.75"], kind: "continuous", role: "independent", why: "İstənilən kəsr ola bilər (2.37 saat da mənalıdır) — kəsilməzdir. Bal ondan asılıdır, o baldan yox." },
  { name: "Buraxılmış dərs sayı", sample: ["0", "3", "7"], kind: "discrete", role: "independent", why: "Sayılır: 2.5 dərs buraxmaq olmaz — diskretdir." },
  { name: "Fakültə", sample: ["Fizika", "Tarix", "İqtisad"], kind: "categorical", role: "independent", why: "Ədəd deyil, qrupdur; aralarında sıra və ya məsafə yoxdur." },
  { name: "Kitabxanaya gəliş (həftədə)", sample: ["2", "5", "0"], kind: "discrete", role: "independent", why: "Tam ədədlə sayılır — diskretdir." },
  { name: "İmtahan balı", sample: ["57.5", "81", "64.25"], kind: "continuous", role: "dependent", why: "Proqnozlaşdırmaq istədiyimiz dəyişəndir (asılı). Ölçmə dəqiqliyindən asılı olaraq kəsr ala bilər." },
];

const KIND_LABEL: Record<Exclude<Kind, "">, string> = { continuous: "Kəsilməz", discrete: "Diskret", categorical: "Kateqorial" };
const ROLE_LABEL: Record<Exclude<Role, "">, string> = { independent: "Asılı olmayan (xüsusiyyət)", dependent: "Asılı (hədəf)" };

export default function SqVariableTypesDemo() {
  const [kinds, setKinds] = useState<Kind[]>(() => COLUMNS.map(() => ""));
  const [roles, setRoles] = useState<Role[]>(() => COLUMNS.map(() => ""));
  const [checked, setChecked] = useState(false);

  const correct = COLUMNS.filter((c, i) => kinds[i] === c.kind && roles[i] === c.role).length;
  const complete = kinds.every(Boolean) && roles.every(Boolean);

  return (
    <div className="space-y-4 p-4">
      <p className="text-sm text-muted-foreground">
        Bir universitetin tələbə cədvəli. Hər sütun üçün məlumat növünü və rolunu seçin, sonra yoxlayın. Məqsəd: <b>imtahan balını</b> proqnozlaşdırmaq.
      </p>
      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[640px] text-sm">
          <caption className="sr-only">Dəyişənlər, nümunə qiymətlər və seçimləriniz</caption>
          <thead className="bg-surface-muted/60 text-left text-xs text-muted-foreground">
            <tr>
              <th scope="col" className="p-3">Sütun</th>
              <th scope="col" className="p-3">Nümunə qiymətlər</th>
              <th scope="col" className="p-3">Məlumat növü</th>
              <th scope="col" className="p-3">Rolu</th>
              {checked && <th scope="col" className="p-3"><span className="sr-only">Nəticə</span></th>}
            </tr>
          </thead>
          <tbody className="divide-y">
            {COLUMNS.map((c, i) => {
              const ok = kinds[i] === c.kind && roles[i] === c.role;
              return (
                <tr key={c.name} className="align-top">
                  <th scope="row" className="p-3 text-left font-medium">{c.name}</th>
                  <td className="p-3 font-mono text-xs text-muted-foreground">{c.sample.join(", ")}</td>
                  <td className="p-3">
                    <select
                      aria-label={`${c.name}: məlumat növü`}
                      value={kinds[i]}
                      onChange={(e) => {
                        setChecked(false);
                        setKinds((k) => k.map((v, j) => (j === i ? (e.target.value as Kind) : v)));
                      }}
                      className="w-full rounded-md border bg-surface px-2 py-1.5"
                    >
                      <option value="">— seçin —</option>
                      {Object.entries(KIND_LABEL).map(([v, l]) => (
                        <option key={v} value={v}>{l}</option>
                      ))}
                    </select>
                  </td>
                  <td className="p-3">
                    <select
                      aria-label={`${c.name}: rolu`}
                      value={roles[i]}
                      onChange={(e) => {
                        setChecked(false);
                        setRoles((r) => r.map((v, j) => (j === i ? (e.target.value as Role) : v)));
                      }}
                      className="w-full rounded-md border bg-surface px-2 py-1.5"
                    >
                      <option value="">— seçin —</option>
                      {Object.entries(ROLE_LABEL).map(([v, l]) => (
                        <option key={v} value={v}>{l}</option>
                      ))}
                    </select>
                  </td>
                  {checked && (
                    <td className="p-3">
                      {ok ? (
                        <CheckCircle2 className="size-5 text-success" aria-label="Düzgün" />
                      ) : (
                        <span className="flex items-start gap-1.5 text-xs text-danger">
                          <XCircle className="size-5 shrink-0" aria-hidden />
                          <span>
                            {KIND_LABEL[c.kind]}, {ROLE_LABEL[c.role].toLowerCase()}. {c.why}
                          </span>
                        </span>
                      )}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={() => setChecked(true)} disabled={!complete}>
          Yoxla
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setKinds(COLUMNS.map(() => ""));
            setRoles(COLUMNS.map(() => ""));
            setChecked(false);
          }}
        >
          <RotateCcw /> Sıfırla
        </Button>
      </div>
      <LiveRegion>
        {!complete
          ? "Bütün sütunlar üçün hər iki seçimi edin — sonra “Yoxla” düyməsi aktivləşəcək."
          : checked
            ? correct === COLUMNS.length
              ? "Əla! Hamısı düzgündür: bir asılı dəyişən (bal) və dörd xüsusiyyət, onların arasında kəsilməz, diskret və kateqorial növlər var."
              : `${COLUMNS.length} sütundan ${correct}-i düzgündür. Səhv olanların yanında izah var.`
            : "Seçimlər tamamdır — yoxlamağa hazırsınız."}
      </LiveRegion>
    </div>
  );
}
