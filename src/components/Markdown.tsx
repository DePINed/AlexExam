import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeRaw from "rehype-raw";
import rehypeSlug from "rehype-slug";
import Diagram from "./Diagram";
import Generator from "./Generator";
import { Mcq } from "./Practice";
import { SectionBookmark } from "./progress/Progress";
import { prepareQuestions } from "@/lib/questions";

type HNode = { type: string; value?: string; tagName?: string; properties?: Record<string, unknown>; children?: HNode[] };
/** A heading's plain text; a formula in it is given as its TeX source. */
function hastText(n?: HNode): string {
  if (!n) return "";
  if (n.type === "text") return n.value ?? "";
  const cls = n.properties?.className;
  const classes = Array.isArray(cls) ? cls.map(String) : typeof cls === "string" ? cls.split(" ") : [];
  if (classes.includes("katex")) {
    const find = (x: HNode): string | null => (x.tagName === "annotation" ? hastText({ type: "root", children: x.children }) : (x.children ?? []).map(find).find((t) => t !== null) ?? null);
    return find(n) ?? "";
  }
  return (n.children ?? []).map(hastText).join("");
}

const components: Components = {
  h2: ({ node, children, className, ...rest }) => {
    const id = (rest as { id?: string }).id;
    return (
      <h2 className={["group", className].filter(Boolean).join(" ")} {...rest}>
        {children}
        {id ? <SectionBookmark id={id} label={hastText(node as unknown as HNode).replace(/\s+/g, " ").trim()} /> : null}
      </h2>
    );
  },
  div: (props) => {
    const { node, ...rest } = props;
    void node;
    const r = rest as Record<string, unknown>;
    const name = r["data-diagram"];
    if (typeof name === "string") return <Diagram name={name} />;
    const gen = r["data-generator"];
    if (typeof gen === "string") return <Generator name={gen} />;
    const answer = r["data-mcq"];
    if (typeof answer === "string") return <Mcq answer={answer} qid={String(r["data-qid"])}>{rest.children}</Mcq>;
    return <div {...rest} />;
  },
};

/**
 * remark-math ends an inline formula at the first `$`, even when it is written as `\$`.
 * Authors write `\$` for a literal dollar sign inside math, so swap it for `\text{\textdollar}` (KaTeX only knows \textdollar in text mode)
 * while inside a math span and leave it alone (a normal markdown escape) outside one.
 * Code fences and inline code are skipped.
 */
export function protectDollars(src: string): string {
  let out = "", i = 0, inMath = false, display = false, inCode = false, inFence = false;
  while (i < src.length) {
    const ch = src[i], next = src[i + 1];
    if (!inMath && src.startsWith("```", i) && (i === 0 || src[i - 1] === "\n")) { inFence = !inFence; out += "```"; i += 3; continue; }
    if (inFence) { out += ch; i++; continue; }
    if (!inMath && ch === "`") { inCode = !inCode; out += ch; i++; continue; }
    if (inCode) { out += ch; i++; continue; }
    if (inMath && ch === "€") { out += "\\text{€}"; i++; continue; }
    if (ch === "\\" && next === "$") { out += inMath ? "\\text{\\textdollar}" : "\\$"; i += 2; continue; }
    if (ch === "\\" && next !== undefined) { out += ch + next; i += 2; continue; }
    if (ch === "$") {
      if (!inMath) {
        if (next === "$") { display = true; inMath = true; out += "$$"; i += 2; continue; }
        // Would this `$` open a formula, or is it a currency sign in prose?
        const lineEnd = src.indexOf("\n", i + 1);
        const limit = lineEnd === -1 ? src.length : lineEnd;
        let j = i + 1;
        while (j < limit && !(src[j] === "$" && src[j - 1] !== "\\")) j++;
        const span = src.slice(i + 1, j);
        const closes = j < limit;
        // Math if the span carries TeX syntax or brackets, has no whitespace at all (`$x$`), is a
        // list of numbers (`$-10, 0, +10$`), or reads as operands joined by operators (`$1 + y$`,
        // `$R - E[R]$`). Prose like "$5 and then $10" or "$5 - $10" matches none of these.
        const looksLikeMath = closes && span.length > 0 && (
          /[\\{}=^_+<>\[\]]/.test(span) || !/\s/.test(span) ||
          /^\s*[-+]?[\d.,]+(\s*,\s*[-+]?[\d.,]+)+\s*$/.test(span) ||
          /^[A-Za-z0-9_().]+(\s[-+*/×]\s[A-Za-z0-9_().]+)+$/.test(span));
        if (!looksLikeMath) { out += "\\$"; i++; continue; }
        display = false; inMath = true; out += "$"; i++; continue;
      }
      if (display) { if (next === "$") { inMath = false; out += "$$"; i += 2; continue; } out += ch; i++; continue; }
      inMath = false; out += ch; i++; continue;
    }
    out += ch; i++;
  }
  return out;
}

export default function Markdown({ source }: { source: string }) {
  return (
    <div className="prose">
      <ReactMarkdown remarkPlugins={[remarkGfm, remarkMath]} rehypePlugins={[rehypeRaw, rehypeSlug, [rehypeKatex, { strict: false }]]} components={components}>
        {prepareQuestions(protectDollars(source))}
      </ReactMarkdown>
    </div>
  );
}
