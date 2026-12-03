import Link from "next/link";
import { chapters, getLessons } from "@/lib/content";

function ChapterCard({ slug }: { slug: string }) {
  const c = chapters.find((x) => x.slug === slug)!;
  const lessons = getLessons(c);
  const nLessons = lessons.filter((l) => l.kind === "lesson").length;
  const nPractice = lessons.filter((l) => l.kind === "practice").length;
  return (
    <Link
      href={`/chapters/${c.slug}`}
      className="block rounded-xl border border-zinc-200 p-5 hover:border-zinc-400 hover:shadow-sm transition"
    >
      <div className="text-xs uppercase tracking-wide text-zinc-500">{c.track === "exam" ? `${c.label} · ${c.sessions}` : c.sessions}</div>
      <h3 className="mt-1 text-lg font-semibold">{c.title}</h3>
      <p className="mt-2 text-sm text-zinc-600">{c.summary}</p>
      <div className="mt-3 text-xs text-zinc-500">
        {lessons.length === 0
          ? "Content coming"
          : `${nLessons} lesson${nLessons === 1 ? "" : "s"} · ${nPractice} practice set${nPractice === 1 ? "" : "s"}`}
      </div>
    </Link>
  );
}

export default function Home() {
  const exam = chapters.filter((c) => c.track === "exam");
  const background = chapters.filter((c) => c.track === "background");
  const mocks = chapters.filter((c) => c.track === "mock");
  return (
    <div className="space-y-12">
      <section>
        <h1 className="text-3xl font-semibold tracking-tight">Study kit</h1>
        <p className="mt-3 text-zinc-600">
          Work through the four exam chapters in order. Each chapter starts from zero, builds the ideas up,
          shows worked calculations, and ends with practice questions you do on paper and check against a
          full step-by-step solution.
        </p>
        <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 px-4 py-3 text-sm text-amber-900">
          The exam covers both theory and calculation questions, drawn from the slides, the textbook chapters
          and the class exercises.
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Other course chapters</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Sessions 5 to 12: sustainable finance, reporting, ratings, predictive models and the guest lectures. Not listed
          for the individual exam. Skim for context; the four exam chapters below are the priority.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {background.map((c) => <ChapterCard key={c.slug} slug={c.slug} />)}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">On the exam</h2>
        <p className="mt-1 text-sm text-zinc-500">Sessions 8, 11, 12 and 13. Session 14 is revision.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {exam.map((c) => <ChapterCard key={c.slug} slug={c.slug} />)}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold">Mock exams</h2>
        <p className="mt-1 text-sm text-zinc-500">
          Sit these under exam conditions once the four chapters are done. Paper, calculator, formula sheet.
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {mocks.map((c) => <ChapterCard key={c.slug} slug={c.slug} />)}
        </div>
      </section>

    </div>
  );
}
