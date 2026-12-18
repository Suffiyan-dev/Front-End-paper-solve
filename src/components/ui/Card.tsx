import React from 'react';
import { cn } from '../../lib/utils';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'soft';
}

// A hairline panel cut from the page: one step up from the ground, no shadow.
const variants = {
  default: 'bg-paper-2 border border-rule',
  elevated: 'bg-paper-2 border border-rule-2',
  soft: 'bg-paper-3 border border-rule',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', children, ...props }, ref) => (
    <div ref={ref} className={cn('rounded-card p-6', variants[variant], className)} {...props}>
      {children}
    </div>
  ),
);

Card.displayName = 'Card';
