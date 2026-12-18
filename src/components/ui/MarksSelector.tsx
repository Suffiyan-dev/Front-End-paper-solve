import { Minus, Plus } from 'lucide-react';
import { MARKS_SCALE } from '../../constants/exam';

interface MarksSelectorProps {
  value: number;
  onChange: (val: number) => void;
}

// The marks decide how long the answer is: one marking point per mark, as on the paper.
export const MarksSelector = ({ value, onChange }: MarksSelectorProps) => {
  const marks = MARKS_SCALE;

  // The range input works on 0 to 100; each mark on the scale sits on a step of it.
  const currentIndex = Math.max(0, marks.indexOf(value));
  const percentage = (currentIndex / (marks.length - 1)) * 100;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    const index = Math.round((val / 100) * (marks.length - 1));
    const snappedValue = marks[Math.max(0, Math.min(index, marks.length - 1))];
    onChange(snappedValue);
  };

  const step = (by: number) => onChange(marks[Math.max(0, Math.min(currentIndex + by, marks.length - 1))]);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => step(-1)}
          disabled={currentIndex === 0}
          aria-label="Fewer marks"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-pill border border-rule-2 bg-paper-2 text-ink motion-calm hover:border-muted disabled:opacity-40"
        >
          <Minus aria-hidden="true" size={16} />
        </button>
        <p className="min-w-0 flex-1 text-center" aria-live="polite">
          <span className="measured text-3xl leading-none text-accent-text">{value}</span>
          <span className="ml-2 text-md text-ink-2">{value === 1 ? 'mark' : 'marks'}</span>
        </p>
        <button
          type="button"
          onClick={() => step(1)}
          disabled={currentIndex === marks.length - 1}
          aria-label="More marks"
          className="grid h-11 w-11 shrink-0 place-items-center rounded-pill border border-rule-2 bg-paper-2 text-ink motion-calm hover:border-muted disabled:opacity-40"
        >
          <Plus aria-hidden="true" size={16} />
        </button>
      </div>

      <input
        type="range"
        min="0"
        max="100"
        step={100 / (marks.length - 1)}
        value={percentage}
        onChange={handleInputChange}
        className="h-11 w-full cursor-pointer"
        aria-label="Marks for this question"
        aria-valuetext={`${value} ${value === 1 ? 'mark' : 'marks'}`}
      />
      <div className="measured flex justify-between text-xs text-muted" aria-hidden="true">
        {marks.map((m) => (
          <span key={m} className={m === value ? 'text-accent-text' : undefined}>{m}</span>
        ))}
      </div>
    </div>
  );
};
