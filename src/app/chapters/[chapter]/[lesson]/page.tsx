import { Suspense } from "react";
import PageSkeleton from "@/components/PageSkeleton";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import { PracticeBar, PracticeProvider } from "@/components/Practice";
import { LessonActions, LessonFinish, PageInfo } from "@/components/progress/Progress";
import { chapters, getChapter, getLesson, getLessons } from "@/lib/content";

export function generateStaticParams() {
  return chapters.flatMap((c) => getLessons(c).map((l) => ({ chapter: c.slug, lesson: l.slug })));
}

async function LessonBody({ params }: { params: PageProps<"/chapters/[chapter]/[lesson]">["params"] }) {
  const { chapter: cSlug, lesson: lSlug } = await params;
  const chapter = getChapter(cSlug);
  if (!chapter) notFound();
  const data = getLesson(chapter, lSlug);
  if (!data) notFound();
  const { body, prev, next, lesson } = data;
  // Mock exams open with "… · pass mark 43 (55%)": show it in the practice bar next to the timer.
  const passMatch = body.match(/pass mark[^*\n|]*/i);
  const passText = passMatch ? passMatch[0].trim().replace(/^p/, "P") : undefined;
  const info = { pageKey: `${chapter.slug}/${lesson.slug}`, path: `/chapters/${chapter.slug}/${lesson.slug}`, title: lesson.title, chapter: `${chapter.label}: ${chapter.title}` };
  const chapterKeys = getLessons(chapter).map((l) => `${chapter.slug}/${l.slug}`);
  return (
    <PageInfo value={info}>
    <article>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <div className="min-w-0 text-sm text-zinc-500">
          <Link href="/" className="hover:text-zinc-800">Chapters</Link>
          <span className="mx-2">/</span>
          <Link href={`/chapters/${chapter.slug}`} className="hover:text-zinc-800">{chapter.label}: {chapter.title}</Link>
        </div>
        <LessonActions />
      </div>
      {lesson.kind === "practice" && (
        <div className="mt-4 rounded-lg bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900">
          Do each question on paper first. For multiple-choice, click your answer to check it. Open the written solution after you have committed to an answer.
        </div>
      )}
      {lesson.kind === "practice" ? (
        <PracticeProvider pageKey={`${chapter.slug}/${lesson.slug}`}>
          <PracticeBar passText={passText} />
          <div className="mt-6">
            <Markdown source={body} />
          </div>
        </PracticeProvider>
      ) : (
        <div className="mt-6">
          <Markdown source={body} />
        </div>
      )}
      <LessonFinish chapterKeys={chapterKeys} next={next ? { href: `/chapters/${chapter.slug}/${next.slug}`, title: next.title } : null} chapterHref={`/chapters/${chapter.slug}`} />
      <nav className="mt-8 flex justify-between gap-4 border-t border-zinc-200 pt-6 text-sm">
        <span>
          {prev && (
            <Link href={`/chapters/${chapter.slug}/${prev.slug}`} className="text-zinc-600 hover:text-zinc-900">
              ← {prev.title}
            </Link>
          )}
        </span>
        <span className="text-right">
          {next ? (
            <Link href={`/chapters/${chapter.slug}/${next.slug}`} className="font-medium hover:underline">
              {next.title} →
            </Link>
          ) : (
            <Link href={`/chapters/${chapter.slug}`} className="text-zinc-600 hover:text-zinc-900">
              Back to chapter →
            </Link>
          )}
        </span>
      </nav>
    </article>
    </PageInfo>
  );
}

// Read the URL params inside <Suspense> so client-side navigation between pages stays instant
// (Next 16 instant-navigation check; pages are still fully prerendered from generateStaticParams).
export default function LessonPage({ params }: PageProps<"/chapters/[chapter]/[lesson]">) {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <LessonBody params={params} />
    </Suspense>
  );
}
