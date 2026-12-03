import { chapters, getLessons } from "@/lib/content";
import ReviewClient, { type ChapterInfo } from "./ReviewClient";

export const metadata = { title: "My misses · Alex Exam Prep" };

export default function ReviewPage() {
  const info: ChapterInfo[] = chapters.map((c) => ({
    slug: c.slug,
    label: c.label,
    title: c.title,
    lessons: getLessons(c).map((l) => ({ slug: l.slug, title: l.title })),
  }));
  return <ReviewClient chapters={info} />;
}
