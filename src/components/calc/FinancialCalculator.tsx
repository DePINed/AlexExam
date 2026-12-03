"use client";
import { useEffect, useMemo, useState } from "react";
import { Frame } from "../diagrams/Frame";
import { KEYS, KEY_BY_ID, fmt, initial, press, run, screen, type CalcState, type KeyDef, type KeyId } from "./engine";
import { RECIPES } from "./recipes";

type Chip = { text: string; sub?: string; shift?: boolean };

const isNumKey = (k: KeyId) => /^[0-9]$/.test(k) || k === "DOT";

/** Turn a key sequence into readable chips: digits merge into one number, 2ND + key shows the second function. */
function chips(keys: KeyId[]): Chip[] {
  const out: Chip[] = [];
  for (let i = 0; i < keys.length; ) {
    const k = keys[i];
    if (isNumKey(k)) {
      let t = "";
      while (i < keys.length && isNumKey(keys[i])) { t += keys[i] === "DOT" ? "." : keys[i]; i++; }
      out.push({ text: t });
      continue;
    }
    if (k === "2ND" && i + 1 < keys.length) {
      const nk = KEY_BY_ID[keys[i + 1]];
      out.push({ text: "2ND", shift: true });
      out.push({ text: nk.second ?? nk.label, sub: nk.second ? `on ${nk.label}` : undefined, shift: true });
      i += 2;
      continue;
    }
    out.push({ text: KEY_BY_ID[k].label });
    i++;
  }
  return out;
}

function ChipRow({ keys }: { keys: KeyId[] }) {
  return (
    <span className="inline-flex flex-wrap gap-1 align-middle">
      {chips(keys).map((c, i) => (
        <span
          key={i}
          className={`inline-flex items-baseline gap-1 rounded-md border px-1.5 py-0.5 font-mono text-xs font-semibold ${
            c.shift ? "border-amber-300 bg-amber-50 text-amber-900" : "border-zinc-300 bg-white text-zinc-800"
          }`}
        >
          {c.text}
          {c.sub && <span className="text-[10px] font-normal text-amber-700">{c.sub}</span>}
        </span>
      ))}
    </span>
  );
}

const KIND_STYLE: Record<KeyDef["kind"], string> = {
  shift: "bg-amber-400 text-zinc-900 hover:bg-amber-300",
  tvm: "bg-zinc-300 text-zinc-900 hover:bg-zinc-200",
  num: "bg-zinc-600 text-white hover:bg-zinc-500",
  op: "bg-zinc-700 text-white hover:bg-zinc-600",
  fn: "bg-zinc-800 text-white hover:bg-zinc-700",
  ctl: "bg-zinc-800 text-white hover:bg-zinc-700",
};

function Calculator({ calc, onKey, target, last }: { calc: CalcState; onKey: (k: KeyId) => void; target: KeyId | null; last: KeyId | null }) {
  const d = screen(calc);
  const regs = calc.tvm;
  const mems = calc.mem.map((v, i) => [i, v] as const).filter(([, v]) => v !== 0);
  return (
    <div className="mx-auto w-full max-w-[330px]">
      <div className="rounded-2xl bg-zinc-900 p-3 shadow-lg">
        <div className="mb-2 flex items-center justify-between px-1 text-[10px] font-semibold tracking-widest text-zinc-400">
          <span>BA II PLUS</span>
          <span>simulator</span>
        </div>
        <div className="rounded-md bg-[#c5cfbb] px-3 py-2 font-mono text-[#18210f] shadow-inner" aria-live="polite">
          <div className="flex h-3 items-center gap-2 text-[9px] font-bold uppercase tracking-wide">
            {d.flags.map((f) => <span key={f}>{f}</span>)}
          </div>
          <div className="flex items-baseline justify-between gap-2">
            <span className="shrink-0 text-sm">{d.label}</span>
            <span className="truncate text-[1.65rem] leading-tight tabular-nums">{d.text || " "}</span>
          </div>
        </div>
        <div className="mt-1 min-h-[2.25rem] px-1 text-[11px] leading-snug text-zinc-300">{calc.note ?? ""}</div>
        <div className="grid grid-cols-5 gap-1.5">
          {KEYS.map((key) => {
            const isTarget = target === key.id;
            const isLast = last === key.id;
            return (
              <button
                key={key.id}
                type="button"
                onClick={() => onKey(key.id)}
                aria-label={key.second ? `${key.label} (second function ${key.second})` : key.label}
                className={`relative flex min-h-11 flex-col items-center justify-center rounded-md px-0.5 pb-1 pt-2.5 text-sm font-semibold transition ${KIND_STYLE[key.kind]} ${
                  key.tall ? "row-span-2" : ""
                } ${isTarget ? "z-10 ring-4 ring-amber-400 ring-offset-2 ring-offset-zinc-900 motion-safe:animate-pulse" : ""} ${
                  isLast && !isTarget ? "outline outline-2 outline-sky-400" : ""
                }`}
              >
                {key.second && <span className={`absolute left-0 right-0 top-0.5 truncate px-0.5 text-[8px] font-semibold leading-none ${key.kind === "tvm" ? "text-amber-800" : "text-amber-300"}`}>{key.second}</span>}
                <span>{key.label}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="mt-2 rounded-md bg-zinc-50 px-3 py-2 font-mono text-[11px] text-zinc-600">
        <div>
          TVM memory: N {fmt(regs.N, 2)} · I/Y {fmt(regs.IY, 2)} · PV {fmt(regs.PV, 2)} · PMT {fmt(regs.PMT, 2)} · FV {fmt(regs.FV, 2)}
        </div>
        <div>
          P/Y {fmt(calc.py, 0)} · {calc.bgn ? "BGN" : "END"} · DEC {calc.dec}
          {mems.length > 0 && <> · {mems.map(([i, v]) => `M${i} ${fmt(v, 4)}`).join(" · ")}</>}
        </div>
      </div>
    </div>
  );
}

const GROUPS = Array.from(new Set(RECIPES.map((r) => r.group)));

export default function FinancialCalculator({ initialRecipe }: { initialRecipe?: string }) {
  const [recipeId, setRecipeId] = useState(() => RECIPES.find((r) => r.id === initialRecipe)?.id ?? "free");
  const [mode, setMode] = useState<"watch" | "try">("watch");
  const [pos, setPos] = useState(0);
  const [free, setFree] = useState<CalcState>(initial);
  const [lastFree, setLastFree] = useState<KeyId | null>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [hint, setHint] = useState(false);

  const recipe = RECIPES.find((r) => r.id === recipeId) ?? null;
  const seq = useMemo(() => (recipe ? recipe.steps.flatMap((st, si) => st.keys.map((k) => ({ k, si }))) : []), [recipe]);
  const calc = useMemo(() => (recipe ? run(seq.slice(0, pos).map((x) => x.k)) : free), [recipe, seq, pos, free]);
  const done = recipe !== null && pos >= seq.length;
  const next = recipe && !done ? seq[pos] : null;
  const stepNow = next ? next.si : recipe ? recipe.steps.length : -1;
  const last = recipe ? (pos > 0 ? seq[pos - 1].k : null) : lastFree;
  const autoplay = playing && !done;
  const showTarget = next && (mode === "watch" || hint) ? next.k : null;

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => setPos((p) => Math.min(p + 1, seq.length)), 750);
    return () => clearInterval(t);
  }, [autoplay, seq.length]);

  const pick = (id: string) => { setRecipeId(id); setPos(0); setPlaying(false); setMsg(null); setHint(false); };
  const keyName = (i: number) => {
    const k = seq[i].k;
    const after2nd = i > 0 && seq[i - 1].k === "2ND";
    const def = KEY_BY_ID[k];
    return after2nd && def.second ? `${def.label} (for ${def.second})` : def.label;
  };

  const onKey = (k: KeyId) => {
    if (!recipe) { setFree((s) => press(s, k)); setLastFree(k); return; }
    if (done) { setMsg("Finished. Press Restart, or pick another example."); return; }
    if (next && k === next.k) { setPos(pos + 1); setMsg(null); setHint(false); return; }
    setPlaying(false);
    setMsg(mode === "watch" ? `Not that key: the next one is ${keyName(pos)} (it is pulsing).` : "Not that key. Read the instruction again, or press Hint.");
  };

  const nextStepPos = () => { const i = seq.findIndex((x) => x.si > stepNow); return i === -1 ? seq.length : i; };

  return (
    <Frame
      title="Financial calculator: watch the button sequence, then press it yourself"
      note="Simulated TI BA II Plus, the calculator the course book's appendices use. Key positions follow the real one; the functions this exam needs are simulated (TVM, DATA/STAT, memory, brackets, powers, roots)."
    >
      <div className="grid gap-5 md:grid-cols-[330px_1fr]">
        <Calculator calc={calc} onKey={onKey} target={showTarget} last={last} />

        <div className="min-w-0 text-sm text-zinc-700">
          <label className="block text-xs font-semibold uppercase tracking-wide text-zinc-500" htmlFor={`recipe-${initialRecipe ?? "all"}`}>
            Example
          </label>
          <select
            id={`recipe-${initialRecipe ?? "all"}`}
            value={recipeId}
            onChange={(e) => pick(e.target.value)}
            className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-2 py-2 text-sm"
          >
            <option value="free">Free play: press anything</option>
            {GROUPS.map((g) => (
              <optgroup key={g} label={g}>
                {RECIPES.filter((r) => r.group === g).map((r) => <option key={r.id} value={r.id}>{r.title}</option>)}
              </optgroup>
            ))}
          </select>

          {!recipe && (
            <div className="mt-4 space-y-2">
              <p>Everything you press works like the real calculator. Things to try:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>A bond price: <ChipRow keys={["2ND", "FV", "5", "N", "8", "IY", "6", "0", "PMT", "1", "0", "0", "0", "FV", "CPT", "PV"]} /></li>
                <li>Brackets: <ChipRow keys={["3", "ADD", "1", "DOT", "4", "MUL", "LP", "9", "SUB", "3", "RP", "EQ"]} /> gives 11.40.</li>
                <li>A wrong sign on purpose: give PV a positive price and CPT I/Y to see “Error 5”, then CE|C.</li>
              </ul>
              <p className="text-zinc-500">The grey box under the calculator shows what is stored in the TVM keys and memories: the real calculator keeps these even when switched off.</p>
            </div>
          )}

          {recipe && (
            <div className="mt-4">
              <div className="text-xs font-semibold uppercase tracking-wide text-zinc-500">{recipe.group}</div>
              <h4 className="text-base font-semibold text-zinc-900">{recipe.title}</h4>
              {recipe.formula && <div className="mt-1 rounded bg-zinc-50 px-2 py-1 font-mono text-xs text-zinc-700">{recipe.formula}</div>}
              <p className="mt-2">{recipe.story}</p>

              <div className="mt-3 inline-flex rounded-md border border-zinc-300 p-0.5 text-xs font-medium">
                {(["watch", "try"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => { setMode(m); setPlaying(false); setMsg(null); if (m === "try") setPos(0); }}
                    className={`min-h-9 rounded px-3 ${mode === m ? "bg-zinc-900 text-white" : "text-zinc-700 hover:bg-zinc-100"}`}
                  >
                    {m === "watch" ? "Show me the keys" : "My turn (keys hidden)"}
                  </button>
                ))}
              </div>

              <ol className="mt-3 space-y-1.5">
                {recipe.steps.map((st, i) => {
                  const state = i < stepNow ? "done" : i === stepNow ? "now" : "todo";
                  const showKeys = mode === "watch" || state === "done";
                  return (
                    <li
                      key={i}
                      className={`flex gap-2 rounded-md border px-2 py-1.5 ${
                        state === "now" ? "border-amber-300 bg-amber-50" : state === "done" ? "border-emerald-200 bg-emerald-50/50" : "border-zinc-200"
                      }`}
                    >
                      <span className={`mt-0.5 w-5 shrink-0 text-xs font-semibold ${state === "done" ? "text-emerald-600" : "text-zinc-400"}`}>
                        {state === "done" ? "✓" : i + 1}
                      </span>
                      <span className="min-w-0">
                        {showKeys && <span className="mr-1"><ChipRow keys={st.keys} /></span>}
                        <span className={state === "todo" && mode === "try" ? "text-zinc-400" : ""}>{st.say}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-3 flex flex-wrap gap-2">
                {mode === "watch" ? (
                  <>
                    <button type="button" className="min-h-10 rounded-md bg-zinc-900 px-3 text-xs font-semibold text-white" onClick={() => { if (done) setPos(0); setPlaying(!autoplay); }}>
                      {autoplay ? "Pause" : done ? "Play again" : "Play"}
                    </button>
                    <button type="button" className="min-h-10 rounded-md border border-zinc-300 px-3 text-xs font-medium hover:border-zinc-500 disabled:opacity-40" disabled={done} onClick={() => { setPlaying(false); setPos(Math.min(seq.length, pos + 1)); }}>
                      Next key
                    </button>
                    <button type="button" className="min-h-10 rounded-md border border-zinc-300 px-3 text-xs font-medium hover:border-zinc-500 disabled:opacity-40" disabled={done} onClick={() => { setPlaying(false); setPos(nextStepPos()); }}>
                      Next step
                    </button>
                    <button type="button" className="min-h-10 rounded-md border border-zinc-300 px-3 text-xs font-medium hover:border-zinc-500 disabled:opacity-40" disabled={pos === 0} onClick={() => { setPlaying(false); setPos(Math.max(0, pos - 1)); }}>
                      Back
                    </button>
                  </>
                ) : (
                  <button type="button" className="min-h-10 rounded-md border border-amber-300 bg-amber-50 px-3 text-xs font-medium text-amber-900 disabled:opacity-40" disabled={done} onClick={() => setHint(true)}>
                    Hint: light up the next key
                  </button>
                )}
                <button type="button" className="min-h-10 rounded-md border border-zinc-300 px-3 text-xs font-medium hover:border-zinc-500" onClick={() => { setPos(0); setPlaying(false); setMsg(null); setHint(false); }}>
                  Restart
                </button>
              </div>
              <p className="mt-2 text-xs text-zinc-500">
                {mode === "watch"
                  ? "Press Play to watch, or press the pulsing key on the calculator yourself."
                  : "Work out the keys from the instruction and press them on the calculator. Wrong keys are not counted."}
              </p>

              {msg && <div className="mt-2 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">{msg}</div>}
              {done && (
                <div className="mt-3 rounded-md border border-emerald-300 bg-emerald-50 px-3 py-2 text-emerald-900">
                  <span className="font-semibold">Done. </span>{recipe.answer}
                </div>
              )}
              {recipe.trap && (
                <div className="mt-2 rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                  <span className="font-semibold">Trap: </span>{recipe.trap}
                </div>
              )}
              <details className="mt-2 rounded-md border border-zinc-200 px-3 py-2 text-xs">
                <summary className="cursor-pointer font-semibold text-zinc-700">On a scientific calculator instead</summary>
                <p className="mt-1 font-mono text-zinc-700">{recipe.scientific}</p>
              </details>
            </div>
          )}
        </div>
      </div>
    </Frame>
  );
}
