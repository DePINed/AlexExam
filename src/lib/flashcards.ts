import fs from "node:fs";
import path from "node:path";
import { chapterDir, chapters, getLessons, type Chapter } from "./content";

export type Card = {
  id: string;
  chapter: string;
  kind: "term" | "formula";
  front: string; // plain text
  back: string; // plain text for terms; markdown (with KaTeX) for formulas
  hint?: string; // formula name, when the table has one
};
export type Deck = { chapter: string; label: string; title: string; cards: Card[] };

/** Markdown/LaTeX to readable plain text for a card front or a term definition. */
export function plain(s: string): string {
  return s
    .replace(/\$([^$]+)\$/g, (_, m: string) =>
      m
        .replace(/\\(?:mathrm|text|textbf|textit|mathbf)\{([^}]*)\}/g, "$1")
        .replace(/\\(alpha|beta|sigma|rho|mu|Delta)/g, (_m, g: string) => ({ alpha: "α", beta: "β", sigma: "σ", rho: "ρ", mu: "μ", Delta: "Δ" })[g] ?? g)
        .replace(/\\times/g, "×")
        .replace(/\\,|\\;|\\!/g, " ")
        .replace(/\\[a-zA-Z]+/g, "")
        .replace(/[{}]/g, "")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\\\$/g, "$")
    .replace(/\s+/g, " ")
    .trim();
}

function cells(line: string): string[] {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map((c) => c.trim());
}
const isRow = (l: string) => /^\s*\|/.test(l);
const isSep = (l: string) => /^\s*\|?\s*:?-{2,}/.test(l);

function slug(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48) || "card";
}

function parseChapter(c: Chapter): Card[] {
  const lesson = getLessons(c).find((l) => /^07-/.test(l.file));
  if (!lesson) return [];
  const lines = fs.readFileSync(path.join(chapterDir(c), lesson.file), "utf8").split("\n");
  const cards: Card[] = [];
  const ids = new Set<string>();
  const push = (card: Omit<Card, "id">) => {
    if (!card.front || !card.back) return;
    let id = `${c.slug}|${card.kind[0]}|${slug(card.front)}`;
    for (let n = 2; ids.has(id); n++) id = `${c.slug}|${card.kind[0]}|${slug(card.front)}-${n}`;
    ids.add(id);
    cards.push({ id, ...card });
  };

  // 1. Formula tables: any table with a "Formula" column and a "How to remember it" column.
  for (let i = 0; i < lines.length; i++) {
    if (!isRow(lines[i]) || !isRow(lines[i + 1] ?? "") || !isSep(lines[i + 1])) continue;
    const header = cells(lines[i]).map((h) => h.toLowerCase());
    const fi = header.findIndex((h) => h === "formula");
    const hi = header.findIndex((h) => h.startsWith("how to remember"));
    const ni = header.findIndex((h) => h === "name");
    if (fi === -1 || hi === -1) continue;
    for (let j = i + 2; j < lines.length && isRow(lines[j]); j++) {
      const row = cells(lines[j]);
      const formula = row[fi] ?? "", hook = plain(row[hi] ?? "");
      // Skip rows where the hook would be awkward as a prompt: no formula, empty hook, or a hook that is itself a formula.
      if (!formula.includes("$") || hook.length < 8 || /\\(d?frac|sqrt|sum)/.test(row[hi] ?? "")) continue;
      push({ chapter: c.slug, kind: "formula", front: hook, back: formula, hint: ni !== -1 ? plain(row[ni] ?? "") || undefined : undefined });
    }
  }

  // 2. Vocabulary section: table rows `| Term | definition |` or bullets `- **Term**: definition` up to the next `## `.
  const start = lines.findIndex((l) => /^##+\s.*vocabulary/i.test(l));
  if (start !== -1) {
    for (let j = start + 1; j < lines.length && !/^##\s/.test(lines[j]); j++) {
      const l = lines[j];
      if (isRow(l)) {
        if (isSep(l)) continue;
        const row = cells(l);
        if (row.length < 2 || /^term$/i.test(row[0])) continue;
        push({ chapter: c.slug, kind: "term", front: plain(row[0]), back: plain(row.slice(1).join(" ")) });
        continue;
      }
      const m = l.match(/^\s*[-*]\s+\*\*(.+?)\*\*\s*(.*)$/);
      if (m) {
        const back = plain(m[2].replace(/^[\s:]+/, "").replace(/^(\([^)]*\))\s*:\s*/, "$1 "));
        push({ chapter: c.slug, kind: "term", front: plain(m[1]), back });
      }
    }
  }
  return cards;
}

let cache: Deck[] | null = null;
/** One deck per exam chapter, built from lesson 07 (formula and vocabulary sheet). */
export function getDecks(): Deck[] {
  if (cache && process.env.NODE_ENV === "production") return cache;
  cache = chapters
    .filter((c) => c.track === "exam")
    .map((c) => ({ chapter: c.slug, label: c.label, title: c.title, cards: parseChapter(c) }))
    .filter((d) => d.cards.length > 0);
  return cache;
}
