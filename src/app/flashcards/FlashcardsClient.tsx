"use client";
import { useState, type ReactNode } from "react";
import type { Card, Deck } from "@/lib/flashcards";
import { BOX_DELAY, bumpClock, cardsStore, isDue, useClock, useStore, type CardStates } from "@/lib/study-store";

const ALL = "all";

type Session = {
  deck: string; // chapter slug or "all"
  queue: string[]; // card ids still to show (cards marked Again are appended once more)
  i: number;
  got: number;
  again: number;
  flipped: boolean;
};

/** Event-handler helpers (outside the component so render stays pure). */
function queueNow(cards: Card[]): string[] {
  return dueIds(cards, cardsStore.read(), Date.now());
}
function gradeCard(id: string, ok: boolean) {
  const cur = cardsStore.read();
  const box = ok ? Math.min(4, (cur[id]?.box ?? 1) + 1) : 1;
  cardsStore.write({ ...cur, [id]: { box, due: Date.now() + BOX_DELAY[box] } });
}

function dueIds(cards: Card[], states: CardStates, now: number): string[] {
  return cards
    .filter((c) => isDue(states[c.id], now))
    .sort((a, b) => (states[a.id]?.box ?? 1) - (states[b.id]?.box ?? 1) || (states[a.id]?.due ?? 0) - (states[b.id]?.due ?? 0))
    .map((c) => c.id);
}

export default function FlashcardsClient({ decks, backs }: { decks: Deck[]; backs: Record<string, ReactNode> }) {
  const states = useStore(cardsStore);
  const now = useClock(false);
  const [session, setSession] = useState<Session | null>(null);
  const allCards = decks.flatMap((d) => d.cards);
  const byId = new Map(allCards.map((c) => [c.id, c]));
  const deckCards = (deck: string) => (deck === ALL ? allCards : decks.find((d) => d.chapter === deck)?.cards ?? []);
  const deckName = (deck: string) => (deck === ALL ? "All due" : decks.find((d) => d.chapter === deck)?.label ?? deck);

  const start = (deck: string) => setSession({ deck, queue: queueNow(deckCards(deck)), i: 0, got: 0, again: 0, flipped: false });
  const leave = () => { bumpClock(); setSession(null); };
  const grade = (ok: boolean) => {
    if (!session) return;
    const id = session.queue[session.i];
    gradeCard(id, ok);
    setSession({
      ...session,
      queue: ok ? session.queue : [...session.queue, id],
      i: session.i + 1,
      got: session.got + (ok ? 1 : 0),
      again: session.again + (ok ? 0 : 1),
      flipped: false,
    });
  };
  const resetDeck = (deck: string) => {
    const name = deckName(deck);
    if (!window.confirm(`Forget your progress on ${deck === ALL ? "every deck" : name} and start the cards from box 1?`)) return;
    const ids = new Set(deckCards(deck).map((c) => c.id));
    cardsStore.write(Object.fromEntries(Object.entries(cardsStore.read()).filter(([id]) => !ids.has(id))));
    bumpClock();
  };

  // --- deck picker ---
  if (!session) {
    const totalDue = dueIds(allCards, states, now).length;
    return (
      <div>
        <h1 className="text-2xl font-semibold">Flashcards</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Every term and formula from the four exam chapters. Say the answer out loud before you flip. A card you know moves out to one, three, then seven days; a card you miss comes straight back. Fifteen minutes a day, on your phone, is the whole job.
        </p>
        <button
          type="button"
          onClick={() => start(ALL)}
          disabled={totalDue === 0}
          className="mt-5 flex min-h-14 w-full items-center justify-between rounded-xl bg-zinc-900 px-5 text-left text-white hover:bg-zinc-700 disabled:cursor-default disabled:bg-zinc-300"
          data-deck="all"
        >
          <span className="font-semibold">All due</span>
          <span className="text-sm text-zinc-300" data-due>{totalDue === 0 ? "nothing due" : `${totalDue} due`}</span>
        </button>
        <ul className="mt-4 space-y-3">
          {decks.map((d) => {
            const due = dueIds(d.cards, states, now).length;
            const seen = d.cards.filter((c) => states[c.id]).length;
            return (
              <li key={d.chapter} className="rounded-xl border border-zinc-200 p-4" data-deck={d.chapter}>
                <div className="text-xs uppercase tracking-wide text-zinc-500">{d.label}</div>
                <div className="mt-0.5 font-semibold">{d.title}</div>
                <div className="mt-1 text-sm text-zinc-500">
                  <span data-due>{due} due</span> · {d.cards.length} cards{seen > 0 && ` · ${seen} started`}
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    type="button"
                    onClick={() => start(d.chapter)}
                    disabled={due === 0}
                    className="inline-flex min-h-12 flex-1 items-center justify-center rounded-lg bg-zinc-900 px-4 font-medium text-white hover:bg-zinc-700 disabled:cursor-default disabled:bg-zinc-200 disabled:text-zinc-500"
                  >
                    {due === 0 ? "Done for today" : "Study"}
                  </button>
                  {seen > 0 && (
                    <button type="button" onClick={() => resetDeck(d.chapter)} className="inline-flex min-h-12 items-center rounded-lg border border-zinc-300 px-4 text-zinc-700 hover:bg-zinc-50">
                      Reset deck
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    );
  }

  // --- session ---
  const total = session.queue.length;
  const card = session.i < total ? byId.get(session.queue[session.i]) : undefined;
  const header = (
    <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
      <button type="button" onClick={leave} className="text-zinc-500 hover:text-zinc-900">← Decks</button>
      <span className="font-medium">{deckName(session.deck)}</span>
      <span className="text-zinc-500" data-progress>
        {Math.min(session.i + 1, total)} / {total} · <span className="text-emerald-700">{session.got} got it</span> · <span className="text-rose-700">{session.again} again</span>
      </span>
    </div>
  );

  if (!card) {
    return (
      <div>
        {header}
        <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
          <div className="text-lg font-semibold text-emerald-900">Done for now</div>
          <p className="mt-2 text-sm text-emerald-800">
            {session.got} right, {session.again} sent back to box 1. Cards you got right come back in one, three or seven days.
          </p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button type="button" onClick={leave} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-zinc-900 px-4 font-medium text-white hover:bg-zinc-700">Back to decks</button>
          <button type="button" onClick={() => start(session.deck)} className="inline-flex min-h-12 items-center justify-center rounded-lg border border-zinc-300 px-4 text-zinc-700 hover:bg-zinc-50">Study what is still due</button>
        </div>
      </div>
    );
  }

  const box = states[card.id]?.box ?? 1;
  return (
    <div className="flex min-h-[70vh] flex-col">
      {header}
      <button
        type="button"
        onClick={() => setSession({ ...session, flipped: !session.flipped })}
        className={`mt-4 flex min-h-[260px] w-full flex-1 flex-col items-center justify-center rounded-2xl border p-6 text-left shadow-sm transition ${
          session.flipped ? "border-zinc-300 bg-zinc-50" : "border-violet-200 bg-violet-50/60 hover:border-violet-400"
        }`}
        data-card={session.flipped ? "back" : "front"}
      >
        <span className="text-xs uppercase tracking-wide text-zinc-500">
          {session.flipped ? "Answer" : card.kind === "formula" ? "Which formula?" : "Define"} · box {box}
        </span>
        {session.flipped ? (
          <div className="mt-3 w-full max-w-prose text-base text-zinc-900" data-back>
            {card.kind === "formula" ? backs[card.id] : <p className="text-lg">{card.back}</p>}
          </div>
        ) : (
          <>
            <span className="mt-3 text-center text-2xl font-semibold leading-snug text-zinc-900" data-front>{card.front}</span>
            {card.hint && <span className="mt-2 text-center text-sm text-zinc-500">{card.hint}</span>}
            <span className="mt-6 text-sm text-zinc-400">Tap to flip</span>
          </>
        )}
      </button>
      <div className="sticky bottom-0 mt-4 bg-white pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">
        {session.flipped ? (
          <div className="grid grid-cols-2 gap-3">
            <button type="button" onClick={() => grade(false)} className="min-h-14 rounded-xl border border-rose-300 bg-rose-50 px-4 text-lg font-semibold text-rose-800 hover:bg-rose-100" data-grade="again">
              Again
            </button>
            <button type="button" onClick={() => grade(true)} className="min-h-14 rounded-xl bg-emerald-600 px-4 text-lg font-semibold text-white hover:bg-emerald-700" data-grade="got">
              Got it
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setSession({ ...session, flipped: true })} className="min-h-14 w-full rounded-xl bg-zinc-900 px-4 text-lg font-semibold text-white hover:bg-zinc-700" data-flip>
            Show answer
          </button>
        )}
      </div>
    </div>
  );
}
