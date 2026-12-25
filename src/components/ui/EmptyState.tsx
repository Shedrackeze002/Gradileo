import type { ReactNode } from 'react';
import { cn } from '@/lib/cn.ts';

export function EmptyState({ icon, title, children, action, className }: { icon?: ReactNode; title: ReactNode; children?: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cn('flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-line-strong bg-surface-2/40 px-6 py-12 text-center', className)}>
      {icon && <div className="mb-3 flex h-14 w-14 -rotate-6 items-center justify-center rounded-2xl bg-sun text-pop-ink">{icon}</div>}
      <h3 className="text-xl font-extrabold text-ink">{title}</h3>
      {children && <div className="mt-1 max-w-md text-sm text-ink-3">{children}</div>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
