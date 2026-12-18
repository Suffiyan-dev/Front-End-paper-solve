import React from 'react';
import { Check } from 'lucide-react';
import { parseMarkingPoint } from '../../lib/ask';

interface MarkCalibrationProps {
  marks: number;
  /** The marks_breakdown lines from the answer. */
  points?: string[];
  /** Where the marking points come from. */
  source?: 'official_mark_scheme' | 'model';
  /** The past paper the points were matched from. */
  schemeSource?: string;
}

const KIND = { method: 'Method', answer: 'Answer', point: null } as const;

/**
 * "What earns the marks": each marking point on its own line, with the examiner's margin on the right,
 * a tick and the mark it is worth. Points arrive one after another when the answer appears.
 */
const MarkCalibration: React.FC<MarkCalibrationProps> = ({ marks, points = [], source = 'model', schemeSource }) => {
  const parsed = points.map(parseMarkingPoint);
  const total = parsed.reduce((sum, p) => sum + p.marks, 0) || marks;

  return (
    <div>
      <ol className="divide-y divide-rule border-y border-rule">
        {parsed.map((p, i) => (
          <li key={i} className="reveal grid grid-cols-[minmax(0,1fr)_auto] gap-0" style={{ '--i': i + 2 } as React.CSSProperties}>
            <div className="flex min-w-0 flex-col gap-1 py-3 pr-4">
              {KIND[p.kind] && <span className="text-xs font-medium text-cool-text">{KIND[p.kind]} mark</span>}
              <span className="text-md leading-relaxed text-ink">{p.text}</span>
            </div>
            <div className="flex w-16 items-center justify-end gap-2 border-l border-cool/40 py-3 sm:w-20" aria-label={`${p.marks} ${p.marks === 1 ? 'mark' : 'marks'}`}>
              <Check aria-hidden="true" size={18} strokeWidth={2.25} className="text-cool-text" />
              <span className="measured text-md text-cool-text">{p.marks}</span>
            </div>
          </li>
        ))}
      </ol>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pt-3">
        <p className="max-w-prose text-sm text-muted">
          {source === 'official_mark_scheme'
            ? <>From the official mark scheme of a very similar past question{schemeSource ? <> ({schemeSource})</> : null}.</>
            : <>No past mark scheme matched closely, so these points follow how this kind of question is usually marked.</>}
        </p>
        <p className="shrink-0 text-md text-cool-text">
          {total > marks
            ? <>Any <span className="measured">{marks}</span> of these <span className="measured">{total}</span> points</>
            : <><span className="measured">{Math.min(total, marks)} / {marks}</span> {marks === 1 ? 'mark' : 'marks'}</>}
        </p>
      </div>
    </div>
  );
};

export default MarkCalibration;
