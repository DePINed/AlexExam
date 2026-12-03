"use client";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";

type Answers = Record<string, string>;
type Keys = Record<string, string>;

type Ctx = {
  answers: Answers;
  keys: Keys;
  choose: (qid: string, value: string) => void;
  clear: (qid: string) => void;
  register: (qid: string, answer: string) => void;
  reset: () => void;
};

const PracticeCtx = createContext<Ctx | null>(null);

// --- persisted answer store (localStorage), read through useSyncExternalStore ---
const EMPTY: Answers = {};
const cache = new Map<string, Answers>();
const listeners = new Set<() => void>();
function readAnswers(storageKey: string): Answers {
  if (!cache.has(storageKey)) {
    let parsed: Answers = {};
    try { parsed = JSON.parse(window.localStorage.getItem(storageKey) ?? "{}"); } catch { parsed = {}; }
    cache.set(storageKey, parsed);
  }
  return cache.get(storageKey)!;
}
function writeAnswers(storageKey: string, next: Answers) {
  cache.set(storageKey, next);
  try { window.localStorage.setItem(storageKey, JSON.stringify(next)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) { listeners.add(l); return () => { listeners.delete(l); }; }

export function PracticeProvider({ pageKey, children }: { pageKey: string; children: ReactNode }) {
  const storageKey = `alexexam:answers:${pageKey}`;
  const answers = useSyncExternalStore(subscribe, () => readAnswers(storageKey), () => EMPTY);
  const [keys, setKeys] = useState<Keys>({});

  const choose = useCallback((qid: string, value: string) => writeAnswers(storageKey, { ...readAnswers(storageKey), [qid]: value }), [storageKey]);
  const clear = useCallback((qid: string) => { const n = { ...readAnswers(storageKey) }; delete n[qid]; writeAnswers(storageKey, n); }, [storageKey]);
  const register = useCallback((qid: string, answer: string) => setKeys((k) => (k[qid] === answer ? k : { ...k, [qid]: answer })), []);
  const reset = useCallback(() => writeAnswers(storageKey, {}), [storageKey]);

  const value = useMemo(() => ({ answers, keys, choose, clear, register, reset }), [answers, keys, choose, clear, register, reset]);
  return <PracticeCtx.Provider value={value}>{children}</PracticeCtx.Provider>;
}

export function PracticeBar() {
  const ctx = useContext(PracticeCtx);
  if (!ctx) return null;
  const total = Object.keys(ctx.keys).length;
  if (total === 0) return null;
  const answered = Object.keys(ctx.answers).filter((q) => q in ctx.keys).length;
  const correct = Object.entries(ctx.answers).filter(([q, v]) => ctx.keys[q] === v).length;
  const done = answered === total;
  return (
    <div className="sticky top-[53px] z-[5] mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 rounded-lg border border-zinc-200 bg-white/95 px-4 py-2.5 text-sm shadow-sm backdrop-blur">
      <span className="font-medium">{answered} of {total} answered</span>
      <span className="text-emerald-700">{correct} correct</span>
      {answered > correct && <span className="text-rose-700">{answered - correct} wrong</span>}
      {done && <span className="font-semibold">Score {Math.round((100 * correct) / total)}%</span>}
      <button
        onClick={() => { if (answered === 0 || window.confirm("Clear all your answers on this page and start again?")) ctx.reset(); }}
        className="ml-auto rounded-md border border-zinc-300 px-3 py-1 text-zinc-700 hover:bg-zinc-50"
      >
        Reset answers
      </button>
    </div>
  );
}

function optionValue(li: React.ReactElement): string {
  const kids = React.Children.toArray((li.props as { children?: ReactNode }).children);
  const strong = kids.find((k) => React.isValidElement(k) && k.type === "strong") as React.ReactElement | undefined;
  const raw = strong ? String(React.Children.toArray((strong.props as { children?: ReactNode }).children).join("")) : "";
  return raw.replace(/[).:\s]/g, "").toUpperCase();
}

function stripLabel(li: React.ReactElement): ReactNode[] {
  const kids = React.Children.toArray((li.props as { children?: ReactNode }).children);
  const idx = kids.findIndex((k) => React.isValidElement(k) && k.type === "strong");
  const rest = idx === -1 ? kids : kids.slice(idx + 1);
  if (typeof rest[0] === "string") rest[0] = rest[0].replace(/^\s+/, "");
  return rest;
}

export function Mcq({ answer, qid, children }: { answer: string; qid: string; children: ReactNode }) {
  const ctx = useContext(PracticeCtx);
  const ul = React.Children.toArray(children).find((c) => React.isValidElement(c) && c.type === "ul") as React.ReactElement | undefined;
  const items = ul
    ? (React.Children.toArray((ul.props as { children?: ReactNode }).children).filter((c) => React.isValidElement(c) && c.type === "li") as React.ReactElement[])
    : [];
  const register = ctx?.register;
  useEffect(() => { register?.(qid, answer); }, [register, qid, answer]);

  if (!ctx || items.length === 0) return <>{children}</>;
  const picked = ctx.answers[qid];
  const isTF = items.length === 2 && optionValue(items[0]) === "TRUE";

  return (
    <div className="mcq my-3">
      <ul className="list-none p-0 m-0 space-y-1.5">
        {items.map((li, i) => {
          const value = optionValue(li);
          const label = isTF ? (value === "TRUE" ? "True" : "False") : value;
          const isPick = picked === value, isRight = value === answer;
          let cls = "border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50";
          if (picked) {
            if (isPick && isRight) cls = "border-emerald-500 bg-emerald-50 text-emerald-900";
            else if (isPick) cls = "border-rose-500 bg-rose-50 text-rose-900";
            else if (isRight) cls = "border-emerald-400 bg-emerald-50/60 text-emerald-900";
            else cls = "border-zinc-200 opacity-70";
          }
          return (
            <li key={i}>
              <button
                type="button"
                disabled={!!picked}
                onClick={() => ctx.choose(qid, value)}
                className={`flex w-full items-start gap-3 rounded-lg border px-3 py-2 text-left transition disabled:cursor-default ${cls}`}
              >
                <span className={`mt-0.5 inline-flex h-6 min-w-6 shrink-0 items-center justify-center rounded-full px-1.5 text-xs font-semibold ${
                  picked && isRight ? "bg-emerald-600 text-white" : picked && isPick ? "bg-rose-600 text-white" : "bg-zinc-100 text-zinc-700"
                }`}>
                  {picked && isPick && !isRight ? "✕" : picked && isRight ? "✓" : label}
                </span>
                <span className="flex-1">{isTF ? label : stripLabel(li)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {picked && (
        <div className="mt-2 flex items-center gap-3 text-sm">
          <span className={picked === answer ? "font-medium text-emerald-700" : "font-medium text-rose-700"}>
            {picked === answer ? "Correct." : `Not quite. The answer is ${isTF ? (answer === "TRUE" ? "True" : "False") : answer}.`}
          </span>
          <button type="button" onClick={() => ctx.clear(qid)} className="text-zinc-500 underline-offset-2 hover:underline">Try again</button>
        </div>
      )}
    </div>
  );
}
