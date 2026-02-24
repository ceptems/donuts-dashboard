import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'outline';
  fullWidth?: boolean;
  icon?: ReactNode;
  loading?: boolean;
}

export const Button = ({
  children,
  className,
  variant = 'primary',
  fullWidth,
  icon,
  loading,
  ...props
}: ButtonProps) => {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-500 disabled:opacity-60 disabled:cursor-not-allowed';
  const variants: Record<NonNullable<ButtonProps['variant']>, string> = {
    primary:
      'bg-primary-500 text-white shadow-md shadow-primary-200 hover:bg-primary-600 active:translate-y-[1px]',
    ghost:
      'bg-transparent text-slate-700 hover:bg-slate-100 border border-transparent active:translate-y-[1px]',
    outline:
      'border border-slate-200 text-slate-800 hover:bg-slate-50 active:translate-y-[1px]',
  };

  return (
    <button
      className={cn(base, variants[variant], fullWidth && 'w-full', className)}
      {...props}
    >
      {loading && (
        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/60 border-t-transparent" />
      )}
      {icon}
      {children}
    </button>
  );
};
