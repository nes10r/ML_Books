import type { CsvRow } from "./csv";

export const METRO_URL = "/data/baku-metro-ridership.csv";

export interface MetroDay {
  date: string;
  riders: number;
  holiday: boolean;
  temperature: number;
}

export function toMetro(rows: CsvRow[]): MetroDay[] {
  return rows
    .map((r) => ({ date: String(r.tarix ?? ""), riders: Number(r.sernisin), holiday: Number(r.bayram) === 1, temperature: Number(r.temperatur) }))
    .filter((d) => d.date.length === 10 && Number.isFinite(d.riders));
}
