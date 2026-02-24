import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface CardProps {
  title?: string;
  children: ReactNode;
  className?: string;
  actions?: ReactNode;
}

export const Card = ({ title, children, className, actions }: CardProps) => {
  return (
    <div className={cn('rounded-2xl border border-slate-100 bg-white p-4 shadow-card', className)}>
      {(title || actions) && (
        <div className="mb-3 flex items-center justify-between gap-2">
          {title && <h3 className="text-base font-semibold text-slate-900">{title}</h3>}
          {actions}
        </div>
      )}
      {children}
    </div>
  );
};
