import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// tailwind-merge has to know the token names, or it reads text-md as a colour and drops text-ink.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', 'display-s', 'display', 'section', 'title', 'lead', 'reading'],
      color: ['paper', 'paper-2', 'paper-3', 'ink', 'ink-2', 'muted', 'rule', 'rule-2', 'field', 'accent', 'accent-ink', 'accent-text', 'accent-soft',
        'cool', 'cool-text', 'cool-soft', 'ok', 'ok-soft', 'bad', 'bad-soft', 'focus', 'scrim'],
      radius: ['chip', 'pill', 'card', 'full'],
      font: ['display', 'body', 'sans', 'outlier', 'mono'],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
