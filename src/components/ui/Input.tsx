import React, { useId } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  description?: string;
  error?: string;
}

export const fieldClass =
  'w-full h-11 px-3 rounded-pill border border-rule-2 bg-paper-3 text-ink placeholder:text-muted motion-calm hover:border-muted focus-visible:border-accent';

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, description, error, id, ...props }, ref) => {
    const auto = useId();
    const inputId = id ?? auto;
    return (
      <div className="flex w-full flex-col gap-2">
        {(label || description) && (
          <div className="flex flex-col gap-1">
            {label && <label htmlFor={inputId} className="text-sm font-medium text-ink">{label}</label>}
            {description && <p className="text-sm text-muted">{description}</p>}
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={cn(fieldClass, error && 'border-bad', className)}
          {...props}
        />
        {error && <span id={`${inputId}-error`} className="text-sm text-bad">{error}</span>}
      </div>
    );
  },
);

Input.displayName = 'Input';
