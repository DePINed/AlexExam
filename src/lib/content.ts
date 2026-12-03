import fs from "node:fs";
import path from "node:path";

export type Track = "study" | "exam" | "background" | "mock";

export type Chapter = {
  slug: string;
  track: Track;
  label: string; // e.g. "Chapter 14"
  title: string;
  sessions: string;
  book?: string;
  summary: string;
  problems?: string; // textbook problem numbers set by the module guide
  critical?: string; // critical thinking question numbers
};

export type Lesson = {
  slug: string;
  title: string;
  kind: "lesson" | "practice";
  order: number;
  file: string;
};

const CONTENT_DIR = path.join(process.cwd(), "content");

export const chapters: Chapter[] = [
  {
    slug: "start-here",
    track: "study",
    label: "Start here",
    title: "How to study this week: plan, memory toolkit, exam tactics",
    sessions: "Read first (20 minutes)",
    summary:
      "A day-by-day plan for the week, the memory techniques used throughout the site (and how to use them), and what to do in the exam room so nothing is lost to nerves or time.",
  },
  {
    slug: "formula-sheet-decoded",
    track: "study",
    label: "Formula sheet",
    title: "The formula sheet, decoded",
    sessions: "Read before Chapter 11",
    summary:
      "The official exam formula sheet line by line: what every symbol means, which question each formula answers, and a fast keyword hack to pick the right formula in seconds. Plus a financial-calculator simulator (TI BA II Plus) that shows the button sequence for every calculation type.",
  },
  {
    slug: "partner-quiz",
    track: "study",
    label: "Partner quiz",
    title: "Quiz her: question sheets for a study partner",
    sessions: "15 minutes every evening",
    summary:
      "Twenty read-aloud questions per chapter with what a good answer sounds like, plus a 40-question rapid-fire round for the last two days. No finance knowledge needed to run it.",
  },
  {
    slug: "ch14-raising-equity-capital",
    track: "exam",
    label: "Chapter 14",
    title: "Raising Equity Capital",
    sessions: "Session 8 (Week 4)",
    book: "Berk, DeMarzo & Harford, Fundamentals of Corporate Finance, 6th Global Ed.",
    summary:
      "How private companies raise equity (angels, VCs, funding rounds), how a firm goes public through an IPO, and how listed firms raise more through seasoned equity offerings.",
    critical: "1–11",
    problems: "1, 2, 3, 4, 9, 14, 15, 20, 21, 22, 23, 24, 26",
  },
  {
    slug: "ch15-debt-financing",
    track: "exam",
    label: "Chapter 15",
    title: "Debt Financing",
    sessions: "Session 11 (Week 6)",
    book: "Berk, DeMarzo & Harford, Fundamentals of Corporate Finance, 6th Global Ed.",
    summary:
      "Corporate debt: public bonds vs private debt, seniority and security, bond covenants, and repayment provisions such as call, sinking funds and convertibles.",
    critical: "1–11",
    problems: "1, 2, 3, 4, 5, 11, 13, 14, 15, 16",
  },
  {
    slug: "ch11-risk-and-return",
    track: "exam",
    label: "Chapter 11",
    title: "Risk and Return in Capital Markets",
    sessions: "Session 12 (Week 6)",
    book: "Berk, DeMarzo & Harford, Fundamentals of Corporate Finance, 6th Global Ed.",
    summary:
      "Measuring realized and expected returns, variance and standard deviation, the historical trade-off between risk and return, and why diversification removes firm-specific risk.",
    critical: "1–13",
    problems: "1–7, 9, 12, 13, 14, 15, 16, 18, 25",
  },
  {
    slug: "ch12-systematic-risk-capm",
    track: "exam",
    label: "Chapter 12",
    title: "Systematic Risk and the Equity Risk Premium",
    sessions: "Session 13 (Week 7)",
    book: "Berk, DeMarzo & Harford, Fundamentals of Corporate Finance, 6th Global Ed.",
    summary:
      "Portfolio expected return and volatility, correlation, beta as the measure of systematic risk, and the Capital Asset Pricing Model for the cost of equity.",
    critical: "1–6",
    problems: "1–11, 15, 20, 21, 24, 25",
  },
  {
    slug: "mock-exams",
    track: "mock",
    label: "Mock exams",
    title: "Full practice exams",
    sessions: "Sessions 8, 11, 12, 13 and 14",
    summary:
      "Three complete practice exams in the format of the real one: theory and calculation questions across all four exam chapters, with full solutions after each question.",
  },
  {
    slug: "sustainable-finance",
    track: "background",
    label: "Sessions 5–6",
    title: "Sustainable Finance, ESG and Reporting Frameworks",
    sessions: "Sessions 5.1, 5.2, 6 (Week 3)",
    summary:
      "What sustainable finance is, ESG, creating shared value, GRI and Integrated Reporting, and the EU rules: CSRD, ESRS, SFDR and CSDDD.",
  },
  {
    slug: "sustainability-ratings-growth",
    track: "background",
    label: "Session 9",
    title: "Sustainability Ratings and Sustainable Growth",
    sessions: "Session 9 (Week 6)",
    summary:
      "ESG rating agencies (MSCI, Sustainalytics, Refinitiv, FTSE Russell, Bloomberg), data problems for investors, and innovation-driven sustainable growth.",
  },
  {
    slug: "predictive-models",
    track: "background",
    label: "Session 10",
    title: "Predictive Models and Financial Metrics",
    sessions: "Session 10",
    summary:
      "Financial statement analysis, Altman Z-score failure prediction, internal and sustainable growth rates, and company valuation basics.",
  },
  {
    slug: "sustainable-investment-strategies",
    track: "background",
    label: "Session 11",
    title: "Sustainable Investment Strategies",
    sessions: "Session 11 (Week 7)",
    summary:
      "The seven sustainable investing approaches (exclusion, best-in-class, ESG integration, engagement, thematic, impact, norms-based), green bonds, and how institutional investors apply them.",
  },
  {
    slug: "guest-lectures-and-readings",
    track: "background",
    label: "Session 12 and readings",
    title: "Guest Lectures and Extra Readings",
    sessions: "Session 12 (Week 7) and course readings",
    summary:
      "ABN AMRO and ASN Impact Investors guest lectures, risk management (ACT chapter 17), and the background reports: RepTrak, WEF, McKinsey and the S&P Sustainability Yearbook.",
  },
];

export function getChapter(slug: string): Chapter | undefined {
  return chapters.find((c) => c.slug === slug);
}

export function chapterDir(chapter: Chapter): string {
  return path.join(CONTENT_DIR, chapter.track, chapter.slug);
}

/** Lessons are markdown files named `NN-slug.md`; the first `# ` line is the title. */
export function getLessons(chapter: Chapter): Lesson[] {
  const dir = chapterDir(chapter);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((file) => {
      const m = file.match(/^(\d+)-(.+)\.md$/);
      const order = m ? Number(m[1]) : 0;
      const slug = m ? m[2] : file.replace(/\.md$/, "");
      const text = fs.readFileSync(path.join(dir, file), "utf8");
      const h1 = text.match(/^#\s+(.+)$/m);
      return {
        slug,
        order,
        file,
        title: h1 ? h1[1].trim() : slug,
        kind: /practice|mock/i.test(slug) ? "practice" : "lesson",
      };
    });
}

export function getLesson(chapter: Chapter, lessonSlug: string) {
  const lessons = getLessons(chapter);
  const idx = lessons.findIndex((l) => l.slug === lessonSlug);
  if (idx === -1) return null;
  const lesson = lessons[idx];
  const body = fs.readFileSync(path.join(chapterDir(chapter), lesson.file), "utf8");
  return {
    lesson,
    body,
    prev: idx > 0 ? lessons[idx - 1] : null,
    next: idx < lessons.length - 1 ? lessons[idx + 1] : null,
  };
}
