import { Suspense } from "react";
import PageSkeleton from "@/components/PageSkeleton";
import Link from "next/link";
import { notFound } from "next/navigation";
import { chapters, getChapter, getLessons } from "@/lib/content";
import { ChapterBar, LessonMarked, LessonTick } from "@/components/progress/Progress";

export function generateStaticParams() {
  return chapters.map((c) => ({ chapter: c.slug }));
}

async function ChapterBody({ params }: { params: PageProps<"/chapters/[chapter]">["params"] }) {
  const { chapter: slug } = await params;
  const chapter = getChapter(slug);
  if (!chapter) notFound();
  const lessons = getLessons(chapter);
  return (
    <div>
      <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-800">← All chapters</Link>
      <div className="mt-4 text-xs uppercase tracking-wide text-zinc-500">{chapter.track === "exam" ? `${chapter.label} · ${chapter.sessions}` : chapter.sessions}</div>
      <h1 className="mt-1 text-3xl font-semibold tracking-tight">{chapter.title}</h1>
      <p className="mt-3 text-zinc-600">{chapter.summary}</p>
      {chapter.book && <p className="mt-2 text-sm text-zinc-500">{chapter.book}</p>}
      {(chapter.problems || chapter.critical) && (
        <div className="mt-4 rounded-lg border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm">
          <div className="font-medium">Module guide homework for this chapter</div>
          {chapter.critical && <div className="mt-1 text-zinc-600">Critical thinking questions: {chapter.critical}</div>}
          {chapter.problems && <div className="text-zinc-600">Problems: {chapter.problems}</div>}
        </div>
      )}

      {lessons.length > 0 && <ChapterBar keys={lessons.map((l) => `${chapter.slug}/${l.slug}`)} />}

      <h2 className="mt-10 text-xl font-semibold">Path</h2>
      {lessons.length === 0 ? (
        <p className="mt-3 text-zinc-500">Content for this chapter is being written.</p>
      ) : (
        <ol className="mt-4 space-y-2">
          {lessons.map((l, i) => (
            <li key={l.slug}>
              <Link
                href={`/chapters/${chapter.slug}/${l.slug}`}
                className="flex items-center gap-4 rounded-lg border border-zinc-200 px-4 py-3 hover:border-zinc-400 transition"
              >
                <LessonTick pageKey={`${chapter.slug}/${l.slug}`} n={i + 1} />
                <span className="flex-1 font-medium">{l.title}</span>
                <LessonMarked path={`/chapters/${chapter.slug}/${l.slug}`} />
                <span
                  className={`text-xs rounded-full px-2 py-0.5 ${
                    l.kind === "practice" ? "bg-emerald-50 text-emerald-700" : "bg-sky-50 text-sky-700"
                  }`}
                >
                  {l.kind === "practice" ? "Practice" : "Lesson"}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

// Read the URL params inside <Suspense> so client-side navigation between pages stays instant
// (Next 16 instant-navigation check; pages are still fully prerendered from generateStaticParams).
export default function ChapterPage({ params }: PageProps<"/chapters/[chapter]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <ChapterBody params={params} />
    </Suspense>
  );
}
