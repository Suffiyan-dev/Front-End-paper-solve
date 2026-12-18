import React from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'scheme' | 'warn';
}

// A chip carries state only. Amber is the student's, cool is the mark scheme's.
const variants = {
  primary: 'bg-accent-soft text-accent-text border-accent/40',
  scheme: 'bg-cool-soft text-cool-text border-cool/40',
  secondary: 'bg-paper-3 text-ink-2 border-rule',
  outline: 'bg-transparent text-muted border-rule-2',
  warn: 'bg-bad-soft text-bad border-bad/40',
};

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant = 'primary', children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn('inline-flex items-center gap-1 rounded-chip border px-2 py-0.5 text-xs font-medium whitespace-nowrap', variants[variant], className)}
      {...props}
    >
      {children}
    </span>
  ),
);

Badge.displayName = 'Badge';
