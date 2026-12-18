// Marks a question can carry. O Level questions are split into parts well before 20 marks.
export const MARKS_MIN = 1;
export const MARKS_MAX = 20;

/** The numbers printed under the marks slider. */
export const MARKS_LABELS = [1, 5, 10, 15, 20];

/** One-tap answers when the server asks how many marks a question is worth. */
export const MARKS_COMMON = [1, 2, 3, 4, 5, 6, 8, 10];

/** The marks a question gives itself at its end, like "[3]", if they are in range. */
export function marksInText(text: string): number | null {
  const m = /\[\s*(\d{1,2})\s*(?:marks?)?\s*\]\s*$/i.exec(text);
  if (!m) return null;
  const n = Number(m[1]);
  return n >= MARKS_MIN && n <= MARKS_MAX ? n : null;
}
