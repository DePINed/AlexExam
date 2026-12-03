/** Pure helpers shared by the unlimited-practice generators: seeded PRNG, formatting, answer checking. No React here. */

export type Rng = {
  /** uniform in [0, 1) */
  next: () => number;
  /** integer in [a, b] inclusive */
  int: (a: number, b: number) => number;
  /** value in [min, max] on a grid of `step` */
  step: (min: number, max: number, step: number) => number;
  pick: <T>(arr: readonly T[]) => T;
  chance: (p: number) => boolean;
};

/** mulberry32: small, fast, deterministic. The first problem of each generator is built from a fixed seed so SSR and hydration agree. */
export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (lo: number, hi: number) => lo + Math.floor(next() * (hi - lo + 1));
  const step = (min: number, max: number, s: number) => {
    const k = Math.round((max - min) / s);
    return round(min + int(0, k) * s, 10);
  };
  const pick = <T,>(arr: readonly T[]) => arr[int(0, arr.length - 1)];
  const chance = (p: number) => next() < p;
  return { next, int, step, pick, chance };
}

export function round(x: number, dp: number): number {
  const f = 10 ** dp;
  return Math.round((x + Number.EPSILON) * f) / f;
}

// ---- formatting --------------------------------------------------------------

/** plain number with thousands separators, fixed decimals */
export function num(x: number, dp = 2): string {
  return x.toLocaleString("en-US", { minimumFractionDigits: dp, maximumFractionDigits: dp });
}
/** number with up to `dp` decimals, trailing zeros removed (for question inputs) */
export function numq(x: number, dp = 2): string {
  return x.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: dp });
}
export function eur(x: number, dp = 2): string {
  return (x < 0 ? "−€" : "€") + num(Math.abs(x), dp);
}
/** decimal → percent string with fixed decimals: 0.1235 → "12.35%" */
export function pc(x: number, dp = 2): string {
  const v = x * 100;
  return (v < 0 ? "−" : "") + num(Math.abs(v), dp) + "%";
}
/** decimal → percent for question inputs: 0.125 → "12.5%", 0.12 → "12%" */
export function pcq(x: number, dp = 2): string {
  const v = round(x * 100, dp);
  return (v < 0 ? "−" : "") + numq(Math.abs(v), dp) + "%";
}
/** signed plain number (for sums of deviations etc.) */
export function sgn(x: number, dp = 4): string {
  return (x < 0 ? "−" : "") + num(Math.abs(x), dp);
}
export function millions(x: number): string {
  return "€" + numq(x / 1e6, 3) + " million";
}

// ---- problems ----------------------------------------------------------------

export type Solution = {
  plan: string;
  steps: string[];
  evaluate: string;
  hook: string;
};

export type Problem = {
  /** sub-type label, revealed after checking */
  sub: string;
  question: string;
  kind: "number" | "choice";
  /** what the input expects, shown next to the box, e.g. "%" or "€" */
  unit: string;
  /** numeric answer in the unit shown (percent answers are stored in percent units, 12.5 not 0.125) */
  answer: number;
  /** formatted correct answer for display */
  display: string;
  /** extra multipliers that are also accepted (0.125 typed for a 12.5% answer: ×100) */
  alt?: number[];
  /** absolute tolerance floor (relative 0.5% always applies too) */
  absTol?: number;
  /** choice problems */
  options?: string[];
  answerIndex?: number;
  solution: Solution;
};

export type Maker = (rng: Rng) => Problem;

export function parseNumber(s: string): number | null {
  let t = s.trim().replace(/[€$%\s]/g, "").replace(/−/g, "-");
  if (!t) return null;
  if (t.includes(",") && t.includes(".")) t = t.replace(/,/g, "");
  else if (t.includes(",")) {
    t = /^-?\d{1,3}(,\d{3})+$/.test(t) ? t.replace(/,/g, "") : t.replace(",", ".");
  }
  const v = Number(t);
  return Number.isFinite(v) ? v : null;
}

export function isClose(x: number, answer: number, absTol = 0.01): boolean {
  return Math.abs(x - answer) <= Math.max(absTol, 0.005 * Math.abs(answer));
}

/** true if the typed number matches the answer in the stated unit or in one of the accepted alternative scalings */
export function checkNumber(p: Problem, x: number): boolean {
  const mults = [1, ...(p.alt ?? [])];
  return mults.some((m) => isClose(x * m, p.answer, p.absTol ?? 0.01));
}

export const NAMES = [
  "Harbor Foods", "Northwind Energy", "Bluebell Pharma", "Kestrel Logistics", "Granite Tools",
  "Lumen Media", "Saffron Retail", "Orca Marine", "Verdant Agri", "Pinecrest Software",
  "Copperline Mining", "Meridian Hotels", "Falcon Aerospace", "Willow Health", "Atlas Cement",
];

/** convenience constructors for percent / euro / plain answers */
export const ansPct = (dec: number, dp = 2) => ({ unit: "%", answer: round(dec * 100, 10), display: pc(dec, dp), alt: [100] });
export const ansEur = (x: number, dp = 2) => ({ unit: "€", answer: x, display: eur(x, dp) });
export const ansEurM = (x: number) => ({ unit: "€ million", answer: x / 1e6, display: millions(x), alt: [1e-6] });
export const ansNum = (x: number, dp = 2, unit = "") => ({ unit, answer: x, display: num(x, dp) });
