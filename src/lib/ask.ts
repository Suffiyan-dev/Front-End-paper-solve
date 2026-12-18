// POST /ask: what the page sends and what the PaperSolve API answers.
// The shapes mirror the FastAPI server (src/api.py and the answer paths), so swapping the mock for the
// real call changes nothing above this file. While VITE_USE_MOCK_ASK is not "false", answers come from
// src/mocks/askResponses.ts.

import { API_URL } from './subjects';
import { mockAsk } from '../mocks/askResponses';

export interface AskRequest {
  question: string;                       // 1 to 3000 characters
  marks?: number | null;                  // 1 to 30
  figure_description?: string | null;     // up to 1500 characters
  board?: string | null;                  // empty means Cambridge
  level?: string | null;                  // empty means O Level
  subject?: string | null;                // a slug, code or name from GET /subjects
  paper?: string | null;                  // for a subject with uses_paper, such as "12"
}

export interface AnswerSections {
  answer_lines?: string[];                // Physics, Chemistry, Computer Science
  working?: string[];                     // Maths, in place of answer_lines, then final_answer
  final_answer?: string;
  rounding?: string;                      // Maths: "exact", "3sf", ...
  marks_breakdown: string[];              // "method mark: …", "answer mark: …", "… [2 marks]"
  mistakes_source: 'examiner_reports' | 'general';
  examiner_quote: string;
  common_mistakes: string[];
  diagram: string[];                      // empty unless the question needs a diagram
  marks_source: 'official_mark_scheme' | 'model';
}

export interface MatchedMarkScheme {
  source: string;                         // the past paper it matched
  question: string;
  marking_points: { marks: string; answer: string }[];
}

export type EvidenceStrength = 'strong' | 'partial' | 'weak';

export interface AnsweredResponse {
  status: 'answered';
  answer: string;                         // the whole answer as plain text, ready to copy
  answer_latex?: string;                  // Maths only
  sections: AnswerSections;
  evidence_strength: EvidenceStrength;
  evidence_note: string;
  matched_mark_scheme: MatchedMarkScheme | null;
  warnings: string[];
  triage?: Record<string, unknown>;
  evidence?: { id: string; distance: number }[];
  paper?: string | null;                  // Maths only
  notice?: string;                        // a subject still being measured
}

export type MessageStatus = 'needs_info' | 'greeting' | 'out_of_scope' | 'unsupported' | 'busy' | 'error';

export interface MessageResponse {
  status: MessageStatus;
  message: string;
  triage?: Record<string, unknown>;
}

export type AskResponse = AnsweredResponse | MessageResponse;

/** The page could not reach the server at all: offline, or the API is down. Not a server status. */
export class NetworkError extends Error {
  constructor() {
    super('Could not reach PaperSolve');
    this.name = 'NetworkError';
  }
}

const USE_MOCK = import.meta.env.VITE_USE_MOCK_ASK !== 'false';

export async function ask(request: AskRequest, signal?: AbortSignal): Promise<AskResponse> {
  if (USE_MOCK) return mockAsk(request, signal);

  let response: Response;
  try {
    response = await fetch(`${API_URL}/ask`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
      signal,
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new NetworkError();
  }
  if (!response.ok) {
    // 422 is FastAPI rejecting the fields (an empty question, marks over 30): say so plainly.
    const message = response.status === 422
      ? 'The question or the marks could not be read. Check the question is not empty and the marks are between 1 and 30.'
      : 'Something went wrong. Please try again.';
    return { status: 'error', message };
  }
  return (await response.json()) as AskResponse;
}

/** The kind of detail a needs_info answer asks for, read from its message. */
export function missingDetail(message: string): 'marks' | 'figure' | 'retype' {
  if (/how many marks/i.test(message)) return 'marks';
  if (/figure|table|diagram|earlier part|information I can't see/i.test(message)) return 'figure';
  return 'retype';
}

/** One marking point, split into its kind and its mark count, from a marks_breakdown line. */
export function parseMarkingPoint(line: string): { kind: 'method' | 'answer' | 'point'; text: string; marks: number } {
  let text = line.trim();
  let kind: 'method' | 'answer' | 'point' = 'point';
  const prefix = /^(method|answer) mark:\s*/i.exec(text);
  if (prefix) {
    kind = prefix[1].toLowerCase() as 'method' | 'answer';
    text = text.slice(prefix[0].length);
  }
  let marks = 1;
  const count = /\s*\[(\d+) marks?\]\s*$/i.exec(text);
  if (count) {
    marks = Number(count[1]);
    text = text.slice(0, count.index);
  }
  return { kind, text, marks };
}
