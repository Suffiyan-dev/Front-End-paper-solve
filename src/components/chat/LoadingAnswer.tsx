import React, { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../../lib/utils';

const STEPS = ['Reading your question', 'Finding similar past questions', 'Checking the mark scheme', 'Writing the answer'];

/**
 * While an answer is written: the four real steps the server takes, ticked off as time passes,
 * and a sheet-shaped placeholder. Nothing loops; the progress line fills once.
 */
const LoadingAnswer: React.FC = () => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => Math.min(s + 1, STEPS.length - 1)), 1600);
    return () => clearInterval(timer);
  }, []);

  return (
    <div role="status" aria-live="polite" className="reveal w-full overflow-hidden rounded-card border border-rule bg-paper-2">
      <div className="h-0.5 w-full bg-rule" aria-hidden="true">
        <div className="progress-fill h-full w-full bg-cool" />
      </div>
      <div className="grid gap-6 px-4 py-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] sm:px-8">
        <ol className="flex flex-col gap-3">
          {STEPS.map((label, i) => (
            <li key={label} className={cn('flex items-center gap-3 text-md motion-calm', i < step ? 'text-ink-2' : i === step ? 'text-ink' : 'text-muted')}>
              <span className={cn('grid h-5 w-5 shrink-0 place-items-center rounded-full border', i < step ? 'border-cool bg-cool-soft' : i === step ? 'border-cool' : 'border-rule-2')}>
                {i < step && <Check aria-hidden="true" size={12} strokeWidth={3} className="text-cool-text" />}
              </span>
              {label}
              {i === step && <span className="visually-hidden">, in progress</span>}
            </li>
          ))}
        </ol>
        <div className="hidden flex-col gap-3 sm:flex" aria-hidden="true">
          {[92, 78, 86, 54].map((w, i) => (
            <div key={i} className="grid grid-cols-[minmax(0,1fr)_3rem] items-center gap-3 border-b border-rule pb-3">
              <div className="h-2.5 rounded-chip bg-paper-3" style={{ width: `${w}%` }} />
              <div className={cn('h-2.5 rounded-chip', i < step ? 'bg-cool-soft' : 'bg-paper-3')} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingAnswer;
