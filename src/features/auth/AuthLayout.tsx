import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Check, Play, Star } from 'lucide-react';
import { Logo, LogoMark } from '@/components/layout/Logo.tsx';
import { LegalLinks } from '@/features/legal/LegalLayout.tsx';
import { cn } from '@/lib/cn.ts';

const STEPS = [
  { label: 'Read the lesson', node: 'node-done', icon: Check, shift: 'ml-0' },
  { label: 'Watch the video', node: 'node-done', icon: Play, shift: 'ml-20' },
  { label: 'Practise until it makes sense', node: 'node-now', icon: Star, shift: 'ml-6' },
];

export function AuthLayout({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <div className="relative m-3 hidden overflow-hidden rounded-[2.5rem] bg-spotlight p-12 text-white lg:flex lg:flex-col">
        <svg className="float-shape -right-8 -top-6" aria-hidden="true" width="130" height="130" viewBox="0 0 90 90">
          <circle cx="45" cy="45" r="32" fill="none" strokeWidth="18" className="stroke-mint" />
        </svg>
        <svg className="float-shape bottom-24 right-16" style={{ animationDelay: '-2s' }} aria-hidden="true" width="64" height="64" viewBox="0 0 56 56">
          <rect x="6" y="6" width="44" height="44" rx="12" className="fill-coral" />
        </svg>
        <svg className="float-shape right-1/4 top-1/3" style={{ animationDelay: '-4s' }} aria-hidden="true" width="60" height="60" viewBox="0 0 70 70">
          <path d="M35 6 L66 60 H4 Z" className="fill-sun" />
        </svg>
        <Link to="/" className="relative inline-flex w-fit items-center gap-2.5 font-display text-2xl font-extrabold" aria-label="Gradileo home">
          <span className="rounded-2xl bg-white p-1">
            <LogoMark size={36} />
          </span>
          Gradileo
        </Link>
        <div className="relative mt-auto max-w-lg">
          <h2 className="text-4xl font-extrabold leading-tight text-white xl:text-5xl">Learning you can see yourself making</h2>
          <ol className="mt-9 space-y-5">
            {STEPS.map((s) => (
              <li key={s.label} className={cn('flex items-center gap-4', s.shift)}>
                <span className={cn('node-disc !h-14 !w-16 shrink-0', s.node, s.node === 'node-now' && '!shadow-[0_6px_0_rgb(46_31_176),0_0_0_7px_rgb(255_255_255/0.3)]')}>
                  <s.icon className="h-6 w-6" strokeWidth={2.8} />
                </span>
                <span className="text-lg font-extrabold">{s.label}</span>
              </li>
            ))}
          </ol>
          <p className="mt-9 text-[15px] leading-relaxed text-white/85">
            Lessons in mathematics, chemistry, physics and English for Grades 5 to 12, with fresh questions every time and reminders before work is due.
          </p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col px-5 py-8 sm:px-10">
        <Link to="/" className="lg:hidden" aria-label="Gradileo home">
          <Logo />
        </Link>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-10">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{title}</h1>
          {subtitle && <p className="mt-2 text-ink-3">{subtitle}</p>}
          <div className="mt-8">{children}</div>
        </div>
        <LegalLinks className="justify-center" />
      </div>
    </div>
  );
}
