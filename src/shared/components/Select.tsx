import type { SelectHTMLAttributes } from 'react';
import { cn } from '../lib/utils';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
}

export const Select = ({ label, className, children, ...props }: SelectProps) => {
  return (
    <label className="flex w-full flex-col gap-1 text-sm font-medium text-slate-700">
      {label && <span>{label}</span>}
      <select
        className={cn(
          'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 shadow-sm transition focus:border-primary-400 focus:outline-none focus:ring-2 focus:ring-primary-100',
          className,
        )}
        {...props}
      >
        {children}
      </select>
    </label>
  );
};
