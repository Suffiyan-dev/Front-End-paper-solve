import React, { useId, useState } from 'react';
import { AlertCircle, BookX, Clock3, Hand, HelpCircle, PencilLine, WifiOff } from 'lucide-react';
import { missingDetail, type AskRequest, type MessageStatus } from '../../lib/ask';
import { useSubjects } from '../../hooks/useSubjects';
import { MARKS_COMMON, MARKS_MAX, MARKS_MIN } from '../../constants/exam';
import { Button } from '../ui/Button';
import { cn } from '../../lib/utils';

export type StatusKind = MessageStatus | 'network';

interface StatusCardProps {
  kind: StatusKind;
  message: string;
  onRetry: () => void;
  /** Sends the same question again with something added: marks, a figure, another subject. */
  onResend: (patch: Partial<AskRequest>) => void;
  /** Puts the question back in the box so the student can change it. */
  onEditQuestion: () => void;
  onExample: (question: string) => void;
}

const EXAMPLES = [
  'State what is meant by weight. [1]',
  'A car travels 120 m in 8.0 s. Calculate its average speed. [2]',
  'Solve 2x² − 5x − 3 = 0. [3]',
];

const HEAD: Record<StatusKind, { title: string; icon: React.ElementType; tone: 'you' | 'quiet' | 'bad' }> = {
  needs_info: { title: 'One more detail and it can be marked', icon: PencilLine, tone: 'you' },
  greeting: { title: 'Paste a question to begin', icon: Hand, tone: 'quiet' },
  out_of_scope: { title: "This doesn't look like an exam question", icon: HelpCircle, tone: 'quiet' },
  unsupported: { title: "That subject isn't ready yet", icon: BookX, tone: 'quiet' },
  busy: { title: 'PaperSolve has reached its limit for now', icon: Clock3, tone: 'quiet' },
  error: { title: "That answer didn't finish", icon: AlertCircle, tone: 'bad' },
  network: { title: "Can't reach PaperSolve", icon: WifiOff, tone: 'bad' },
};

/** A kind, specific card for every reply that isn't an answer, each with the one thing to do next. */
const StatusCard: React.FC<StatusCardProps> = ({ kind, message, onRetry, onResend, onEditQuestion, onExample }) => {
  const head = HEAD[kind];
  const Icon = head.icon;
  const detail = kind === 'needs_info' ? missingDetail(message) : null;
  const [figure, setFigure] = useState('');
  const figureId = useId();
  const marksId = useId();
  const [otherMarks, setOtherMarks] = useState('');
  const subjects = useSubjects();
  const ready = subjects.status === 'ready' ? subjects.subjects.filter((s) => s.available) : [];

  const body = kind === 'network'
    ? 'Your question is still here. Check your internet connection, then try again.'
    : message;

  return (
    <div role={head.tone === 'bad' ? 'alert' : 'status'} className="reveal w-full rounded-card border border-rule bg-paper-2 px-4 py-6 sm:px-8">
      <div className="flex items-start gap-3">
        <Icon aria-hidden="true" size={22} className={cn('mt-0.5 shrink-0', head.tone === 'you' ? 'text-accent-text' : head.tone === 'bad' ? 'text-bad' : 'text-muted')} />
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-medium text-ink">{head.title}</h3>
          <p className="mt-1 max-w-prose text-md leading-relaxed text-ink-2">{body}</p>
        </div>
      </div>

      <div className="mt-5 sm:pl-9">
        {detail === 'marks' && (
          <fieldset>
            <legend className="mb-3 text-sm text-muted">How many marks is it worth?</legend>
            <div className="flex flex-wrap gap-2">
              {MARKS_COMMON.slice(0, 8).map((m) => (
                <Button key={m} type="button" variant="secondary" size="sm" className="measured w-11" onClick={() => onResend({ marks: m })}>{m}</Button>
              ))}
            </div>
            <form
              className="mt-3 flex items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                const n = parseInt(otherMarks, 10);
                if (n >= MARKS_MIN && n <= MARKS_MAX) onResend({ marks: n });
              }}
            >
              <label htmlFor={marksId} className="text-sm text-muted">Other</label>
              <input
                id={marksId}
                type="number"
                inputMode="numeric"
                min={MARKS_MIN}
                max={MARKS_MAX}
                value={otherMarks}
                onChange={(e) => setOtherMarks(e.target.value)}
                className="measured no-spinner h-9 w-16 rounded-pill border border-field bg-paper-3 text-center text-md text-ink motion-calm"
              />
              <Button type="submit" variant="secondary" size="sm" disabled={!(parseInt(otherMarks, 10) >= MARKS_MIN && parseInt(otherMarks, 10) <= MARKS_MAX)}>Use</Button>
            </form>
          </fieldset>
        )}

        {detail === 'figure' && (
          <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); if (figure.trim()) onResend({ figure_description: figure.trim() }); }}>
            <label htmlFor={figureId} className="text-sm text-muted">Describe what the figure shows: labels, values, units</label>
            <textarea
              id={figureId}
              value={figure}
              onChange={(e) => setFigure(e.target.value)}
              maxLength={1500}
              rows={3}
              placeholder="For example: a graph of speed against time, a straight line from 0 to 12 m/s over 4 s"
              className="w-full resize-y rounded-pill border border-field bg-paper-3 p-3 text-md text-ink placeholder:text-muted motion-calm focus-visible:border-accent"
            />
            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={!figure.trim()}>Send with the figure</Button>
              <Button type="button" variant="ghost" onClick={onEditQuestion}>Edit the question</Button>
            </div>
          </form>
        )}

        {detail === 'retype' && <Button type="button" onClick={onEditQuestion}>Edit the question</Button>}

        {(kind === 'greeting' || kind === 'out_of_scope') && (
          <div>
            <p className="mb-3 text-sm text-muted">Try one of these</p>
            <ul className="flex flex-col gap-2">
              {EXAMPLES.map((q) => (
                <li key={q}>
                  <button type="button" onClick={() => onExample(q)}
                    className="min-h-11 w-full rounded-pill border border-rule px-3 py-2 text-left text-md text-ink-2 motion-calm hover:border-rule-2 hover:bg-paper-3 hover:text-ink">
                    {q}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {kind === 'unsupported' && (
          <div className="flex flex-wrap gap-2">
            {ready.map((s) => (
              <Button key={`${s.board}/${s.level}/${s.slug}`} type="button" variant="secondary" onClick={() => onResend({ board: s.board, level: s.level, subject: s.slug })}>
                Ask in {s.name}
              </Button>
            ))}
            <Button type="button" variant="ghost" onClick={onEditQuestion}>Edit the question</Button>
          </div>
        )}

        {(kind === 'busy' || kind === 'error' || kind === 'network') && (
          <div className="flex flex-wrap items-center gap-3">
            <Button type="button" onClick={onRetry}>Try again</Button>
            {kind === 'busy' && <p className="text-sm text-muted">Your question is saved on this page.</p>}
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusCard;
