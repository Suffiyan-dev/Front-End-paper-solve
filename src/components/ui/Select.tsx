import React, { useId } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '../../lib/utils';
import { fieldClass } from './Input';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const auto = useId();
    const selectId = id ?? auto;
    return (
      <div className="flex w-full flex-col gap-2">
        {label && <label htmlFor={selectId} className="text-sm font-medium text-ink">{label}</label>}
        <div className="relative">
          <select
            ref={ref}
            id={selectId}
            className={cn(fieldClass, 'cursor-pointer appearance-none pr-10', error && 'border-bad', className)}
            {...props}
          />
          <ChevronDown aria-hidden="true" size={16} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
        </div>
        {error && <span className="text-sm text-bad">{error}</span>}
      </div>
    );
  },
);

Select.displayName = 'Select';
