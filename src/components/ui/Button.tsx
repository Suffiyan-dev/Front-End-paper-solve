import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

// One primary style on every screen: amber, because the primary action is always the student's own.
const variants = {
  primary: 'bg-accent text-accent-ink border-accent hover:bg-accent/90',
  secondary: 'bg-paper-2 text-ink border-rule-2 hover:bg-paper-3 hover:border-muted',
  outline: 'bg-paper-2 text-ink border-rule-2 hover:bg-paper-3 hover:border-muted',
  ghost: 'bg-transparent text-ink-2 border-transparent hover:bg-paper-2 hover:text-ink',
};

const sizes = {
  sm: 'h-9 px-3 text-sm gap-2',
  md: 'h-11 px-4 text-md gap-2',
  lg: 'h-12 px-6 text-md gap-2',
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, disabled, children, ...props }, ref) => (
    <button
      ref={ref}
      disabled={isLoading || disabled}
      aria-busy={isLoading || undefined}
      className={cn(
        'inline-flex items-center justify-center rounded-pill border font-medium motion-calm select-none',
        'active:translate-y-px disabled:cursor-not-allowed',
        variants[variant],
        // Not ready yet reads as neutral, not as a faded amber; a button that is loading keeps its colour.
        disabled && !isLoading ? 'border-rule bg-paper-3 text-muted hover:bg-paper-3 active:translate-y-0' : 'disabled:opacity-50',
        isLoading && 'disabled:opacity-100',
        sizes[size],
        className,
      )}
      {...props}
    >
      {isLoading ? (
        <svg aria-hidden="true" className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      ) : null}
      {children}
    </button>
  ),
);

Button.displayName = 'Button';
