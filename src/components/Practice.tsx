"use client";
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { getTimerStore, recordGradedAnswer, TIMER_EMPTY, useClock, useStore } from "@/lib/study-store";

type Answers = Record<string, string>;
type Keys = Record<string, string>;

type Ctx = {
  pageKey: string;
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
// Another tab (or the My misses page) may change an answers key: drop the cached copy and re-read it.
function onStorage(e: StorageEvent) {
  if (e.key === null) cache.clear();
  else if (e.key.startsWith("alexexam:answers:")) cache.delete(e.key);
  else return;
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  if (listeners.size === 0) window.addEventListener("storage", onStorage);
  listeners.add(l);
  return () => {
    listeners.delete(l);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

/** Clear one graded answer on any practice page (used by the My misses page's Redo button). */
export function clearAnswer(pageKey: string, qid: string) {
  const storageKey = `alexexam:answers:${pageKey}`;
  const next = { ...readAnswers(storageKey) };
  delete next[qid];
  writeAnswers(storageKey, next);
}

export function PracticeProvider({ pageKey, children }: { pageKey: string; children: ReactNode }) {
  const storageKey = `alexexam:answers:${pageKey}`;
  const answers = useSyncExternalStore(subscribe, () => readAnswers(storageKey), () => EMPTY);
  const [keys, setKeys] = useState<Keys>({});

  const choose = useCallback((qid: string, value: string) => writeAnswers(storageKey, { ...readAnswers(storageKey), [qid]: value }), [storageKey]);
  const clear = useCallback((qid: string) => { const n = { ...readAnswers(storageKey) }; delete n[qid]; writeAnswers(storageKey, n); }, [storageKey]);
  const register = useCallback((qid: string, answer: string) => setKeys((k) => (k[qid] === answer ? k : { ...k, [qid]: answer })), []);
  const reset = useCallback(() => writeAnswers(storageKey, {}), [storageKey]);

  const value = useMemo(() => ({ pageKey, answers, keys, choose, clear, register, reset }), [pageKey, answers, keys, choose, clear, register, reset]);
  return <PracticeCtx.Provider value={value}>{children}</PracticeCtx.Provider>;
}

function formatClock(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

/** 90-minute countdown for the mock exams. Start time and paused remainder live in localStorage, so a reload keeps it. */
function MockTimer({ pageKey, passText }: { pageKey: string; passText: string }) {
  const store = getTimerStore(pageKey);
  const state = useStore(store);
  const running = state.endAt !== null;
  const now = useClock(running);
  const left = state.endAt !== null ? (now ? Math.max(0, state.endAt - now) : state.remaining) : state.remaining;
  const over = left <= 0;
  const tone = over ? "text-rose-700" : left <= 10 * 60 * 1000 ? "text-amber-600" : "text-zinc-800";
  const start = () => store.write({ endAt: Date.now() + state.remaining, remaining: state.remaining });
  const pause = () => store.write({ endAt: null, remaining: state.endAt !== null ? Math.max(0, state.endAt - Date.now()) : state.remaining });
  const reset = () => { if (!running && left === TIMER_EMPTY.remaining) return; if (window.confirm("Reset the timer to 90 minutes?")) store.write(TIMER_EMPTY); };
  const btn = "rounded-md border border-zinc-300 px-2.5 py-0.5 text-zinc-700 hover:bg-zinc-50";
  return (
    <div className="flex basis-full flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-zinc-100 pt-2" data-timer={running ? "running" : "paused"}>
      <span className={`font-mono text-base font-semibold tabular-nums ${tone}`} aria-live="off">{over ? "Time" : formatClock(left)}</span>
      {!over && (running
        ? <button type="button" onClick={pause} className={btn}>Pause</button>
        : <button type="button" onClick={start} className={btn}>{left === TIMER_EMPTY.remaining ? "Start" : "Resume"}</button>)}
      <button type="button" onClick={reset} className={btn}>Reset</button>
      <span className="ml-auto text-xs text-zinc-500">{passText}</span>
    </div>
  );
}

export function PracticeBar({ passText }: { passText?: string } = {}) {
  const ctx = useContext(PracticeCtx);
  if (!ctx) return null;
  const total = Object.keys(ctx.keys).length;
  if (total === 0) return null;
  const answered = Object.keys(ctx.answers).filter((q) => q in ctx.keys).length;
  const correct = Object.entries(ctx.answers).filter(([q, v]) => ctx.keys[q] === v).length;
  const done = answered === total;
  const isMock = ctx.pageKey.startsWith("mock-exams/mock-exam");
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
      {isMock && <MockTimer pageKey={ctx.pageKey} passText={passText ?? "Pass mark 55%"} />}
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
  const root = useRef<HTMLDivElement>(null);

  if (!ctx || items.length === 0) return <>{children}</>;
  const picked = ctx.answers[qid];
  const isTF = items.length === 2 && optionValue(items[0]) === "TRUE";
  const pick = (value: string) => {
    ctx.choose(qid, value);
    const stem = root.current?.closest(".question")?.querySelector("p")?.textContent ?? "";
    recordGradedAnswer(ctx.pageKey, qid, value, answer, stem.replace(/\s+/g, " ").trim());
  };

  return (
    <div className="mcq my-3" id={`q-${qid}`} ref={root}>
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
                onClick={() => pick(value)}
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
