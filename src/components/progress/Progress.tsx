"use client";
import Link from "next/link";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import {
  bookmarkHref,
  bookmarkId,
  countDone,
  nextUp,
  noteVisit,
  setDone,
  toggleBookmark,
  useBookmarks,
  useDone,
  useLast,
  type Group,
} from "@/lib/progress";

/* ---------------------------------------------------------------- icons */

export function Ribbon({ filled, className = "h-4 w-4" }: { filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth={2} strokeLinejoin="round">
      <path d="M6 3.5h12v17l-6-4.2-6 4.2z" />
    </svg>
  );
}

export function Tick({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/** A progress ring: `value` from 0 to 1. */
export function Ring({ value, size = 64, stroke = 7, children }: { value: number; size?: number; stroke?: number; children?: ReactNode }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const v = Math.max(0, Math.min(1, value));
  return (
    <span className="relative inline-grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#e4e4e7" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={v >= 1 ? "#059669" : "#10b981"}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - v)}
          style={{ transition: "stroke-dashoffset .5s ease" }}
        />
      </svg>
      {children && <span className="absolute inset-0 grid place-items-center">{children}</span>}
    </span>
  );
}

export function Bar({ value, className = "" }: { value: number; className?: string }) {
  const v = Math.max(0, Math.min(1, value));
  return (
    <span className={`block h-1.5 overflow-hidden rounded-full bg-zinc-200 ${className}`} aria-hidden="true">
      <span className={`block h-full rounded-full ${v >= 1 ? "bg-emerald-600" : "bg-emerald-500"}`} style={{ width: `${v * 100}%`, transition: "width .5s ease" }} />
    </span>
  );
}

const pct = (n: number, of: number) => (of ? Math.round((n / of) * 100) : 0);

/* ---------------------------------------------------------------- the page that is open */

type Info = { pageKey: string; path: string; title: string; chapter: string };
const PageCtx = createContext<Info | null>(null);

/** Says which page this is, for the buttons and the section bookmarks inside it. */
export function PageInfo({ value, children }: { value: Info; children: ReactNode }) {
  // Opened at a bookmarked section (#id): once fonts, formulas and diagrams have settled, put the heading back
  // just under the header if the page grew above it meanwhile.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    let cancelled = false;
    const align = () => {
      const el = document.getElementById(id);
      if (cancelled || !el) return;
      const top = el.getBoundingClientRect().top;
      if (top < 40 || top > 200) el.scrollIntoView({ block: "start" });
    };
    const timers = [150, 600, 1500].map((ms) => setTimeout(align, ms));
    document.fonts?.ready.then(align);
    const stop = () => {
      cancelled = true;
    };
    // (the reader's own scroll wins)
    window.addEventListener("wheel", stop, { once: true, passive: true });
    window.addEventListener("touchstart", stop, { once: true, passive: true });
    window.addEventListener("keydown", stop, { once: true });
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
  }, [value.path]);
  return <PageCtx.Provider value={value}>{children}</PageCtx.Provider>;
}

/** Top of a lesson: bookmark the page, mark it finished. Also remembers it as the last page opened. */
export function LessonActions() {
  const info = useContext(PageCtx);
  const done = useDone();
  const marks = useBookmarks();
  const key = info?.pageKey ?? "";
  const path = info?.path ?? "";
  const title = info?.title ?? "";
  const chapter = info?.chapter ?? "";
  useEffect(() => {
    if (key) noteVisit({ key, path, title, chapter });
  }, [key, path, title, chapter]);
  if (!info) return null;
  const finished = !!done[key];
  const marked = marks.some((b) => b.id === bookmarkId(path));
  const base = "inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3 text-xs font-medium transition";
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        aria-pressed={marked}
        onClick={() => toggleBookmark({ path, title, chapter })}
        className={`${base} ${marked ? "border-amber-300 bg-amber-50 text-amber-800" : "border-zinc-300 text-zinc-600 hover:border-zinc-500"}`}
      >
        <Ribbon filled={marked} className="h-3.5 w-3.5" />
        {marked ? "Bookmarked" : "Bookmark"}
      </button>
      <button
        type="button"
        aria-pressed={finished}
        onClick={() => setDone(key, !finished)}
        className={`${base} ${finished ? "border-emerald-300 bg-emerald-50 text-emerald-800" : "border-zinc-300 text-zinc-600 hover:border-zinc-500"}`}
      >
        <Tick className="h-3.5 w-3.5" />
        {finished ? "Finished" : "Mark finished"}
      </button>
    </div>
  );
}

/** Bottom of a lesson: the big "Mark as finished", then the way on. */
export function LessonFinish({ chapterKeys, next, chapterHref }: { chapterKeys: string[]; next: { href: string; title: string } | null; chapterHref: string }) {
  const info = useContext(PageCtx);
  const done = useDone();
  if (!info) return null;
  const finished = !!done[info.pageKey];
  const inChapter = chapterKeys.filter((k) => done[k]).length;
  const whole = inChapter === chapterKeys.length;
  if (!finished)
    return (
      <div className="mt-12 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-zinc-50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-semibold">Done with this page?</div>
          <p className="mt-0.5 text-sm text-zinc-600">Tick it off and it counts towards your exam progress.</p>
        </div>
        <button
          type="button"
          onClick={() => setDone(info.pageKey, true)}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
        >
          <Tick />
          Mark as finished
        </button>
      </div>
    );
  return (
    <div className="mt-12 rounded-xl border border-emerald-300 bg-emerald-50 p-5 progress-pop">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-600 text-white">
            <Tick />
          </span>
          <div>
            <div className="font-semibold text-emerald-900">{whole ? "Chapter finished. Well done." : "Finished"}</div>
            <div className="text-sm text-emerald-800">
              {inChapter} of {chapterKeys.length} pages in this chapter done
            </div>
          </div>
        </div>
        <button type="button" onClick={() => setDone(info.pageKey, false)} className="text-xs text-emerald-800 underline underline-offset-2 hover:text-emerald-950">
          Undo
        </button>
      </div>
      <Bar value={inChapter / chapterKeys.length} className="mt-4" />
      <div className="mt-4">
        {next ? (
          <Link href={next.href} className="inline-flex min-h-10 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-700">
            Next: {next.title} →
          </Link>
        ) : (
          <Link href={chapterHref} className="inline-flex min-h-10 items-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-700">
            Back to the chapter →
          </Link>
        )}
      </div>
    </div>
  );
}

/** The ribbon beside a section heading: bookmarks that section. */
export function SectionBookmark({ id, label }: { id: string; label: string }) {
  const info = useContext(PageCtx);
  const marks = useBookmarks();
  if (!info) return null;
  const marked = marks.some((b) => b.id === bookmarkId(info.path, id));
  return (
    <button
      type="button"
      aria-pressed={marked}
      aria-label={marked ? `Remove the bookmark on “${label}”` : `Bookmark this section: ${label}`}
      title={marked ? "Bookmarked: click to remove" : "Bookmark this section"}
      onClick={() => toggleBookmark({ path: info.path, section: id, title: info.title, sectionTitle: label, chapter: info.chapter })}
      className={`ml-2 inline-grid h-7 w-7 place-items-center rounded-md align-middle transition hover:bg-zinc-100 ${
        marked ? "text-amber-500 opacity-100" : "text-zinc-400 opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [@media(hover:none)]:opacity-60"
      }`}
    >
      <Ribbon filled={marked} />
    </button>
  );
}

/* ---------------------------------------------------------------- chapter page */

export function ChapterBar({ keys }: { keys: string[] }) {
  const done = useDone();
  const n = keys.filter((k) => done[k]).length;
  return (
    <div className="mt-6 rounded-xl border border-zinc-200 p-4">
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{n === keys.length && n > 0 ? "Chapter finished" : "Your progress in this chapter"}</span>
        <span className="tabular-nums text-zinc-600">
          {n} of {keys.length} · {pct(n, keys.length)}%
        </span>
      </div>
      <Bar value={keys.length ? n / keys.length : 0} className="mt-2" />
    </div>
  );
}

/** The number in front of a lesson in the chapter's path, or a green tick once it is finished. */
export function LessonTick({ pageKey, n }: { pageKey: string; n: number }) {
  const done = useDone();
  if (done[pageKey])
    return (
      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-600 text-white" aria-label="Finished">
        <Tick className="h-3.5 w-3.5" />
      </span>
    );
  return <span className="grid h-6 w-6 shrink-0 place-items-center text-sm tabular-nums text-zinc-400">{n}</span>;
}

/** A ribbon in the chapter's path where the page (or a section of it) is bookmarked. */
export function LessonMarked({ path }: { path: string }) {
  const marks = useBookmarks();
  const n = marks.filter((b) => b.path === path).length;
  if (!n) return null;
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500" title={`${n} bookmark${n === 1 ? "" : "s"}`}>
      <Ribbon filled className="h-3.5 w-3.5" />
      {n > 1 && <span className="text-xs tabular-nums">{n}</span>}
    </span>
  );
}

/** The bar at the foot of a chapter card on the home page. */
export function CardProgress({ keys }: { keys: string[] }) {
  const done = useDone();
  const n = keys.filter((k) => done[k]).length;
  if (!keys.length) return null;
  return (
    <span className="mt-3 flex items-center gap-2">
      <Bar value={n / keys.length} className="flex-1" />
      <span className="text-xs tabular-nums text-zinc-500">
        {n}/{keys.length}
      </span>
    </span>
  );
}

/* ---------------------------------------------------------------- header and home */

export function ProgressLink({ keys }: { keys: string[] }) {
  const done = useDone();
  const n = keys.filter((k) => done[k]).length;
  const p = pct(n, keys.length);
  return (
    <Link href="/progress" className="inline-flex items-center gap-1.5 text-zinc-500 hover:text-zinc-900" aria-label={`My progress: ${p}% of the exam pages finished`}>
      <Ring value={keys.length ? n / keys.length : 0} size={18} stroke={3} />
      <span className="hidden sm:inline">Progress</span>
      <span className="tabular-nums">{p}%</span>
    </Link>
  );
}

/** "What to open now": the last page opened if it is not finished, else the first unfinished page in the study order. */
export function useContinue(groups: Group[], order: string[]) {
  const done = useDone();
  const last = useLast();
  if (last && !done[last.key] && groups.some((g) => g.pages.some((p) => p.key === last.key)))
    return { href: last.path, title: last.title, chapter: last.chapter, kind: "continue" as const };
  const up = nextUp(groups, order, done);
  if (up) return { href: up.page.href, title: up.page.title, chapter: `${up.group.label}: ${up.group.title}`, kind: "next" as const };
  return null;
}

export function ExamProgress({ groups, order }: { groups: Group[]; order: string[] }) {
  const done = useDone();
  const marks = useBookmarks();
  const go = useContinue(groups, order);
  const exam = groups.filter((g) => g.track === "exam" || g.track === "mock");
  const byOrder = [...exam].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
  const all = exam.flatMap((g) => g.pages);
  const n = countDone(done, all);
  const value = all.length ? n / all.length : 0;
  return (
    <section className="rounded-2xl border border-zinc-200 p-5 shadow-sm" aria-label="Your exam progress">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <Ring value={value} size={84} stroke={8}>
          <span className="text-lg font-semibold tabular-nums">{pct(n, all.length)}%</span>
        </Ring>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-semibold">Your exam progress</h2>
          <p className="text-sm text-zinc-600">
            {n} of {all.length} exam pages finished. Tick a page off at its foot with &ldquo;Mark as finished&rdquo;.
          </p>
          <div className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
            {byOrder.map((g) => {
              const k = countDone(done, g.pages);
              return (
                <Link key={g.slug} href={g.href} className="group block min-w-0 text-xs">
                  <span className="flex justify-between gap-2 text-zinc-600 group-hover:text-zinc-900">
                    <span className="min-w-0 truncate">{g.track === "mock" ? "Mock exams" : `${g.label} · ${g.title}`}</span>
                    <span className="shrink-0 tabular-nums">
                      {k}/{g.pages.length}
                    </span>
                  </span>
                  <Bar value={g.pages.length ? k / g.pages.length : 0} className="mt-1" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center">
        {go ? (
          <Link href={go.href} className="inline-flex min-h-11 min-w-0 items-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-zinc-700">
            <span className="shrink-0 text-zinc-400">{go.kind === "continue" ? "Continue:" : "Next up:"}</span>
            <span className="truncate">{go.title}</span>
            <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <span className="text-sm font-medium text-emerald-700">Everything is ticked off. Re-sit a mock, then read the exam-day summary.</span>
        )}
        <Link href="/progress" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg border border-zinc-300 px-4 text-sm font-medium hover:border-zinc-500">
          <Ribbon filled={marks.length > 0} className="h-4 w-4 text-amber-500" />
          Progress and bookmarks{marks.length > 0 ? ` (${marks.length})` : ""}
        </Link>
      </div>
      {marks.length > 0 && (
        <ul className="mt-4 divide-y divide-zinc-100 border-t border-zinc-100">
          {marks.slice(0, 3).map((b) => (
            <li key={b.id}>
              <Link href={bookmarkHref(b)} className="flex items-center gap-2 py-2 text-sm hover:text-zinc-950">
                <Ribbon filled className="h-3.5 w-3.5 shrink-0 text-amber-500" />
                <span className="min-w-0 truncate">
                  {b.sectionTitle ? (
                    <>
                      <span className="font-medium">{b.sectionTitle}</span>
                      <span className="text-zinc-500"> · {b.title}</span>
                    </>
                  ) : (
                    <span className="font-medium">{b.title}</span>
                  )}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
