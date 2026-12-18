import React from 'react';
import { PenLine, X } from 'lucide-react';
import type { AnsweredResponse } from '../../lib/ask';
import { answerView } from '../../lib/answerView';
import { cn } from '../../lib/utils';
import { Badge } from '../ui/Badge';
import MarkCalibration from './MarkCalibration';
import GroundingIndicator from './GroundingIndicator';
import MessageActions from './MessageActions';

interface AnswerCardProps {
  response: AnsweredResponse;
  marks: number;
  onCopy?: () => void;
  onRegenerate?: () => void;
  onUnavailable?: (label: string) => void;
  /** Hide the actions row, for the homepage sample. */
  showActions?: boolean;
}

/** Working lines (an equation, a substitution, a result with a unit) are set in the measured face. */
const isWorking = (line: string) => line.length <= 64 && /[=±×÷√²³⁻½]/.test(line);

function Section({ title, aside, children, index }: { title: string; aside?: React.ReactNode; children: React.ReactNode; index: number }) {
  return (
    <section className="reveal border-t border-rule px-4 py-6 sm:px-8" style={{ '--i': index } as React.CSSProperties}>
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
        <h3 className="text-lg font-medium text-ink">{title}</h3>
        {aside}
      </div>
      {children}
    </section>
  );
}

/**
 * The answer, laid out like a marked exam script: the exam-ready answer, what earns the marks with the
 * examiner's margin, common mistakes, and a diagram section only when the question needs one.
 */
const AnswerCard: React.FC<AnswerCardProps> = ({ response, marks, onCopy, onRegenerate, onUnavailable, showActions = true }) => {
  const { sections } = response;
  const view = answerView(response);
  const scheme = response.matched_mark_scheme?.source;
  let i = 0;

  return (
    <article aria-label="Answer" className="w-full overflow-hidden rounded-card border border-rule bg-paper-2">
      <header className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-8">
        <p className="text-md font-medium text-ink">Answer</p>
        <div className="flex flex-wrap items-center gap-2">
          {response.paper && <Badge variant="secondary">Paper {response.paper}</Badge>}
          <Badge variant="scheme"><span className="measured">{marks}</span> {marks === 1 ? 'mark' : 'marks'}</Badge>
        </div>
      </header>

      {response.notice && (
        <p className="border-t border-rule bg-paper-3 px-4 py-3 text-sm text-ink sm:px-8">{response.notice}</p>
      )}

      <Section title="Exam-ready answer" index={i++}>
        <ol className="flex flex-col gap-3">
          {view.answerLines.map((line, n) => (
            <li key={n} className="grid grid-cols-[2rem_minmax(0,1fr)] items-baseline gap-2">
              <span className="measured text-sm text-muted" aria-hidden="true">{String(n + 1).padStart(2, '0')}</span>
              <span className={cn('leading-relaxed text-ink break-words', isWorking(line) ? 'measured text-lg' : 'text-reading')}>{line}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="What earns the marks" index={i++}>
        <MarkCalibration marks={marks} points={view.marksBreakdown} source={sections.marks_source} schemeSource={scheme} />
      </Section>

      {(view.commonMistakes.length > 0 || sections.examiner_quote) && (
      <Section
        title="Common mistakes"
        index={i++}
        aside={<Badge variant={sections.mistakes_source === 'examiner_reports' ? 'scheme' : 'secondary'}>
          {sections.mistakes_source === 'examiner_reports' ? 'From examiner reports' : 'General advice'}
        </Badge>}
      >
        {sections.examiner_quote && (
          <blockquote className="mb-4 border-l-2 border-cool pl-4 text-md leading-relaxed text-ink-2">{sections.examiner_quote}</blockquote>
        )}
        <ul className="flex flex-col gap-3">
          {view.commonMistakes.map((m, n) => (
            <li key={n} className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-2">
              <X aria-hidden="true" size={18} className="mt-1 text-bad" />
              <span className="text-md leading-relaxed text-ink">{m}</span>
            </li>
          ))}
        </ul>
      </Section>
      )}

      {view.diagram.length > 0 && (
        <Section title="Diagram to draw" index={i++} aside={<span className="text-sm text-muted">Draw it in pencil with a ruler</span>}>
          <div className="rounded-pill border border-dashed border-rule-2 bg-paper-3 p-4 sm:p-5">
            <ol className="flex flex-col gap-3">
              {view.diagram.map((d, n) => (
                <li key={n} className="grid grid-cols-[1.5rem_minmax(0,1fr)] items-start gap-2">
                  <PenLine aria-hidden="true" size={16} className="mt-1 text-muted" />
                  <span className="text-md leading-relaxed text-ink">{d}</span>
                </li>
              ))}
            </ol>
          </div>
        </Section>
      )}

      <footer className="flex flex-col gap-5 border-t border-rule px-4 py-6 sm:px-8">
        <GroundingIndicator count={response.evidence?.length ?? 0} strength={response.evidence_strength} note={response.evidence_note} schemeSource={scheme} />
        {(response.warnings ?? []).length > 0 && (
          <ul className="flex flex-col gap-1 text-sm text-muted">
            {response.warnings.map((w, n) => <li key={n}>Check this: {w}</li>)}
          </ul>
        )}
        {showActions && <MessageActions onCopy={onCopy} onRegenerate={onRegenerate} onUnavailable={onUnavailable} />}
      </footer>
    </article>
  );
};

export default AnswerCard;
