import { cn } from '../../lib/utils';

/** One look for every pick-one control: a hairline box; chosen means an amber edge on the amber tint. */
export const choiceClass = (selected: boolean, disabled = false) =>
  cn(
    'flex min-h-11 items-center rounded-pill border text-left motion-calm',
    selected ? 'border-accent bg-accent-soft text-ink' : 'border-rule-2 bg-paper-2 text-ink-2 hover:border-muted hover:text-ink',
    disabled && 'cursor-not-allowed border-dashed opacity-60 hover:border-rule-2 hover:text-ink-2',
  );
