import { chapters, getLessons } from "./content";
import type { Group } from "./progress";

/**
 * Every page of the site, grouped by chapter, for the progress views (server side: reads the content folder).
 * The order pages are suggested in follows the seven-day plan: start here, then chapters 11, 12, 14, 15, then the mocks.
 */
export function progressGroups(): Group[] {
  return chapters.map((c) => ({
    slug: c.slug,
    label: c.label,
    title: c.title,
    track: c.track,
    href: `/chapters/${c.slug}`,
    pages: getLessons(c).map((l) => ({
      key: `${c.slug}/${l.slug}`,
      href: `/chapters/${c.slug}/${l.slug}`,
      title: l.title,
      kind: l.kind,
    })),
  }));
}

export const STUDY_ORDER = [
  "start-here",
  "formula-sheet-decoded",
  "ch11-risk-and-return",
  "ch12-systematic-risk-capm",
  "ch14-raising-equity-capital",
  "ch15-debt-financing",
  "mock-exams",
];

/** The pages that count towards "exam progress": the four exam chapters and the mocks. */
export function examKeys(groups: Group[] = progressGroups()): string[] {
  return groups.filter((g) => g.track === "exam" || g.track === "mock").flatMap((g) => g.pages.map((p) => p.key));
}
