import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";
import { ProgressLink } from "@/components/progress/Progress";
import { examKeys } from "@/lib/progress-data";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alex Exam Prep ❤️",
  description: "Corporate finance exam study kit: chapters 11, 12, 14 and 15",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200 bg-white/80 backdrop-blur sticky top-0 z-10">
          <div className="mx-auto max-w-3xl px-4 sm:px-5 py-3 flex items-center justify-between gap-3">
            <Link href="/" className="font-semibold tracking-tight whitespace-nowrap">Alex Exam Prep ❤️</Link>
            <nav className="flex items-center gap-2.5 sm:gap-3 text-xs sm:text-sm whitespace-nowrap">
              <Link href="/diagrams" className="hidden text-zinc-500 hover:text-zinc-900 sm:inline">Diagrams</Link>
              <ProgressLink keys={examKeys()} />
              <Link href="/review" className="hidden text-zinc-500 hover:text-zinc-900 sm:inline"><span className="sm:hidden">Misses</span><span className="hidden sm:inline">My misses</span></Link>
              <Link href="/flashcards" className="text-zinc-500 hover:text-zinc-900"><span className="sm:hidden">Cards</span><span className="hidden sm:inline">Flashcards</span></Link>
              <Link href="/cheat-sheet" className="rounded-md bg-zinc-900 px-2.5 py-1 font-medium text-white hover:bg-zinc-700"><span className="sm:hidden">Summary</span><span className="hidden sm:inline">Exam-day summary</span></Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl min-w-0 px-4 sm:px-5 py-8 flex-1">{children}</main>
      </body>
    </html>
  );
}
