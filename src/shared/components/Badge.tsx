import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

interface BadgeProps {
  children: ReactNode;
  tone?: 'gray' | 'green' | 'orange' | 'blue' | 'red';
  className?: string;
}

const toneClasses: Record<NonNullable<BadgeProps['tone']>, string> = {
  gray: 'bg-slate-100 text-slate-800',
  green: 'bg-emerald-100 text-emerald-700',
  orange: 'bg-amber-100 text-amber-700',
  blue: 'bg-blue-100 text-blue-700',
  red: 'bg-rose-100 text-rose-700',
};

export const Badge = ({ children, tone = 'gray', className }: BadgeProps) => (
  <span
    className={cn(
      'inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold',
      toneClasses[tone],
      className,
    )}
  >
    {children}
  </span>
);
