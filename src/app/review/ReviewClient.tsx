"use client";
import Link from "next/link";
import { clearAnswer } from "@/components/Practice";
import { missesStore, useStore, type Miss } from "@/lib/study-store";

export type ChapterInfo = { slug: string; label: string; title: string; lessons: { slug: string; title: string }[] };

function label(v: string) {
  return v === "TRUE" ? "True" : v === "FALSE" ? "False" : v;
}

function MissCard({ miss, lessonTitle }: { miss: Miss; lessonTitle: string }) {
  const href = `/chapters/${miss.pageKey}#q-${miss.qid}`;
  const redo = () => clearAnswer(miss.pageKey, miss.qid);
  return (
    <li className={`rounded-lg border p-4 ${miss.fixed ? "border-zinc-200 bg-zinc-50/60" : "border-rose-200 bg-rose-50/40"}`} data-miss={miss.fixed ? "fixed" : "open"}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs text-zinc-500">
        <span>{lessonTitle} · question {miss.qid}</span>
        {miss.fixed && <span className="rounded-full bg-emerald-100 px-2 py-0.5 font-medium text-emerald-800">Fixed</span>}
      </div>
      <p className="mt-1.5 text-sm text-zinc-800">{miss.text || `Question ${miss.qid}`}</p>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
        <span className="text-rose-700">You chose {label(miss.chosen)}</span>
        <span className="text-emerald-700">Answer {label(miss.answer)}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 text-sm">
        <Link href={href} className="inline-flex min-h-10 items-center rounded-md bg-zinc-900 px-3 font-medium text-white hover:bg-zinc-700">Open question</Link>
        <button type="button" onClick={redo} className="inline-flex min-h-10 items-center rounded-md border border-zinc-300 px-3 text-zinc-700 hover:bg-zinc-50">
          Redo
        </button>
      </div>
    </li>
  );
}

export default function ReviewClient({ chapters }: { chapters: ChapterInfo[] }) {
  const misses = useStore(missesStore);
  const all = Object.values(misses);
  const open = all.filter((m) => !m.fixed).sort((a, b) => b.at - a.at);
  const fixed = all.filter((m) => m.fixed).sort((a, b) => b.at - a.at);
  const pages = new Set(open.map((m) => m.pageKey)).size;

  const byChapter = (list: Miss[]) => {
    const groups = new Map<string, Miss[]>();
    for (const m of list) {
      const slug = m.pageKey.split("/")[0];
      if (!groups.has(slug)) groups.set(slug, []);
      groups.get(slug)!.push(m);
    }
    // Keep the chapter order of the site, unknown chapters last.
    return [...groups.entries()].sort(([a], [b]) => {
      const ia = chapters.findIndex((c) => c.slug === a), ib = chapters.findIndex((c) => c.slug === b);
      return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
    });
  };
  const chapterTitle = (slug: string) => { const c = chapters.find((x) => x.slug === slug); return c ? `${c.label}: ${c.title}` : slug; };
  const lessonTitle = (pageKey: string) => {
    const [cs, ls] = pageKey.split("/");
    return chapters.find((c) => c.slug === cs)?.lessons.find((l) => l.slug === ls)?.title ?? pageKey;
  };
  const clearFixed = () => {
    const next = Object.fromEntries(Object.entries(misses).filter(([, m]) => !m.fixed));
    missesStore.write(next);
  };

  const renderGroups = (list: Miss[]) => byChapter(list).map(([slug, items]) => (
    <section key={slug} className="mt-6">
      <h3 className="text-sm font-semibold text-zinc-700">{chapterTitle(slug)}</h3>
      <ul className="mt-2 space-y-3">
        {items.map((m) => <MissCard key={`${m.pageKey}#${m.qid}`} miss={m} lessonTitle={lessonTitle(m.pageKey)} />)}
      </ul>
    </section>
  ));

  return (
    <div>
      <h1 className="text-2xl font-semibold">My misses</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Every graded question you answered wrong, newest first. It stays here until you answer it right. Before each mock, and on Day 7, work down this list: open the question, reread only the paragraph the solution points to, then redo it.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm" data-summary>
        <span className="font-medium">
          {open.length} open {open.length === 1 ? "miss" : "misses"} across {pages} {pages === 1 ? "page" : "pages"}
        </span>
        {fixed.length > 0 && <span className="text-zinc-500">{fixed.length} fixed</span>}
        {fixed.length > 0 && (
          <button type="button" onClick={clearFixed} className="ml-auto rounded-md border border-zinc-300 px-3 py-1 text-zinc-700 hover:bg-white">Clear fixed</button>
        )}
      </div>

      {all.length === 0 && (
        <p className="mt-8 text-sm text-zinc-600">
          Nothing here yet. Misses are recorded when you click an answer on a practice set, drill or mock exam.{" "}
          <Link href="/chapters/mock-exams" className="underline underline-offset-2">Go to the mock exams</Link>.
        </p>
      )}

      {open.length > 0 && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold">Still open</h2>
          {renderGroups(open)}
        </div>
      )}
      {fixed.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-semibold text-zinc-600">Fixed</h2>
          <p className="mt-1 text-xs text-zinc-500">Answered right since. Kept so you can see the pattern in what went wrong.</p>
          {renderGroups(fixed)}
        </div>
      )}
    </div>
  );
}
