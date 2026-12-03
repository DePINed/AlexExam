"use client";
import { useId, useMemo, useState } from "react";
import { checkNumber, mulberry32, parseNumber, type Maker } from "./core";

const BTN = "inline-flex min-h-11 items-center justify-center rounded-lg px-4 text-sm font-medium transition disabled:cursor-not-allowed disabled:opacity-50";

/**
 * One unlimited-practice card. The problem is a pure function of (seed, n): the first one is deterministic
 * so the server and the client render the same question; "New numbers" advances n in a click handler.
 */
export function Card({ title, make, seed }: { title: string; make: Maker; seed: number }) {
  const [n, setN] = useState(0);
  const problem = useMemo(() => make(mulberry32(seed + n * 1_000_003)), [make, seed, n]);
  const [input, setInput] = useState("");
  const [choice, setChoice] = useState<number | null>(null);
  // null = not checked yet; "right" | "wrong" | "revealed"
  const [result, setResult] = useState<null | "right" | "wrong" | "revealed">(null);
  const [showSolution, setShowSolution] = useState(false);
  const [tally, setTally] = useState({ right: 0, total: 0 });
  const id = useId();

  const canCheck = result === null && (problem.kind === "choice" ? choice !== null : parseNumber(input) !== null);

  function check() {
    if (!canCheck) return;
    let ok = false;
    if (problem.kind === "choice") ok = choice === problem.answerIndex;
    else {
      const x = parseNumber(input);
      ok = x !== null && checkNumber(problem, x);
    }
    setResult(ok ? "right" : "wrong");
    setTally((t) => ({ right: t.right + (ok ? 1 : 0), total: t.total + 1 }));
  }
  function reveal() {
    if (result === null) {
      setResult("revealed");
      setTally((t) => ({ right: t.right, total: t.total + 1 }));
    }
    setShowSolution((s) => !s);
  }
  function next() {
    setN((k) => k + 1);
    setInput("");
    setChoice(null);
    setResult(null);
    setShowSolution(false);
  }

  const banner =
    result === "right"
      ? { cls: "border-emerald-300 bg-emerald-50 text-emerald-900", text: "Correct." }
      : result === "wrong"
        ? { cls: "border-rose-300 bg-rose-50 text-rose-900", text: `Not quite. The answer is ${problem.display}.` }
        : result === "revealed"
          ? { cls: "border-zinc-300 bg-zinc-50 text-zinc-800", text: `Revealed without checking. The answer is ${problem.display}.` }
          : null;

  return (
    <section className="not-prose my-6 max-w-full overflow-hidden rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-sm font-semibold text-zinc-700">{title}</h3>
        <div className="text-xs tabular-nums text-zinc-500">
          this session: <span className="font-medium text-emerald-700">{tally.right}</span> right of {tally.total}
        </div>
      </div>

      <p className="mt-3 text-[15px] leading-relaxed text-zinc-900">{problem.question}</p>

      {problem.kind === "number" ? (
        <div className="mt-3 flex items-stretch gap-2">
          <label htmlFor={id} className="sr-only">Your answer</label>
          <input
            id={id}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={input}
            disabled={result !== null}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") check(); }}
            placeholder="Your answer"
            className="min-h-11 min-w-0 flex-1 rounded-lg border border-zinc-300 px-3 text-base tabular-nums text-zinc-900 outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-200 disabled:bg-zinc-50"
          />
          <span className="inline-flex min-h-11 shrink-0 items-center rounded-lg bg-zinc-100 px-3 text-sm text-zinc-600" title="Unit expected">
            {problem.unit || "number"}
          </span>
        </div>
      ) : (
        <div className="mt-3 flex flex-col gap-2">
          {problem.options!.map((opt, i) => {
            let cls = "border-zinc-300 text-zinc-800 hover:border-zinc-500";
            if (choice === i && result === null) cls = "border-sky-500 bg-sky-50 text-sky-900";
            if (result !== null) {
              if (i === problem.answerIndex) cls = "border-emerald-500 bg-emerald-50 text-emerald-900";
              else if (choice === i) cls = "border-rose-500 bg-rose-50 text-rose-900";
              else cls = "border-zinc-200 text-zinc-500";
            }
            return (
              <button key={opt} type="button" disabled={result !== null} onClick={() => setChoice(i)} className={`${BTN} justify-start border text-left ${cls}`}>
                {opt}
              </button>
            );
          })}
        </div>
      )}
      {problem.kind === "number" && (
        <div className="mt-1 text-xs text-zinc-500">
          {problem.unit === "%" ? "Answer in percent (12.5 or 0.125 are both accepted)." : problem.unit === "€ million" ? "Answer in € million (e.g. 10.5), or in plain euros." : problem.unit === "decimal" ? "Answer as a decimal, or in %² (e.g. 0.0150 or 150)." : problem.unit ? `Answer in ${problem.unit}.` : "Answer as a number."}
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" onClick={check} disabled={!canCheck} className={`${BTN} bg-sky-600 text-white hover:bg-sky-700`}>Check</button>
        <button type="button" onClick={reveal} className={`${BTN} border border-zinc-300 text-zinc-700 hover:bg-zinc-50`}>{showSolution ? "Hide worked solution" : "Show worked solution"}</button>
        <button type="button" onClick={next} className={`${BTN} border border-zinc-300 text-zinc-700 hover:bg-zinc-50`}>New numbers</button>
      </div>

      {banner && (
        <div data-result={result} className={`mt-3 rounded-lg border px-3 py-2 text-sm ${banner.cls}`}>
          <div className="font-medium">{banner.text}</div>
          <div className="mt-0.5 text-xs opacity-80">Type: {problem.sub}</div>
        </div>
      )}

      {showSolution && (
        <div className="mt-3 rounded-lg border border-zinc-200 bg-zinc-50 p-3 text-sm text-zinc-800">
          <p><span className="font-semibold">Plan.</span> {problem.solution.plan}</p>
          <p className="mt-2 font-semibold">Execute.</p>
          <ul className="mt-1 list-none space-y-1 pl-0">
            {problem.solution.steps.map((s, i) => (
              <li key={i} className="break-words tabular-nums">{s}</li>
            ))}
          </ul>
          <p className="mt-2"><span className="font-semibold">Evaluate.</span> {problem.solution.evaluate}</p>
          <div className="mt-3 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-violet-900">
            <div className="text-[0.7rem] font-bold uppercase tracking-wider text-violet-700">Remember it</div>
            <div className="mt-0.5">{problem.solution.hook}</div>
          </div>
        </div>
      )}
    </section>
  );
}
