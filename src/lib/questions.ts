/**
 * Server-side markdown pass for practice questions.
 *
 * Inside every `<div class="question">` block:
 *  - consecutive option lines (`A) …`, `B) …`, uppercase) become one markdown list, each item `- **A)** …`;
 *  - lowercase sub-parts of a problem (`a) …`, `b) …`) each get their own line (hard break), not a list;
 *  - "True or false" questions without options get a `- **True**` / `- **False**` list;
 *  - if the solution text (right after `</summary>`) states the answer, the list is wrapped in
 *    `<div data-mcq="B" data-qid="3">` so the client can grade a click.
 */
const OPT = /^\s*([A-E])[).]\s+(.*)$/;
const SUBPART = /^\s*[a-e][).]\s+/;

export function parseAnswer(text: string): string | null {
  const t = text.trim();
  const m = t.match(/^\**\s*(?:(?:correct\s+)?answer\s*:?\s*)?\**\s*(?:\(?([A-E])\)?(?=[\s.):*]|$)|(true|false)\b)/i);
  if (!m) return null;
  return (m[1] ?? m[2]).toUpperCase();
}

function answerAfter(lines: string[], from: number): string | null {
  for (let j = from; j < Math.min(lines.length, from + 120); j++) {
    if (j > from && lines[j].startsWith('<div class="question">')) return null;
    const idx = lines[j].indexOf("</summary>");
    if (idx !== -1) {
      let text = lines[j].slice(idx + "</summary>".length);
      for (let k = j + 1; k < lines.length && text.trim().length < 4; k++) text += " " + lines[k];
      return parseAnswer(text);
    }
  }
  return null;
}

export function prepareQuestions(src: string): string {
  const lines = src.split("\n");
  const out: string[] = [];
  let qid = 0;
  let inQuestion = false, questionHasOptions = false, questionIsTF = false, questionStart = -1;
  const pushBlank = () => { if (out.length && out[out.length - 1].trim() !== "") out.push(""); };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (line.startsWith('<div class="question">')) {
      inQuestion = true; questionHasOptions = false; questionIsTF = false; questionStart = i;
      out.push(line); continue;
    }
    if (inQuestion && !questionHasOptions && /true or false/i.test(line) && !line.includes("<details")) questionIsTF = true;

    // Option run
    if (OPT.test(line)) {
      const start = i; let end = i;
      while (end + 1 < lines.length && OPT.test(lines[end + 1])) end++;
      const answer = inQuestion ? answerAfter(lines, end + 1) : null;
      pushBlank();
      if (answer) { qid++; out.push(`<div data-mcq="${answer}" data-qid="${qid}">`, ""); }
      for (let k = start; k <= end; k++) {
        const m = lines[k].match(OPT)!;
        out.push(`- **${m[1].toUpperCase()})** ${m[2]}`);
      }
      if (answer) out.push("", "</div>");
      out.push("");
      questionHasOptions = true;
      i = end; continue;
    }

    // True/false question with no options: add them just before the solution
    if (inQuestion && questionIsTF && !questionHasOptions && line.includes("<details")) {
      const answer = answerAfter(lines, i);
      if (answer === "TRUE" || answer === "FALSE") {
        qid++; pushBlank();
        out.push(`<div data-mcq="${answer}" data-qid="${qid}">`, "", "- **True**", "- **False**", "", "</div>", "");
      }
      questionHasOptions = true;
    }

    // Sub-parts a), b), c): keep each on its own line
    if (SUBPART.test(line) && out.length && out[out.length - 1].trim() !== "" && !out[out.length - 1].endsWith("  ")) {
      out[out.length - 1] += "  ";
    }

    if (inQuestion && line.startsWith("</div>") && i > questionStart) {
      // closing tag of the question block (solutions' <details> never start a line with </div>)
      inQuestion = false;
    }
    out.push(line);
  }
  return out.join("\n");
}
