import type { ReactNode } from "react";
import Markdown from "@/components/Markdown";
import { getDecks } from "@/lib/flashcards";
import FlashcardsClient from "./FlashcardsClient";

export const metadata = { title: "Flashcards · Alex Exam Prep" };

export default function FlashcardsPage() {
  const decks = getDecks();
  // Formula backs are markdown with KaTeX: render them here on the server and hand the nodes to the client.
  const backs: Record<string, ReactNode> = {};
  for (const d of decks) for (const c of d.cards) if (c.kind === "formula") backs[c.id] = <Markdown source={c.back} />;
  return <FlashcardsClient decks={decks} backs={backs} />;
}
