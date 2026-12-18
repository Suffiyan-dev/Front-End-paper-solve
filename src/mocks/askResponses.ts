// MOCK DATA: every response the page can get from POST /ask, in one place, until the real API is connected.
// The status messages are copied from the FastAPI server. The answers are examples written for the layout;
// their mark scheme references are marked as mock and are not real past papers.
//
// To see a state on purpose, add ?mock=<name> to the page address:
//   answered, diagram, maths, needs_marks, needs_figure, greeting, out_of_scope, unsupported, busy, error, network
// Without it, the mock picks a response from the question, as the server would.
// To switch to the real server, set VITE_USE_MOCK_ASK=false (see src/lib/ask.ts).

import { NetworkError, type AnsweredResponse, type AskRequest, type AskResponse, type MessageResponse } from '../lib/ask';

const EVIDENCE_NOTES = {
  strong: 'Based on closely matching past mark schemes.',
  partial: 'Based partly on past mark schemes. Some of this answer comes from general physics knowledge, so please check it against your notes or your teacher.',
  weak: "No close past-paper match was found. This answer comes from general physics knowledge and may not match the examiner's wording. Please check it with your teacher.",
};

export const MOCK_PHYSICS_SERIES: AnsweredResponse = {
  status: 'answered',
  answer: 'ANSWER:\nR = R₁ + R₂ + R₃\nR = 10 + 20 + 5\nR = 35 Ω\n\nWHAT EARNS THE MARKS:\n- method mark: adding the three resistances, R = R₁ + R₂ + R₃\n- answer mark: 35 Ω, with the unit\n\nCOMMON MISTAKES:\n- Using the parallel rule, 1/R = 1/R₁ + 1/R₂ + 1/R₃, for resistors in series\n- Writing 35 with no unit',
  sections: {
    answer_lines: ['R = R₁ + R₂ + R₃', 'R = 10 + 20 + 5', 'R = 35 Ω'],
    marks_breakdown: ['method mark: adding the three resistances, R = R₁ + R₂ + R₃', 'answer mark: 35 Ω, with the unit'],
    mistakes_source: 'general',
    examiner_quote: '',
    common_mistakes: ['Using the parallel rule, 1/R = 1/R₁ + 1/R₂ + 1/R₃, for resistors in series', 'Writing 35 with no unit: the answer mark needs Ω'],
    diagram: [],
    marks_source: 'official_mark_scheme',
  },
  evidence_strength: 'strong',
  evidence_note: EVIDENCE_NOTES.strong,
  matched_mark_scheme: {
    source: 'MOCK past paper reference',
    question: 'Three resistors are connected in series. Calculate the combined resistance.',
    marking_points: [{ marks: 'C1', answer: 'R = R₁ + R₂ + R₃' }, { marks: 'A1', answer: '35 Ω' }],
  },
  warnings: [],
};

export const MOCK_PHYSICS_DIAGRAM: AnsweredResponse = {
  status: 'answered',
  answer: 'ANSWER:\nConnect the wire in series with a cell, a switch, an ammeter and a variable resistor.\nConnect a voltmeter in parallel across the wire only.\nRecord the current I and the potential difference V for several settings of the variable resistor.\nCalculate R = V / I for each pair of readings and take the average.\n\nWHAT EARNS THE MARKS:\n- ammeter in series with the wire\n- voltmeter in parallel across the wire\n- several readings of V and I\n- R = V / I, averaged\n\nCOMMON MISTAKES:\n- Putting the voltmeter in series with the wire\n- Taking one reading only\n\nDIAGRAM:\n- A single series loop: cell, switch, ammeter, variable resistor, wire\n- The voltmeter across the wire only\n- Label the meters A and V',
  sections: {
    answer_lines: [
      'Connect the wire in series with a cell, a switch, an ammeter and a variable resistor.',
      'Connect a voltmeter in parallel across the wire only.',
      'Record the current I and the potential difference V for several settings of the variable resistor.',
      'Calculate R = V / I for each pair of readings and take the average.',
    ],
    marks_breakdown: ['ammeter in series with the wire', 'voltmeter in parallel across the wire', 'several readings of V and I', 'answer mark: R = V / I, averaged'],
    mistakes_source: 'examiner_reports',
    examiner_quote: '',
    common_mistakes: ['Putting the voltmeter in series with the wire, so it reads the supply, not the wire', 'Taking one reading only: the method mark asks for several and an average'],
    diagram: ['A single series loop: cell, switch, ammeter, variable resistor and the wire', 'The voltmeter joined across the two ends of the wire only', 'Label the meters A and V, and draw the cell with its long line as positive'],
    marks_source: 'official_mark_scheme',
  },
  evidence_strength: 'partial',
  evidence_note: EVIDENCE_NOTES.partial,
  matched_mark_scheme: { source: 'MOCK past paper reference', question: 'Describe how to find the resistance of a wire.', marking_points: [] },
  warnings: [],
};

export const MOCK_MATHS: AnsweredResponse = {
  status: 'answered',
  answer: 'ANSWER:\n2x² − 5x − 3 = 0\n(2x + 1)(x − 3) = 0\nx = −½ or x = 3\n\nWHAT EARNS THE MARKS:\n- method mark: factorising into two brackets, (2x + 1)(x − 3)\n- answer mark: x = −½\n- answer mark: x = 3\n\nCOMMON MISTAKES:\n- Dividing both sides by x and losing a root\n- Sign slips: (2x − 1)(x + 3) expands to 2x² + 5x − 3',
  answer_latex: '2x^2 - 5x - 3 = 0 \\\\ (2x + 1)(x - 3) = 0 \\\\ x = -\\tfrac{1}{2} \\text{ or } x = 3',
  sections: {
    answer_lines: ['2x² − 5x − 3 = 0', '(2x + 1)(x − 3) = 0', 'x = −½  or  x = 3'],
    marks_breakdown: ['method mark: factorising into two brackets, (2x + 1)(x − 3)', 'answer mark: x = −½', 'answer mark: x = 3'],
    mistakes_source: 'general',
    examiner_quote: '',
    common_mistakes: ['Dividing both sides by x and losing a root', 'Sign slips: (2x − 1)(x + 3) expands to 2x² + 5x − 3, not the equation given'],
    diagram: [],
    marks_source: 'model',
  },
  evidence_strength: 'weak',
  evidence_note: "No close past-paper match was found, so this may not match how examiners mark it. Please check the method with your teacher.",
  matched_mark_scheme: null,
  warnings: [],
  paper: '22',
  notice: "Maths answers haven't been fully measured for accuracy yet, and the same question can get a different answer. Please check this against your notes or your teacher.",
};

const MESSAGES: Record<string, MessageResponse> = {
  needs_marks: { status: 'needs_info', message: 'Please tell me how many marks this question is worth.' },
  needs_figure: { status: 'needs_info', message: "This question depends on information I can't see, such as a figure, a table or an earlier part of the question. Please add a description of the figure." },
  greeting: { status: 'greeting', message: "Hi! I'm PaperSolve. Paste a Cambridge O Level Physics question and tell me how many marks it is worth, and I'll show you how to write the answer so the examiner can give full marks." },
  out_of_scope: { status: 'out_of_scope', message: 'I can only help with exam questions. Paste a Cambridge O Level Physics question and its marks to get started.' },
  unsupported: { status: 'unsupported', message: 'PaperSolve currently supports Cambridge O Level Physics and Maths only. Other boards, levels and subjects are coming later.' },
  busy: { status: 'busy', message: 'PaperSolve has reached its usage limit for now. Please try again later.' },
  error: { status: 'error', message: 'Something went wrong. Please try again.' },
};

const ANSWERS: Record<string, AnsweredResponse> = { answered: MOCK_PHYSICS_SERIES, diagram: MOCK_PHYSICS_DIAGRAM, maths: MOCK_MATHS };

/** How long the mock takes to "write" an answer, so the loading state can be seen. */
const DELAY_MS = 2400;

function forced(): string | null {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get('mock');
}

function pick(request: AskRequest): AskResponse | 'network' {
  const name = forced();
  if (name === 'network') return 'network';
  if (name && ANSWERS[name]) return ANSWERS[name];
  if (name && MESSAGES[name]) return MESSAGES[name];

  const q = request.question.trim();
  const subject = (request.subject ?? 'physics').toLowerCase();
  if (/^(hi|hello|hey|salam|assalam|aoa|thanks|thank you)\b/i.test(q)) return MESSAGES.greeting;
  if (!['physics', 'maths', '5054', '4024', ''].includes(subject)) return MESSAGES.unsupported;
  if (/\b(weather|cricket|movie|song|recipe|joke|girlfriend|boyfriend)\b/i.test(q)) return MESSAGES.out_of_scope;
  if (!request.marks && !/\[\s*\d+\s*\]\s*$/.test(q)) return MESSAGES.needs_marks;
  if (/\b(figure|fig\.|graph shown|table shown|diagram shows)\b/i.test(q) && !request.figure_description) return MESSAGES.needs_figure;
  if (subject === 'maths' || subject === '4024') return MOCK_MATHS;
  if (/\b(describe|draw|circuit|experiment|diagram)\b/i.test(q)) return MOCK_PHYSICS_DIAGRAM;
  return MOCK_PHYSICS_SERIES;
}

export function mockAsk(request: AskRequest, signal?: AbortSignal): Promise<AskResponse> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const result = pick(request);
      if (result === 'network') reject(new NetworkError());
      else resolve(structuredClone(result));
    }, DELAY_MS);
    signal?.addEventListener('abort', () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    });
  });
}
