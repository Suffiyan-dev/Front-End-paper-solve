import { useEffect, useId, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { MARKS_COMMON, MARKS_MAX, MARKS_MIN } from '../../constants/exam';
import { cn } from '../../lib/utils';

interface MarksSelectorProps {
  value: number;
  onChange: (val: number) => void;
}

const clamp = (n: number) => Math.min(MARKS_MAX, Math.max(MARKS_MIN, Math.round(n)));

// The marks decide how long the answer is: one marking point per mark, as on the paper.
// Any whole number from MARKS_MIN to MARKS_MAX: type it, step it, or tap a common value.
export const MarksSelector = ({ value, onChange }: MarksSelectorProps) => {
  const inputId = useId();
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);

  const commit = (text: string) => {
    const n = parseInt(text, 10);
    if (Number.isNaN(n)) { setDraft(String(value)); return; }
    const next = clamp(n);
    setDraft(String(next));
    if (next !== value) onChange(next);
  };

  const stepper = 'grid h-11 w-11 shrink-0 place-items-center rounded-pill border border-field bg-paper-2 text-ink motion-calm hover:border-muted disabled:opacity-40';

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <button type="button" onClick={() => onChange(clamp(value - 1))} disabled={value <= MARKS_MIN} aria-label="One mark fewer" className={stepper}>
          <Minus aria-hidden="true" size={16} />
        </button>
        <label htmlFor={inputId} className="flex min-w-0 flex-1 items-baseline justify-center gap-2">
          <input
            id={inputId}
            type="number"
            inputMode="numeric"
            min={MARKS_MIN}
            max={MARKS_MAX}
            step={1}
            value={draft}
            onChange={(e) => {
              setDraft(e.target.value);
              const n = parseInt(e.target.value, 10);
              if (!Number.isNaN(n) && n >= MARKS_MIN && n <= MARKS_MAX) onChange(n);
            }}
            onBlur={(e) => commit(e.target.value)}
            className="measured h-12 w-20 rounded-pill border border-field bg-paper-3 text-center text-3xl leading-none text-accent-text motion-calm hover:border-muted no-spinner"
          />
          <span className="text-md text-ink-2">{value === 1 ? 'mark' : 'marks'}<span className="visually-hidden"> for this question</span></span>
        </label>
        <button type="button" onClick={() => onChange(clamp(value + 1))} disabled={value >= MARKS_MAX} aria-label="One mark more" className={stepper}>
          <Plus aria-hidden="true" size={16} />
        </button>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Common marks">
        {MARKS_COMMON.map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={m === value}
            onClick={() => onChange(m)}
            className={cn(
              'measured h-9 min-w-9 rounded-pill border px-2 text-sm motion-calm',
              m === value ? 'border-accent-text bg-paper-2 text-ink ring-1 ring-inset ring-accent-text' : 'border-rule-2 text-muted hover:border-muted hover:text-ink',
            )}
          >
            {m}
          </button>
        ))}
      </div>
      <p className="text-sm text-muted">Any number from {MARKS_MIN} to {MARKS_MAX}. Type it if it isn’t listed.</p>
    </div>
  );
};
