import Markdown from "@/components/Markdown";
import { diagramNames } from "@/components/diagramNames";

export default function DiagramsPage() {
  const md = diagramNames.map((n) => `## ${n}\n\n<div data-diagram="${n}"></div>\n`).join("\n");
  return (
    <div>
      <h1 className="text-2xl font-semibold">All diagrams</h1>
      <p className="mt-2 text-sm text-zinc-500">Gallery of every interactive figure used in the lessons.</p>
      <div className="mt-6"><Markdown source={md} /></div>
    </div>
  );
}
