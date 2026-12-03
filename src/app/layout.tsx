import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Alex Exam Prep",
  description: "Corporate finance exam study kit: chapters 11, 12, 14 and 15",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <header className="border-b border-zinc-200 bg-white/80 backdrop-blur sticky top-0 z-10">
          <div className="mx-auto max-w-3xl px-5 py-3 flex items-center justify-between">
            <Link href="/" className="font-semibold tracking-tight">Alex Exam Prep</Link>
            <span className="text-sm text-zinc-500">Corporate Finance · Individual Exam 60%</span>
          </div>
        </header>
        <main className="mx-auto w-full max-w-3xl px-5 py-8 flex-1">{children}</main>
      </body>
    </html>
  );
}
