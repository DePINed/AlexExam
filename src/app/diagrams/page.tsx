import Link from "next/link";
import Markdown from "@/components/Markdown";
import { diagramNames } from "@/components/diagramNames";

type Name = (typeof diagramNames)[number];

const GROUPS: { title: string; href: string; names: Name[] }[] = [
  { title: "Study tools: the formula sheet, decoded", href: "/chapters/formula-sheet-decoded", names: ["symbol-decoder", "formula-finder", "question-map", "financial-calculator"] },
  { title: "Chapter 11 · Risk and Return in Capital Markets", href: "/chapters/ch11-risk-and-return", names: ["growth-of-100", "return-decomposition", "distribution", "variance-steps", "risk-return-history", "insurance-risk", "news-and-returns", "diversification", "volatility-vs-return"] },
  { title: "Chapter 12 · Systematic Risk and the Equity Risk Premium", href: "/chapters/ch12-systematic-risk-capm", names: ["portfolio-weights", "two-stock", "correlation-scatter", "beta", "portfolio-beta", "capm-builder", "sml", "alpha-on-sml"] },
  { title: "Chapter 14 · Raising Equity Capital", href: "/chapters/ch14-raising-equity-capital", names: ["financing-lifecycle", "funding-rounds", "dilution", "ipo-timeline", "ipo-methods", "underpricing-pop", "winners-curse", "ipo-puzzles", "seo-types", "rights-issue"] },
  { title: "Chapter 15 · Debt Financing", href: "/chapters/ch15-debt-financing", names: ["debt-map", "bond-cashflows", "premium-par-discount", "bond-price-yield", "callable-bond", "seniority", "covenant-tradeoff", "sinking-fund", "convertible", "bond-markets"] },
];

export default function DiagramsPage() {
  const grouped = new Set(GROUPS.flatMap((g) => g.names));
  const rest = diagramNames.filter((n) => !grouped.has(n));
  return (
    <div>
      <h1 className="text-2xl font-semibold">All diagrams</h1>
      <p className="mt-2 text-sm text-zinc-500">
        Every interactive figure used in the lessons, grouped by chapter. Move the sliders, then sketch the picture from memory with the axes labelled.
      </p>
      <ul className="mt-4 flex flex-wrap gap-2 text-sm">
        {GROUPS.map((g) => (
          <li key={g.title}><a href={`#${g.href.split("/").pop()}`} className="rounded-full border border-zinc-300 px-3 py-1 hover:border-zinc-500">{g.title.split(" · ")[0].replace("Study tools: ", "")}</a></li>
        ))}
      </ul>
      {GROUPS.map((g) => (
        <section key={g.title} id={g.href.split("/").pop()} className="mt-12">
          <div className="flex items-baseline justify-between gap-4 border-b border-zinc-200 pb-2">
            <h2 className="text-xl font-semibold">{g.title}</h2>
            <Link href={g.href} className="text-sm text-zinc-500 hover:text-zinc-900 whitespace-nowrap">Open chapter →</Link>
          </div>
          <Markdown source={g.names.map((n) => `<div data-diagram="${n}"></div>\n`).join("\n")} />
        </section>
      ))}
      {rest.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">Other</h2>
          <Markdown source={rest.map((n) => `<div data-diagram="${n}"></div>\n`).join("\n")} />
        </section>
      )}
    </div>
  );
}
