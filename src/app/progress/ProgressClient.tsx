"use client";
import Link from "next/link";
import { Bar, Ribbon, Ring, Tick, useContinue } from "@/components/progress/Progress";
import { bookmarkHref, countDone, removeBookmark, resetProgress, setBookmarkNote, setDone, useBookmarks, useDone, type Group } from "@/lib/progress";

const SECTIONS: { track: Group["track"]; title: string; note: string; counts: boolean }[] = [
  { track: "study", title: "Start here", note: "The plan, the memory toolkit and the formula sheet decoded.", counts: false },
  { track: "exam", title: "On the exam", note: "The four exam chapters. These count towards your exam progress.", counts: true },
  { track: "mock", title: "Mock exams", note: "These count towards your exam progress too.", counts: true },
  { track: "background", title: "Other course chapters", note: "Not on the individual exam: for context only.", counts: false },
];

const day = (ms: number) => new Date(ms).toLocaleDateString(undefined, { day: "numeric", month: "short" });

function Bookmarks() {
  const marks = useBookmarks();
  return (
    <section className="mt-10" aria-labelledby="bookmarks">
      <h2 id="bookmarks" className="flex items-center gap-2 text-xl font-semibold">
        <Ribbon filled className="h-5 w-5 text-amber-500" />
        Bookmarks
        {marks.length > 0 && <span className="text-sm font-normal text-zinc-500">({marks.length})</span>}
      </h2>
      {marks.length === 0 ? (
        <p className="mt-3 rounded-xl border border-dashed border-zinc-300 px-4 py-6 text-center text-sm text-zinc-500">
          No bookmarks yet. Press <b className="font-medium text-zinc-700">Bookmark</b> at the top of any page, or the ribbon next to any section heading, to keep it here.
        </p>
      ) : (
        <ul className="mt-4 space-y-3">
          {marks.map((b) => (
            <li key={b.id} className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
              <div className="flex items-start gap-3">
                <Ribbon filled className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                <div className="min-w-0 flex-1">
                  <Link href={bookmarkHref(b)} className="font-medium hover:underline">
                    {b.sectionTitle ?? b.title}
                  </Link>
                  <div className="mt-0.5 text-xs text-zinc-500">
                    {b.sectionTitle ? `${b.title} · ` : ""}
                    {b.chapter ? `${b.chapter} · ` : ""}saved {day(b.at)}
                  </div>
                  <input
                    value={b.note ?? ""}
                    onChange={(e) => setBookmarkNote(b.id, e.target.value)}
                    placeholder="Add a note (why you saved it, what to revisit)"
                    aria-label={`Note for ${b.sectionTitle ?? b.title}`}
                    className="mt-2 w-full rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => removeBookmark(b.id)}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-zinc-400 hover:bg-white hover:text-zinc-700"
                  aria-label={`Remove the bookmark: ${b.sectionTitle ?? b.title}`}
                  title="Remove"
                >
                  ✕
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Chapter({ g }: { g: Group }) {
  const done = useDone();
  const n = countDone(done, g.pages);
  return (
    <details className="group rounded-xl border border-zinc-200" open={n > 0 && n < g.pages.length}>
      <summary className="flex cursor-pointer list-none items-center gap-3 px-4 py-3">
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-3">
            <span className="min-w-0 truncate font-medium">
              {g.track === "exam" ? `${g.label} · ` : ""}
              {g.title}
            </span>
            <span className="shrink-0 text-xs tabular-nums text-zinc-500">
              {n}/{g.pages.length}
            </span>
          </span>
          <Bar value={g.pages.length ? n / g.pages.length : 0} className="mt-2" />
        </span>
        <span className="text-zinc-400 transition group-open:rotate-90" aria-hidden="true">
          ›
        </span>
      </summary>
      <ul className="border-t border-zinc-100 px-2 py-2">
        {g.pages.map((p) => {
          const on = !!done[p.key];
          return (
            <li key={p.key} className="flex items-center gap-2 rounded-lg px-2 hover:bg-zinc-50">
              <button
                type="button"
                role="checkbox"
                aria-checked={on}
                aria-label={`${on ? "Finished" : "Not finished"}: ${p.title}`}
                onClick={() => setDone(p.key, !on)}
                className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border transition ${on ? "border-emerald-600 bg-emerald-600 text-white" : "border-zinc-300 bg-white text-transparent hover:border-zinc-500"}`}
              >
                <Tick className="h-3.5 w-3.5" />
              </button>
              <Link href={p.href} className={`min-h-10 min-w-0 flex-1 truncate py-2 text-sm ${on ? "text-zinc-400 line-through decoration-zinc-300" : "text-zinc-800 hover:underline"}`}>
                {p.title}
              </Link>
              {p.kind === "practice" && <span className="shrink-0 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] text-emerald-700">Practice</span>}
            </li>
          );
        })}
      </ul>
    </details>
  );
}

export default function ProgressClient({ groups, order }: { groups: Group[]; order: string[] }) {
  const done = useDone();
  const go = useContinue(groups, order);
  const exam = groups.filter((g) => g.track === "exam" || g.track === "mock").flatMap((g) => g.pages);
  const everything = groups.flatMap((g) => g.pages);
  const n = countDone(done, exam);
  const value = exam.length ? n / exam.length : 0;
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">My progress</h1>
      <p className="mt-2 text-zinc-600">Pages you have finished, and the places you bookmarked. Kept in this browser on this device.</p>

      <div className="mt-6 flex flex-col gap-5 rounded-2xl border border-zinc-200 p-5 shadow-sm sm:flex-row sm:items-center">
        <Ring value={value} size={104} stroke={10}>
          <span className="text-center leading-tight">
            <span className="block text-2xl font-semibold tabular-nums">{exam.length ? Math.round(value * 100) : 0}%</span>
            <span className="block text-[11px] text-zinc-500">exam</span>
          </span>
        </Ring>
        <div className="min-w-0 flex-1">
          <div className="text-lg font-semibold">
            {n} of {exam.length} exam pages finished
          </div>
          <p className="text-sm text-zinc-600">
            {countDone(done, everything)} of {everything.length} pages on the whole site.
          </p>
          {go && (
            <Link href={go.href} className="mt-3 inline-flex min-h-11 max-w-full items-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-700">
              <span className="shrink-0 text-zinc-400">{go.kind === "continue" ? "Continue:" : "Next up:"}</span>
              <span className="truncate">{go.title}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}
        </div>
      </div>

      <p className="mt-3 text-sm text-zinc-500">
        Also: <Link href="/review" className="underline underline-offset-2 hover:text-zinc-800">My misses</Link> ·{" "}
        <Link href="/flashcards" className="underline underline-offset-2 hover:text-zinc-800">Flashcards</Link> ·{" "}
        <Link href="/diagrams" className="underline underline-offset-2 hover:text-zinc-800">Diagrams</Link>
      </p>

      <Bookmarks />

      {SECTIONS.map((s) => {
        const list = groups.filter((g) => g.track === s.track && g.pages.length > 0).sort((a, b) => (order.indexOf(a.slug) + 1 || 99) - (order.indexOf(b.slug) + 1 || 99));
        if (!list.length) return null;
        return (
          <section key={s.track} className="mt-10">
            <h2 className="text-xl font-semibold">{s.title}</h2>
            <p className="mt-1 text-sm text-zinc-500">{s.note}</p>
            <div className="mt-4 space-y-3">
              {list.map((g) => (
                <Chapter key={g.slug} g={g} />
              ))}
            </div>
          </section>
        );
      })}

      <div className="mt-12 border-t border-zinc-200 pt-6 text-sm">
        <button
          type="button"
          onClick={() => {
            if (window.confirm("Untick every finished page? Your bookmarks stay.")) resetProgress();
          }}
          className="text-zinc-500 underline underline-offset-2 hover:text-zinc-800"
        >
          Reset finished pages
        </button>
      </div>
    </div>
  );
}
