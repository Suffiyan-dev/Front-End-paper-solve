// What the answer card shows, from either shape of answer the API sends.
// Physics, Chemistry and Computer Science send sections.answer_lines. Maths sends sections.working and
// sections.final_answer instead, in raw notation (2x^2, 3 * x); its `answer` text has the same lines in
// readable form (2x², 3 × x), so those are used when they line up one for one.

import type { AnsweredResponse } from './ask';

export interface AnswerView {
  answerLines: string[];
  marksBreakdown: string[];
  commonMistakes: string[];
  diagram: string[];
}

/** The lines under a heading of the plain answer, up to the next blank line. */
function block(text: string, heading: string): string[] | null {
  const lines = text.split('\n');
  const start = lines.findIndex((l) => l.trim().toUpperCase().startsWith(heading));
  if (start < 0) return null;
  const out: string[] = [];
  for (const line of lines.slice(start + 1)) {
    if (!line.trim()) break;
    out.push(line.trim());
  }
  return out;
}

const bullets = (lines: string[] | null) => lines?.filter((l) => l.startsWith('- ')).map((l) => l.slice(2)) ?? null;

/** The readable lines when there is one for each raw line, else the raw ones. */
const readable = (raw: string[], pretty: string[] | null) => (pretty && pretty.length === raw.length ? pretty : raw);

export function answerView(response: AnsweredResponse): AnswerView {
  const s = response.sections ?? ({} as AnsweredResponse['sections']);
  const text = response.answer ?? '';
  const marksBreakdown = readable(s.marks_breakdown ?? [], bullets(block(text, 'WHAT EARNS THE MARKS')));
  const commonMistakes = readable(s.common_mistakes ?? [], bullets(block(text, 'COMMON MISTAKES')));
  const diagram = readable(s.diagram ?? [], block(text, 'DIAGRAM'));

  if (s.answer_lines) return { answerLines: s.answer_lines, marksBreakdown, commonMistakes, diagram };

  // Maths: the working, then the final answer
  const working = readable(s.working ?? [], block(text, 'WORKING'));
  const final = s.final_answer ? readable([s.final_answer], block(text, 'FINAL ANSWER'))[0] : null;
  return {
    answerLines: final ? [...working, `Final answer: ${final}`] : working,
    marksBreakdown,
    commonMistakes,
    diagram,
  };
}
