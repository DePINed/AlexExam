import { useSyncExternalStore } from "react";

/**
 * Small localStorage-backed stores read through useSyncExternalStore.
 * Every store renders its `empty` value on the server and during hydration, so pages never mismatch.
 */
export type Store<T> = {
  key: string;
  empty: T;
  read: () => T;
  write: (next: T) => void;
  subscribe: (listener: () => void) => () => void;
};

export function createStore<T>(key: string, empty: T): Store<T> {
  let cache: T | undefined;
  const listeners = new Set<() => void>();
  const notify = () => listeners.forEach((l) => l());
  const read = (): T => {
    if (cache === undefined) {
      try {
        const raw = window.localStorage.getItem(key);
        cache = raw ? (JSON.parse(raw) as T) : empty;
      } catch {
        cache = empty;
      }
    }
    return cache;
  };
  const write = (next: T) => {
    cache = next;
    try { window.localStorage.setItem(key, JSON.stringify(next)); } catch { /* ignore */ }
    notify();
  };
  const onStorage = (e: StorageEvent) => {
    if (e.key === null || e.key === key) { cache = undefined; notify(); }
  };
  const subscribe = (l: () => void) => {
    if (listeners.size === 0) window.addEventListener("storage", onStorage);
    listeners.add(l);
    return () => {
      listeners.delete(l);
      if (listeners.size === 0) window.removeEventListener("storage", onStorage);
    };
  };
  return { key, empty, read, write, subscribe };
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.read, () => store.empty);
}

// --- clock: a "now" value that is 0 on the server, set when a component subscribes, and ticking on request ---
let clock = 0;
const clockListeners = new Set<() => void>();
let ticker: ReturnType<typeof setInterval> | null = null;
function tick() { clock = Date.now(); clockListeners.forEach((l) => l()); }
function subscribeStill(l: () => void) {
  clockListeners.add(l);
  clock = Date.now();
  return () => { clockListeners.delete(l); };
}
function subscribeTicking(l: () => void) {
  clockListeners.add(l);
  clock = Date.now();
  if (!ticker) ticker = setInterval(tick, 250);
  return () => {
    clockListeners.delete(l);
    if (clockListeners.size === 0 && ticker) { clearInterval(ticker); ticker = null; }
  };
}
const getClock = () => clock;
const getServerClock = () => 0;
/** Current time (ms). 0 on the server. With `ticking`, re-renders four times a second. */
export function useClock(ticking: boolean): number {
  return useSyncExternalStore(ticking ? subscribeTicking : subscribeStill, getClock, getServerClock);
}
export function bumpClock() { tick(); }

// --- misses: alexexam:misses ---
export type Miss = { pageKey: string; qid: string; chosen: string; answer: string; text: string; at: number; fixed?: boolean };
export type Misses = Record<string, Miss>;
export const missesStore = createStore<Misses>("alexexam:misses", {});

/** Call after every graded click: a wrong answer records a miss, a right one marks an existing miss as fixed. */
export function recordGradedAnswer(pageKey: string, qid: string, chosen: string, answer: string, text: string) {
  const all = missesStore.read();
  const key = `${pageKey}#${qid}`;
  if (chosen !== answer) {
    missesStore.write({ ...all, [key]: { pageKey, qid, chosen, answer, text: text.slice(0, 160), at: Date.now() } });
  } else if (all[key] && !all[key].fixed) {
    missesStore.write({ ...all, [key]: { ...all[key], fixed: true } });
  }
}

// --- flashcards: alexexam:cards ---
export type CardState = { box: number; due: number };
export type CardStates = Record<string, CardState>;
export const cardsStore = createStore<CardStates>("alexexam:cards", {});
const DAY = 24 * 60 * 60 * 1000;
/** Leitner boxes: 1 = due now, 2 = +1 day, 3 = +3 days, 4 = +7 days. */
export const BOX_DELAY: Record<number, number> = { 1: 0, 2: DAY, 3: 3 * DAY, 4: 7 * DAY };
export function isDue(state: CardState | undefined, now: number) {
  return !state || state.due <= now;
}

// --- mock timer: alexexam:timer:<pageKey> ---
export type TimerState = { endAt: number | null; remaining: number };
export const MOCK_MINUTES = 90;
export const TIMER_EMPTY: TimerState = { endAt: null, remaining: MOCK_MINUTES * 60 * 1000 };
const timerStores = new Map<string, Store<TimerState>>();
export function getTimerStore(pageKey: string): Store<TimerState> {
  let s = timerStores.get(pageKey);
  if (!s) { s = createStore<TimerState>(`alexexam:timer:${pageKey}`, TIMER_EMPTY); timerStores.set(pageKey, s); }
  return s;
}
