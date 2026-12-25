import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn.ts';
import { Spinner } from './Spinner.tsx';

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'soft' | 'outline';
type Size = 'xs' | 'sm' | 'md' | 'lg';

// Solid buttons sit on an edge of their own colour and press down into it (--lift is its depth).
const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-bold transition-[background,color,border-color,box-shadow,transform] duration-100 disabled:opacity-55 select-none';

const lift =
  'shadow-[0_var(--lift)_0_rgb(var(--btn-edge))] hover:-translate-y-px hover:shadow-[0_calc(var(--lift)+1px)_0_rgb(var(--btn-edge))] active:translate-y-[var(--lift)] active:shadow-none disabled:hover:translate-y-0 disabled:hover:shadow-[0_var(--lift)_0_rgb(var(--btn-edge))] disabled:active:translate-y-0';

const variants: Record<Variant, string> = {
  primary: cn('bg-brand text-brand-ink [--btn-edge:var(--brand-edge)] hover:brightness-110', lift),
  secondary: cn('border-2 border-line bg-surface text-ink [--btn-edge:var(--edge)] hover:border-brand-300', lift),
  outline: 'border-2 border-brand-300 bg-transparent text-brand-700 hover:bg-brand-50 active:translate-y-px',
  ghost: 'text-ink-2 hover:bg-surface-2 hover:text-ink active:translate-y-px',
  soft: 'bg-brand-50 text-brand-700 hover:bg-brand-100 active:translate-y-px',
  danger: cn('bg-danger text-white [--btn-edge:var(--danger-edge)] hover:brightness-110', lift),
};

const sizes: Record<Size, string> = {
  xs: 'h-7 px-2.5 text-xs rounded-lg [--lift:2px]',
  sm: 'h-9 px-3.5 text-sm rounded-xl [--lift:3px]',
  md: 'h-10 px-4 text-[0.9375rem] [--lift:4px]',
  lg: 'h-12 px-6 text-base [--lift:5px]',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
  to?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', loading, icon, className, children, to, disabled, type = 'button', ...rest },
  ref,
) {
  const cls = cn(base, variants[variant], sizes[size], className);
  const inner = (
    <>
      {loading ? <Spinner className="h-4 w-4" /> : icon}
      {children}
    </>
  );
  if (to && !disabled) {
    return (
      <Link to={to} className={cls}>
        {inner}
      </Link>
    );
  }
  return (
    <button ref={ref} type={type} className={cls} disabled={disabled || loading} {...rest}>
      {inner}
    </button>
  );
});

export function IconButton({ label, className, children, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={cn('inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-2 transition hover:bg-surface-2 hover:text-brand active:translate-y-px', className)}
      {...rest}
    >
      {children}
    </button>
  );
}
