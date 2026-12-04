import { createStore, useStore } from "./study-store";

/**
 * Study progress kept in this browser: which pages are finished, the bookmarks, and the last page opened.
 *
 *   alexexam:done       { "<chapter>/<lesson>": finishedAt }
 *   alexexam:bookmarks  Bookmark[] (newest first)
 *   alexexam:last       the last lesson page opened
 */

/** A page reference, as the server lists them (lib/progress-data.ts). */
export type PageRef = { key: string; href: string; title: string; kind: "lesson" | "practice" };
export type Group = { slug: string; label: string; title: string; track: "study" | "exam" | "background" | "mock"; href: string; pages: PageRef[] };

export type Bookmark = {
  /** path + "#" + section id ("" = the whole page) */
  id: string;
  path: string;
  section?: string;
  title: string;
  sectionTitle?: string;
  chapter?: string;
  note?: string;
  at: number;
};

export type LastVisit = { key: string; path: string; title: string; chapter?: string; at: number };

const EMPTY_DONE: Record<string, number> = {};
const EMPTY_MARKS: Bookmark[] = [];

export const doneStore = createStore<Record<string, number>>("alexexam:done", EMPTY_DONE);
export const bookmarkStore = createStore<Bookmark[]>("alexexam:bookmarks", EMPTY_MARKS);
export const lastStore = createStore<LastVisit | null>("alexexam:last", null);

export const useDone = () => useStore(doneStore);
export const useBookmarks = () => useStore(bookmarkStore);
export const useLast = () => useStore(lastStore);

export function setDone(key: string, on: boolean) {
  const next = { ...doneStore.read() };
  if (on) next[key] = Date.now();
  else delete next[key];
  doneStore.write(next);
}

export const bookmarkId = (path: string, section?: string) => `${path}#${section ?? ""}`;
export const bookmarkHref = (b: Pick<Bookmark, "path" | "section">) => (b.section ? `${b.path}#${b.section}` : b.path);

export function toggleBookmark(b: Omit<Bookmark, "id" | "at">) {
  const id = bookmarkId(b.path, b.section);
  const list = bookmarkStore.read();
  if (list.some((x) => x.id === id)) bookmarkStore.write(list.filter((x) => x.id !== id));
  else bookmarkStore.write([{ ...b, id, at: Date.now() }, ...list]);
}

export function removeBookmark(id: string) {
  bookmarkStore.write(bookmarkStore.read().filter((x) => x.id !== id));
}

export function setBookmarkNote(id: string, note: string) {
  bookmarkStore.write(bookmarkStore.read().map((x) => (x.id === id ? { ...x, note } : x)));
}

export function noteVisit(v: Omit<LastVisit, "at">) {
  const cur = lastStore.read();
  if (cur && cur.key === v.key && Date.now() - cur.at < 60_000) return;
  lastStore.write({ ...v, at: Date.now() });
}

export function resetProgress() {
  doneStore.write({});
}

/** How many of `pages` are finished. */
export const countDone = (done: Record<string, number>, pages: PageRef[]) => pages.reduce((n, p) => n + (done[p.key] ? 1 : 0), 0);

/** The first unfinished page, walking the groups in `order`. */
export function nextUp(groups: Group[], order: string[], done: Record<string, number>): { page: PageRef; group: Group } | null {
  for (const slug of order) {
    const g = groups.find((x) => x.slug === slug);
    const page = g?.pages.find((p) => !done[p.key]);
    if (g && page) return { page, group: g };
  }
  return null;
}
