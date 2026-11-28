/**
 * Small, hand-sized datasets shared by the "Vizual ML Bələdçisi" lessons,
 * demos and Python scripts. They are synthetic and original to this platform;
 * the Python scripts in the chapter code folders contain identical copies so every
 * number quoted in a lesson can be reproduced in both places.
 */
import type { Point } from "./regression";

const zip = (xs: readonly number[], ys: readonly number[]): Point[] => xs.map((x, i) => ({ x, y: ys[i]! }));

/** Hours studied → exam score (0–100) for ten students. */
export const STUDY_HOURS = [0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5, 4.0, 4.5, 5.0] as const;
export const STUDY_SCORES = [35, 48, 42, 55, 50, 66, 58, 71, 74, 79] as const;
export const STUDY: Point[] = zip(STUDY_HOURS, STUDY_SCORES);
/** Pass mark used in the classification examples. */
export const PASS_MARK = 60;

/** Three points used to follow gradient descent by hand. Least squares: intercept 1, slope 2.5. */
export const GD3: Point[] = [
  { x: 1, y: 4 },
  { x: 2, y: 5 },
  { x: 3, y: 9 },
];

/** Fertilizer per plant (g) → tomato yield (kg). The true relationship saturates (curves). */
export const FERT_X = [
  0.4, 0.7, 1.8, 2.3, 2.4, 2.7, 2.9, 3.2, 3.2, 4.5, 4.7, 5.1, 5.6, 6.1, 6.2, 6.2, 7.7, 7.8, 7.9, 8.1, 8.6, 8.8, 9.7, 9.8,
] as const;
export const FERT_Y = [
  1.45, 1.6, 1.56, 2.52, 2.75, 2.94, 2.45, 2.93, 2.76, 3.2, 3.9, 3.33, 3.69, 4.09, 3.59, 3.76, 3.99, 3.98, 3.54, 4.01, 4.49,
  3.49, 4.37, 4.12,
] as const;
export const FERT: Point[] = zip(FERT_X, FERT_Y);
/** Fixed split used in the "line vs squiggle" lesson: even indices train, odd indices test. */
export const FERT_TRAIN: Point[] = FERT.filter((_, i) => i % 2 === 0);
export const FERT_TEST: Point[] = FERT.filter((_, i) => i % 2 === 1);

/** Weights (g) of 60 apples from one orchard. Mean ≈ 149.8 g, sd ≈ 16.2 g. */
export const APPLES = [
  138, 186, 164, 128, 151, 160, 147, 162, 149, 162, 176, 138, 154, 142, 152, 129, 140, 146, 166, 171, 126, 136, 162, 114, 142,
  148, 173, 162, 144, 143, 145, 177, 142, 145, 156, 148, 146, 130, 150, 142, 171, 162, 150, 162, 144, 169, 150, 161, 127, 156,
  120, 113, 145, 134, 153, 190, 135, 139, 154, 159,
] as const;

/** Tomato yield (kg per plant) with fertilizer A and B — the p-value example. */
export const YIELD_A = [4.9, 4.8, 5.6, 5.4, 4.2, 4.9, 5.0, 4.2] as const;
export const YIELD_B = [6.1, 5.2, 6.7, 6.1, 6.0, 5.4, 5.8, 4.3] as const;

/** Twenty students: hours studied, hours slept the night before, shoe size (EU) → exam score. Shoe size is pure noise. */
export const MULTI_HOURS = [1.1, 2.7, 3.2, 0.6, 1.2, 4.7, 0.8, 1.1, 4.8, 3.3, 2.2, 2.8, 3.5, 1.7, 1.1, 4.0, 3.5, 2.8, 4.2, 3.0] as const;
export const MULTI_SLEEP = [8.9, 5.4, 7.0, 6.7, 6.1, 7.2, 5.6, 8.1, 8.4, 5.1, 6.6, 5.7, 4.9, 8.5, 6.4, 5.2, 7.5, 5.4, 8.6, 5.5] as const;
export const MULTI_SHOE = [42, 41, 43, 38, 40, 39, 38, 41, 42, 40, 44, 43, 42, 42, 43, 38, 42, 42, 37, 42] as const;
export const MULTI_SCORE = [54, 61, 64, 44, 49, 74, 45, 52, 86, 58, 62, 62, 61, 62, 54, 76, 62, 62, 81, 59] as const;
