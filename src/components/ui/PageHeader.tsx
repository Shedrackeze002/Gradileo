import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/cn.ts';

export function PageHeader({ title, subtitle, actions, back, eyebrow, className }: { title: ReactNode; subtitle?: ReactNode; actions?: ReactNode; back?: { to: string; label: string }; eyebrow?: ReactNode; className?: string }) {
  return (
    <div className={cn('mb-6', className)}>
      {back && (
        <Link to={back.to} className="mb-3 inline-flex items-center gap-1 rounded-full bg-surface-2 py-1 pl-2 pr-3 text-sm font-bold text-ink-2 transition hover:bg-brand-100 hover:text-brand-800">
          <ChevronLeft className="h-4 w-4" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          {eyebrow && <div className="mb-1 text-sm font-bold text-brand">{eyebrow}</div>}
          <h1 className="text-[28px] font-extrabold leading-[1.1] text-ink sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-1.5 text-[15px] text-ink-3">{subtitle}</p>}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}
