/**
 * A teaching model of the TI BA II Plus: the calculator the course book's appendices use.
 * Pure functions only (no React): `press(state, key)` returns the next state, `screen(state)` what the LCD shows.
 * Simulated: arithmetic in AOS order with brackets, x², √x, 1/x, LN, eˣ, yˣ, x√y, %, +|-, STO/RCL 0–9,
 * the TVM worksheet (N, I/Y, PV, PMT, FV, CPT, P/Y, BGN/END, CLR TVM, xP/Y), the DATA and STAT worksheets
 * (one-variable and linear regression), FORMAT (decimal places), CE|C, ON|OFF and RESET.
 */

export type KeyId =
  | "CPT" | "ENTER" | "UP" | "DOWN" | "ONOFF"
  | "2ND" | "CF" | "NPV" | "IRR" | "BKSP"
  | "N" | "IY" | "PV" | "PMT" | "FV"
  | "PCT" | "SQRT" | "SQ" | "RECIP" | "DIV"
  | "INV" | "LP" | "RP" | "POW" | "MUL"
  | "LN" | "7" | "8" | "9" | "SUB"
  | "STO" | "4" | "5" | "6" | "ADD"
  | "RCL" | "1" | "2" | "3" | "EQ"
  | "CE" | "0" | "DOT" | "NEG";

export type KeyDef = { id: KeyId; label: string; second?: string; kind: "num" | "op" | "tvm" | "fn" | "ctl" | "shift"; tall?: boolean };

/** Keypad in the BA II Plus layout, row by row (five columns; "=" is two rows tall). */
export const KEYS: KeyDef[] = [
  { id: "CPT", label: "CPT", second: "QUIT", kind: "ctl" },
  { id: "ENTER", label: "ENTER", second: "SET", kind: "ctl" },
  { id: "UP", label: "↑", second: "DEL", kind: "ctl" },
  { id: "DOWN", label: "↓", second: "INS", kind: "ctl" },
  { id: "ONOFF", label: "ON|OFF", kind: "ctl" },

  { id: "2ND", label: "2ND", kind: "shift" },
  { id: "CF", label: "CF", kind: "ctl" },
  { id: "NPV", label: "NPV", kind: "ctl" },
  { id: "IRR", label: "IRR", kind: "ctl" },
  { id: "BKSP", label: "→", kind: "ctl" },

  { id: "N", label: "N", second: "xP/Y", kind: "tvm" },
  { id: "IY", label: "I/Y", second: "P/Y", kind: "tvm" },
  { id: "PV", label: "PV", second: "AMORT", kind: "tvm" },
  { id: "PMT", label: "PMT", second: "BGN", kind: "tvm" },
  { id: "FV", label: "FV", second: "CLR TVM", kind: "tvm" },

  { id: "PCT", label: "%", kind: "fn" },
  { id: "SQRT", label: "√x", kind: "fn" },
  { id: "SQ", label: "x²", kind: "fn" },
  { id: "RECIP", label: "1/x", kind: "fn" },
  { id: "DIV", label: "÷", kind: "op" },

  { id: "INV", label: "INV", second: "HYP", kind: "fn" },
  { id: "LP", label: "(", second: "SIN", kind: "op" },
  { id: "RP", label: ")", second: "COS", kind: "op" },
  { id: "POW", label: "yˣ", second: "TAN", kind: "op" },
  { id: "MUL", label: "×", kind: "op" },

  { id: "LN", label: "LN", second: "eˣ", kind: "fn" },
  { id: "7", label: "7", second: "DATA", kind: "num" },
  { id: "8", label: "8", second: "STAT", kind: "num" },
  { id: "9", label: "9", second: "BOND", kind: "num" },
  { id: "SUB", label: "−", kind: "op" },

  { id: "STO", label: "STO", kind: "fn" },
  { id: "4", label: "4", second: "DEPR", kind: "num" },
  { id: "5", label: "5", second: "Δ%", kind: "num" },
  { id: "6", label: "6", second: "BRKEVN", kind: "num" },
  { id: "ADD", label: "+", kind: "op" },

  { id: "RCL", label: "RCL", kind: "fn" },
  { id: "1", label: "1", second: "DATE", kind: "num" },
  { id: "2", label: "2", second: "ICONV", kind: "num" },
  { id: "3", label: "3", second: "PROFIT", kind: "num" },
  { id: "EQ", label: "=", second: "ANS", kind: "op", tall: true },

  { id: "CE", label: "CE|C", second: "CLR WORK", kind: "ctl" },
  { id: "0", label: "0", second: "MEM", kind: "num" },
  { id: "DOT", label: ".", second: "FORMAT", kind: "num" },
  { id: "NEG", label: "+|-", second: "RESET", kind: "num" },
];

export const KEY_BY_ID: Record<KeyId, KeyDef> = Object.fromEntries(KEYS.map((k) => [k.id, k])) as Record<KeyId, KeyDef>;

type TvmKey = "N" | "IY" | "PV" | "PMT" | "FV";
const TVM_KEYS: TvmKey[] = ["N", "IY", "PV", "PMT", "FV"];
const TVM_NAME: Record<TvmKey, string> = { N: "N", IY: "I/Y", PV: "PV", PMT: "PMT", FV: "FV" };
const DIGITS = new Set<KeyId>(["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"]);

type Op = "+" | "-" | "*" | "/" | "^" | "root";
const OP_OF: Partial<Record<KeyId, Op>> = { ADD: "+", SUB: "-", MUL: "*", DIV: "/", POW: "^" };
const PREC: Record<Op, number> = { "+": 1, "-": 1, "*": 2, "/": 2, "^": 3, root: 3 };

type Mode = "std" | "data" | "stat" | "py" | "bgn" | "format";
const ROWS = 50;

export type CalcState = {
  entry: string | null; // digits being typed
  value: number; // current operand / last result
  hasValue: boolean; // an operand is present since the last operator or "("
  vals: number[]; // AOS operand stack
  ops: (Op | "(")[]; // AOS operator stack
  label: string;
  second: boolean;
  inv: boolean;
  pending: "CPT" | "STO" | "RCL" | null;
  tvm: Record<TvmKey, number>;
  py: number;
  bgn: boolean;
  dec: number;
  mem: number[];
  mode: Mode;
  data: { x: (number | null)[]; y: (number | null)[] };
  cell: number; // DATA worksheet: row * 2 + (0 = X, 1 = Y)
  item: number; // STAT / P/Y worksheet item
  oneVar: boolean;
  error: string | null;
  note: string | null;
};

export function initial(): CalcState {
  return {
    entry: null, value: 0, hasValue: false, vals: [], ops: [], label: "",
    second: false, inv: false, pending: null,
    tvm: { N: 0, IY: 0, PV: 0, PMT: 0, FV: 0 }, py: 1, bgn: false, dec: 2,
    mem: Array(10).fill(0), mode: "std",
    data: { x: Array(ROWS).fill(null), y: Array(ROWS).fill(null) }, cell: 0, item: 0, oneVar: false,
    error: null, note: null,
  };
}

/* ---------- maths ---------- */

function applyOp(a: number, op: Op, b: number): number {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return a / b;
    case "^": return Math.pow(a, b);
    case "root": return Math.pow(a, 1 / b);
  }
}

/** Pop and apply operators while the top has precedence >= minPrec (stops at "("). */
function reduce(vals: number[], ops: (Op | "(")[], minPrec: number) {
  while (ops.length) {
    const top = ops[ops.length - 1];
    if (top === "(" || PREC[top] < minPrec) break;
    ops.pop();
    const b = vals.pop() ?? 0;
    const a = vals.pop() ?? 0;
    vals.push(applyOp(a, top, b));
  }
}

const near0 = (x: number) => Math.abs(x) < 1e-12;

/** Solve the TVM equation PV + PMT·(1+i·b)·(1 − (1+i)^−N)/i + FV·(1+i)^−N = 0 for one unknown. */
export function solveTvm(t: Record<TvmKey, number>, py: number, bgn: boolean, target: TvmKey): number | null {
  const n = t.N, b = bgn ? 1 : 0;
  const f = (i: number, N = n, pv = t.PV, pmt = t.PMT, fv = t.FV) =>
    near0(i) ? pv + pmt * N + fv : pv + (pmt * (1 + i * b) * (1 - Math.pow(1 + i, -N))) / i + fv * Math.pow(1 + i, -N);
  const i = t.IY / 100 / py;
  switch (target) {
    case "PV":
      return near0(i) ? -(t.PMT * n + t.FV) : -((t.PMT * (1 + i * b) * (1 - Math.pow(1 + i, -n))) / i + t.FV * Math.pow(1 + i, -n));
    case "FV":
      return near0(i) ? -(t.PV + t.PMT * n) : -(t.PV + (t.PMT * (1 + i * b) * (1 - Math.pow(1 + i, -n))) / i) * Math.pow(1 + i, n);
    case "PMT": {
      if (near0(i)) return n === 0 ? null : -(t.PV + t.FV) / n;
      const ann = ((1 + i * b) * (1 - Math.pow(1 + i, -n))) / i;
      return near0(ann) ? null : -(t.PV + t.FV * Math.pow(1 + i, -n)) / ann;
    }
    case "N": {
      if (near0(i)) return near0(t.PMT) ? null : -(t.PV + t.FV) / t.PMT;
      const k = (t.PMT * (1 + i * b)) / i;
      const ratio = -(t.PV + k) / (t.FV - k);
      if (!(ratio > 0) || !isFinite(ratio)) return null;
      return -Math.log(ratio) / Math.log(1 + i);
    }
    case "IY": {
      if (!(n > 0)) return null;
      // scan for a sign change (positive rates first), then bisect
      const tryBracket = (lo: number, hi: number): number | null => {
        const STEPS = 4000;
        let a = lo, fa = f(a);
        for (let k = 1; k <= STEPS; k++) {
          const c = lo + ((hi - lo) * k) / STEPS, fc = f(c);
          if (isFinite(fa) && isFinite(fc)) {
            if (fa === 0) return a;
            if (fa * fc < 0) {
              let x0 = a, x1 = c, f0 = fa;
              for (let it = 0; it < 200; it++) {
                const m = (x0 + x1) / 2, fm = f(m);
                if (f0 * fm <= 0) x1 = m; else { x0 = m; f0 = fm; }
              }
              return (x0 + x1) / 2;
            }
          }
          a = c; fa = fc;
        }
        return null;
      };
      const r = tryBracket(1e-9, 2) ?? tryBracket(-0.5, 1e-9);
      return r === null ? null : r * py * 100;
    }
  }
}

export type Stats = { n: number; xbar: number; Sx: number; sx: number; ybar: number; Sy: number; sy: number; a: number; b: number; r: number; sumX: number; sumX2: number };

export function stats(data: CalcState["data"]): Stats {
  const pts: [number, number][] = [];
  for (let k = 0; k < ROWS; k++) { const x = data.x[k]; if (x !== null) pts.push([x, data.y[k] ?? 1]); }
  const n = pts.length;
  if (n === 0) return { n: 0, xbar: 0, Sx: 0, sx: 0, ybar: 0, Sy: 0, sy: 0, a: 0, b: 0, r: 0, sumX: 0, sumX2: 0 };
  const sumX = pts.reduce((s, p) => s + p[0], 0), sumY = pts.reduce((s, p) => s + p[1], 0);
  const xbar = sumX / n, ybar = sumY / n;
  const Sxx = pts.reduce((s, p) => s + (p[0] - xbar) ** 2, 0);
  const Syy = pts.reduce((s, p) => s + (p[1] - ybar) ** 2, 0);
  const Sxy = pts.reduce((s, p) => s + (p[0] - xbar) * (p[1] - ybar), 0);
  const b = near0(Sxx) ? 0 : Sxy / Sxx;
  return {
    n, xbar, ybar, sumX, sumX2: pts.reduce((s, p) => s + p[0] ** 2, 0),
    Sx: n > 1 ? Math.sqrt(Sxx / (n - 1)) : 0, sx: Math.sqrt(Sxx / n),
    Sy: n > 1 ? Math.sqrt(Syy / (n - 1)) : 0, sy: Math.sqrt(Syy / n),
    b, a: ybar - b * xbar, r: near0(Sxx) || near0(Syy) ? 0 : Sxy / Math.sqrt(Sxx * Syy),
  };
}

const STAT_LIN: { label: string; get: (s: Stats) => number }[] = [
  { label: "n=", get: (s) => s.n }, { label: "x̄=", get: (s) => s.xbar }, { label: "Sx=", get: (s) => s.Sx }, { label: "σx=", get: (s) => s.sx },
  { label: "ȳ=", get: (s) => s.ybar }, { label: "Sy=", get: (s) => s.Sy }, { label: "σy=", get: (s) => s.sy },
  { label: "a=", get: (s) => s.a }, { label: "b=", get: (s) => s.b }, { label: "r=", get: (s) => s.r },
];
const STAT_1V: { label: string; get: (s: Stats) => number }[] = [
  ...STAT_LIN.slice(0, 4), { label: "Σx=", get: (s) => s.sumX }, { label: "Σx²=", get: (s) => s.sumX2 },
];
const statItems = (s: CalcState) => (s.oneVar ? STAT_1V : STAT_LIN);

/* ---------- display ---------- */

function sep(int: string) { return int.replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

export function fmt(v: number, dec: number): string {
  if (!isFinite(v)) return "Error";
  const a = Math.abs(v);
  if (a >= 1e10) return v.toExponential(Math.min(dec, 4));
  const fixed = a.toFixed(dec);
  const isZero = Number(fixed) === 0;
  const [int, frac] = fixed.split(".");
  return (v < 0 && !isZero ? "-" : "") + sep(int) + (frac !== undefined ? "." + frac : "");
}

function fmtEntry(e: string): string {
  if (e === "" || e === "-") return e === "-" ? "-0" : "0";
  const neg = e.startsWith("-");
  const body = neg ? e.slice(1) : e;
  const [int, frac] = body.split(".");
  return (neg ? "-" : "") + sep(int || "0") + (frac !== undefined ? "." + frac : "");
}

/** The number currently on the display, in any mode. */
function shown(s: CalcState): number {
  if (s.entry !== null) return parseFloat(s.entry) || 0;
  switch (s.mode) {
    case "data": { const row = Math.floor(s.cell / 2); const v = s.cell % 2 ? s.data.y[row] : s.data.x[row]; return v ?? (s.cell % 2 ? 1 : 0); }
    case "stat": return s.item === 0 ? 0 : statItems(s)[s.item - 1].get(stats(s.data));
    case "py": return s.py;
    case "format": return s.dec;
    default: return s.value;
  }
}

export type Screen = { label: string; text: string; flags: string[] };

export function screen(s: CalcState): Screen {
  const flags = [s.second && "2ND", s.inv && "INV", s.pending === "CPT" && "COMPUTE", s.pending === "STO" && "STO", s.pending === "RCL" && "RCL", s.bgn && "BGN"].filter(Boolean) as string[];
  if (s.error) return { label: "", text: s.error, flags };
  const text = (v: number) => (s.entry !== null ? fmtEntry(s.entry) : fmt(v, s.dec));
  switch (s.mode) {
    case "data": {
      const row = Math.floor(s.cell / 2);
      return { label: `${s.cell % 2 ? "Y" : "X"}${String(row + 1).padStart(2, "0")}=`, text: text(shown(s)), flags };
    }
    case "stat":
      if (s.item === 0) return { label: s.oneVar ? "1-V" : "LIN", text: "", flags };
      return { label: statItems(s)[s.item - 1].label, text: text(shown(s)), flags };
    case "py": return { label: s.item === 0 ? "P/Y=" : "C/Y=", text: text(s.py), flags };
    case "bgn": return { label: s.bgn ? "BGN" : "END", text: "", flags };
    case "format": return { label: "DEC=", text: s.entry !== null ? fmtEntry(s.entry) : String(s.dec), flags };
    default: return { label: s.label, text: text(s.value), flags };
  }
}

/* ---------- key handling ---------- */

function clone(s: CalcState): CalcState {
  return { ...s, vals: [...s.vals], ops: [...s.ops], tvm: { ...s.tvm }, mem: [...s.mem], data: { x: [...s.data.x], y: [...s.data.y] }, note: null };
}

function commit(s: CalcState) {
  if (s.entry !== null) {
    s.value = parseFloat(s.entry) || 0;
    s.entry = null;
    s.hasValue = true;
  }
}

function fail(s: CalcState, code = "Error") {
  s.error = code;
  s.entry = null;
  s.vals = [];
  s.ops = [];
  s.pending = null;
  return s;
}

function toStd(s: CalcState) {
  s.mode = "std";
  s.entry = null;
  s.item = 0;
  s.label = "";
}

function typeKey(s: CalcState, k: KeyId) {
  if (s.entry === null) s.entry = "";
  if (k === "DOT") { if (!s.entry.includes(".")) s.entry = (s.entry === "" || s.entry === "-" ? s.entry + "0" : s.entry) + "."; return; }
  if (s.entry.replace(/[-.]/g, "").length >= 10) return;
  s.entry = s.entry === "0" ? k : s.entry === "-0" ? "-" + k : s.entry + k;
}

const UNARY: Partial<Record<KeyId, (v: number, s: CalcState) => number>> = {
  SQ: (v) => v * v,
  SQRT: (v) => (v < 0 ? NaN : Math.sqrt(v)),
  RECIP: (v) => (v === 0 ? NaN : 1 / v),
  LN: (v, s) => (s.inv ? Math.exp(v) : v <= 0 ? NaN : Math.log(v)),
  PCT: (v) => v / 100,
};

const SECOND_NOTES: Partial<Record<KeyId, string>> = {
  PV: "AMORT (amortisation schedules) is not needed for these chapters.",
  "9": "BOND worksheet: this course prices bonds with the TVM keys, as the book does.",
  "4": "DEPR is for depreciation, not on this exam.",
  "5": "Δ% (percent change) exists, but the bracket method on this page is clearer.",
  "6": "BRKEVN is for break-even analysis, not on this exam.",
  "1": "DATE is not needed for this exam.",
  "2": "ICONV converts interest rates; not needed for this exam.",
  "3": "PROFIT is not needed for this exam.",
  "0": "MEM shows the ten memories; this simulator shows them under the calculator.",
  EQ: "ANS recalls the last answer; press RCL or use the result directly.",
  INV: "Hyperbolic functions are not needed.",
  LP: "Trigonometry is not needed.",
  RP: "Trigonometry is not needed.",
  POW: "Trigonometry is not needed.",
  UP: "DEL deletes a data row; not simulated.",
  DOWN: "INS inserts a data row; not simulated.",
};

export function press(prev: CalcState, k: KeyId): CalcState {
  const s = clone(prev);

  if (s.error) {
    if (k === "CE" || k === "ONOFF") { s.error = null; s.value = 0; s.hasValue = false; s.second = false; s.inv = false; return s; }
    s.note = "Press CE|C to clear the error first.";
    return s;
  }

  /* --- the 2ND shift --- */
  if (k === "2ND") { s.second = !s.second; return s; }
  if (s.second) {
    s.second = false;
    s.pending = null;
    switch (k) {
      case "CPT": toStd(s); s.vals = []; s.ops = []; s.hasValue = false; s.value = 0; return s; // QUIT
      case "FV": s.tvm = { N: 0, IY: 0, PV: 0, PMT: 0, FV: 0 }; s.label = "CLR TVM"; s.value = 0; s.entry = null; s.hasValue = false; s.mode = "std"; return s;
      case "IY": s.mode = "py"; s.item = 0; s.entry = null; return s;
      case "PMT": s.mode = "bgn"; s.entry = null; return s;
      case "N": commit(s); s.value = shown(s) * s.py; s.mode = "std"; s.label = ""; s.hasValue = true; return s; // xP/Y
      case "7": s.mode = "data"; s.cell = 0; s.entry = null; return s;
      case "8": s.mode = "stat"; s.item = 0; s.entry = null; return s;
      case "DOT": s.mode = "format"; s.entry = null; return s;
      case "CE": // CLR WORK
        if (s.mode === "data" || s.mode === "stat") { s.data = { x: Array(ROWS).fill(null), y: Array(ROWS).fill(null) }; s.cell = 0; s.item = 0; s.entry = null; }
        else if (s.mode === "py") { s.py = 1; s.entry = null; }
        else if (s.mode === "bgn") s.bgn = false;
        else if (s.mode === "format") s.dec = 2;
        return s;
      case "ENTER": // SET
        if (s.mode === "bgn") s.bgn = !s.bgn;
        else if (s.mode === "stat" && s.item === 0) s.oneVar = !s.oneVar;
        return s;
      case "NEG": return { ...initial(), note: "RESET: every memory and setting is back to factory defaults." };
      case "LN": commit(s); { const v = Math.exp(shown(s)); toStd(s); s.value = v; s.hasValue = true; } return s;
      default: s.note = SECOND_NOTES[k] ?? "This second function is not needed for the exam."; return s;
    }
  }

  if (k === "INV") { s.inv = !s.inv; return s; }
  if (k === "ONOFF") { const fresh = initial(); return { ...fresh, tvm: s.tvm, mem: s.mem, data: s.data, py: s.py, bgn: s.bgn, dec: s.dec, note: "Switched off and on: the display is cleared, but TVM values, memories, data and settings are kept." }; }
  if (k === "CF" || k === "NPV" || k === "IRR") { s.note = "The cash-flow worksheet (NPV, IRR) belongs to the capital-budgeting sessions, not to these four chapters."; s.inv = false; return s; }

  /* --- STO / RCL / CPT waiting for their second key --- */
  if (s.pending === "STO" || s.pending === "RCL") {
    const p = s.pending;
    s.pending = null;
    if (DIGITS.has(k)) {
      const d = Number(k);
      if (p === "STO") { const v = shown(s); commit(s); s.mem[d] = v; s.note = `Stored ${fmt(v, s.dec)} in memory ${d}.`; }
      else { toStd(s); s.value = s.mem[d]; s.hasValue = true; s.label = ""; }
      return s;
    }
    if (p === "RCL" && (TVM_KEYS as KeyId[]).includes(k)) { toStd(s); s.value = s.tvm[k as TvmKey]; s.hasValue = true; s.label = `${TVM_NAME[k as TvmKey]}=`; return s; }
  }
  if (s.pending === "CPT") {
    s.pending = null;
    if ((TVM_KEYS as KeyId[]).includes(k)) {
      const key = k as TvmKey;
      toStd(s);
      const v = solveTvm(s.tvm, s.py, s.bgn, key);
      if (v === null || !isFinite(v)) return fail(s, "Error 5");
      s.tvm[key] = v; s.value = v; s.hasValue = true; s.label = `${TVM_NAME[key]}=`; s.vals = []; s.ops = [];
      return s;
    }
  }
  if (k === "STO" || k === "RCL") { s.pending = k; s.inv = false; return s; }
  if (k === "CPT") { s.pending = "CPT"; s.inv = false; return s; }

  /* --- TVM keys store the displayed value --- */
  if ((TVM_KEYS as KeyId[]).includes(k)) {
    const key = k as TvmKey;
    const v = shown(s);
    toStd(s);
    s.tvm[key] = v; s.value = v; s.hasValue = true; s.label = `${TVM_NAME[key]}=`; s.vals = []; s.ops = []; s.inv = false;
    return s;
  }

  /* --- typing --- */
  if (DIGITS.has(k) || k === "DOT") {
    if (s.mode === "stat" || s.mode === "bgn") { s.note = "Numbers are not typed here: use ↑ ↓ to read the results."; return s; }
    if (s.mode === "std" && s.entry === null) s.label = "";
    typeKey(s, k);
    return s;
  }
  if (k === "NEG") {
    if (s.entry !== null) { s.entry = s.entry.startsWith("-") ? s.entry.slice(1) : "-" + s.entry; return s; }
    if (s.mode === "std") { s.value = -s.value; s.hasValue = true; s.label = ""; }
    return s;
  }
  if (k === "BKSP") {
    if (s.entry !== null) { s.entry = s.entry.slice(0, -1); if (s.entry === "-") s.entry = ""; }
    return s;
  }
  if (k === "CE") {
    if (s.entry !== null) { s.entry = null; if (s.mode === "std") { s.value = 0; s.hasValue = false; } return s; }
    if (s.mode !== "std") { s.note = "To leave a worksheet press 2ND then CPT (QUIT)."; return s; }
    s.vals = []; s.ops = []; s.value = 0; s.hasValue = false; s.label = ""; s.inv = false; s.pending = null;
    return s;
  }

  /* --- worksheets --- */
  if (s.mode !== "std") {
    if (k === "ENTER") {
      if (s.entry === null) return s;
      const v = parseFloat(s.entry) || 0;
      s.entry = null;
      if (s.mode === "data") { const row = Math.floor(s.cell / 2); if (s.cell % 2) s.data.y[row] = v; else s.data.x[row] = v; }
      else if (s.mode === "py") s.py = v > 0 ? v : s.py;
      else if (s.mode === "format") s.dec = Math.max(0, Math.min(9, Math.round(v)));
      return s;
    }
    if (k === "DOWN" || k === "UP") {
      const d = k === "DOWN" ? 1 : -1;
      if (s.entry !== null) s.note = "The number you typed was not saved: press ENTER before moving.";
      s.entry = null;
      if (s.mode === "data") s.cell = Math.max(0, Math.min(ROWS * 2 - 1, s.cell + d));
      else if (s.mode === "stat") { const len = statItems(s).length + 1; s.item = (s.item + d + len) % len; }
      else if (s.mode === "py") s.item = (s.item + d + 2) % 2;
      return s;
    }
    if (UNARY[k] && s.mode === "stat") { const v = shown(s); toStd(s); s.value = v; s.hasValue = true; }
    else if (UNARY[k] || OP_OF[k] || k === "EQ" || k === "LP" || k === "RP") {
      if (s.mode === "data" && OP_OF[k]) { s.note = "In the DATA worksheet, type each number and press ENTER."; return s; }
      const v = shown(s); toStd(s); s.value = v; s.hasValue = true;
    } else return s;
  }

  /* --- standard-mode arithmetic (AOS) --- */
  if (k === "ENTER" || k === "UP" || k === "DOWN") return s;

  const un = UNARY[k];
  if (un) {
    commit(s);
    const v = un(s.value, s);
    s.inv = false;
    if (!isFinite(v)) return fail(s, "Error 2");
    s.value = v; s.hasValue = true; s.label = "";
    return s;
  }

  const op: Op | undefined = k === "POW" && s.inv ? "root" : OP_OF[k];
  if (op) {
    commit(s);
    s.inv = false;
    s.label = "";
    const top = s.ops[s.ops.length - 1];
    if (!s.hasValue && top !== undefined && top !== "(") { s.ops[s.ops.length - 1] = op; return s; }
    s.vals.push(s.value);
    reduce(s.vals, s.ops, PREC[op]);
    s.value = s.vals[s.vals.length - 1];
    s.ops.push(op);
    s.hasValue = false;
    if (!isFinite(s.value)) return fail(s, "Error 2");
    return s;
  }
  if (k === "LP") { commit(s); s.ops.push("("); s.hasValue = false; s.value = 0; s.label = ""; return s; }
  if (k === "RP") {
    commit(s);
    if (!s.ops.includes("(")) return s;
    if (!s.hasValue && s.ops[s.ops.length - 1] !== "(") s.ops.pop();
    else s.vals.push(s.value);
    reduce(s.vals, s.ops, 0);
    s.ops.pop(); // the "("
    s.value = s.vals.pop() ?? 0;
    s.hasValue = true;
    if (!isFinite(s.value)) return fail(s, "Error 2");
    return s;
  }
  if (k === "EQ") {
    commit(s);
    if (s.hasValue) s.vals.push(s.value);
    else if (s.ops.length && s.ops[s.ops.length - 1] !== "(") s.ops.pop();
    // close any open brackets, then everything
    for (;;) {
      reduce(s.vals, s.ops, 0);
      if (!s.ops.length) break;
      s.ops.pop();
    }
    s.value = s.vals.length ? s.vals[s.vals.length - 1] : s.value;
    s.vals = []; s.ops = []; s.hasValue = true; s.label = ""; s.inv = false;
    if (!isFinite(s.value)) return fail(s, "Error 2");
    return s;
  }
  return s;
}

/** Run a whole key sequence from a fresh calculator. */
export function run(keys: KeyId[], from: CalcState = initial()): CalcState {
  return keys.reduce(press, from);
}

/** Keys for typing a number such as "-920.15". */
export function num(text: string): KeyId[] {
  const out: KeyId[] = [];
  for (const ch of text.replace(/^-/, "")) out.push(ch === "." ? "DOT" : (ch as KeyId));
  if (text.startsWith("-")) out.push("NEG");
  return out;
}
