import { BookOpen, ClipboardCheck, FileText, GraduationCap, Notebook, PencilLine, Target, Video } from 'lucide-react';
import type { AssignmentType } from '@engine/assemble.ts';
import { cn } from '@/lib/cn.ts';

const ICONS: Record<AssignmentType, typeof BookOpen> = {
  lesson: BookOpen,
  video: Video,
  reading: FileText,
  practice: Target,
  classwork: PencilLine,
  homework: Notebook,
  quiz: ClipboardCheck,
  exam: GraduationCap,
};

/** Each kind of work has its own colour, so a list reads at a glance. */
const TONES: Record<AssignmentType, string> = {
  lesson: 'bg-sky on-pop',
  video: 'bg-sky on-pop',
  reading: 'bg-sky on-pop',
  practice: 'bg-mint on-pop',
  classwork: 'bg-brand-100 text-brand-800',
  homework: 'bg-brand-100 text-brand-800',
  quiz: 'bg-sun on-pop',
  exam: 'bg-coral on-pop',
};

export function TypeIcon({ type, className }: { type: AssignmentType; className?: string }) {
  const Icon = ICONS[type];
  return (
    <span className={cn('flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl', TONES[type], className)}>
      <Icon className="h-5 w-5" />
    </span>
  );
}
