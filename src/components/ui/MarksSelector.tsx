import type { CSSProperties } from 'react';
import { Minus, Plus } from 'lucide-react';
import { MARKS_LABELS, MARKS_MAX, MARKS_MIN } from '../../constants/exam';

interface MarksSelectorProps {
  value: number;
  onChange: (val: number) => void;
}

const clamp = (n: number) => Math.min(MARKS_MAX, Math.max(MARKS_MIN, Math.round(n)));
/** Where a value sits along the track, as a fraction from 0 to 1. */
const at = (n: number) => (n - MARKS_MIN) / (MARKS_MAX - MARKS_MIN);

// The marks decide how long the answer is: one marking point per mark, as on the paper.
// The slider is the quick way; − and + land on an exact number with one tap, which a thumb on a
// phone-width track can't always do.
export const MarksSelector = ({ value, onChange }: MarksSelectorProps) => {
  const stepper = 'grid h-11 w-11 shrink-0 place-items-center rounded-pill border border-field bg-paper-2 text-ink motion-calm hover:border-muted disabled:opacity-40';

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(clamp(value - 1))} disabled={value <= MARKS_MIN} aria-label="One mark fewer" className={stepper}>
          <Minus aria-hidden="true" size={16} />
        </button>
        <p className="flex min-w-0 flex-1 items-baseline justify-center gap-2" aria-hidden="true">
          <span className="measured text-3xl leading-none text-accent-text">{value}</span>
          <span className="text-md text-ink-2">{value === 1 ? 'mark' : 'marks'}</span>
        </p>
        <button type="button" onClick={() => onChange(clamp(value + 1))} disabled={value >= MARKS_MAX} aria-label="One mark more" className={stepper}>
          <Plus aria-hidden="true" size={16} />
        </button>
      </div>

      <div className="marks-track" style={{ '--fill': at(value) } as CSSProperties}>
        <input
          type="range"
          min={MARKS_MIN}
          max={MARKS_MAX}
          step={1}
          value={value}
          onChange={(e) => onChange(clamp(Number(e.target.value)))}
          className="marks-range"
          aria-label="Marks for this question"
          aria-valuetext={`${value} ${value === 1 ? 'mark' : 'marks'}`}
        />
        <div className="relative h-5" aria-hidden="true">
          {MARKS_LABELS.map((m) => (
            <span
              key={m}
              className={`measured marks-label text-xs ${m === value ? 'text-accent-text' : 'text-muted'}`}
              style={{ '--at': at(m) } as CSSProperties}
            >
              {m}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
