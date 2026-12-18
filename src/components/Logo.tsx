import React from 'react';
import { cn } from '../lib/utils';

interface LogoProps {
  variant?: 'full' | 'compact' | 'icon';
  className?: string;
}

/**
 * The mark: a sheet with one cool tick in its margin, the way an examiner marks a line.
 * Drawn in currentColor and the cool token, so it follows the theme.
 */
export const Logo = React.forwardRef<HTMLDivElement, LogoProps>(({ variant = 'full', className }, ref) => (
  <div ref={ref} className={cn('flex items-center gap-2 select-none text-ink', className)}>
    <svg aria-hidden="true" viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none">
      <rect x="4.5" y="3.5" width="17" height="21" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 9.5h7M8.5 13.5h9M8.5 17.5h5" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M17 17.8l2.2 2.2 4.6-5.2" className="stroke-cool" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
    {variant !== 'icon' && <span className="font-display text-lg font-medium tracking-tight">PaperSolve</span>}
  </div>
));

Logo.displayName = 'Logo';
