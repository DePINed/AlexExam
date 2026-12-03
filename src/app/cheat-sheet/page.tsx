import fs from "node:fs";
import path from "node:path";
import Link from "next/link";
import Markdown from "@/components/Markdown";
import PrintButton from "@/components/PrintButton";

export const metadata = { title: "Exam-day summary · Alex Exam Prep" };

export default function CheatSheet() {
  const body = fs.readFileSync(path.join(process.cwd(), "content", "cheat-sheet.md"), "utf8");
  return (
    <div className="cheat">
      <div className="no-print flex items-center justify-between gap-4">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-800">← Home</Link>
        <PrintButton />
      </div>
      <div className="mt-4">
        <Markdown source={body} />
      </div>
    </div>
  );
}
