import { Link } from 'react-router-dom';
import { Check, Lock, Star } from 'lucide-react';
import { courseLesson, getCourse } from '@engine/curriculum/index.ts';
import type { SkillState } from '@engine/mastery.ts';
import { subjectStyle } from '../shared/subjects.ts';
import { cn } from '@/lib/cn.ts';

/** Where each step sits across the path, in percent of its width, so that the path winds. */
const BENDS = [50, 34, 42, 62, 66, 50];
const ROW = 148;
// Written out in full so that Tailwind keeps these classes in the build.
const NODE_CLASS = { done: 'node-done', now: 'node-now', open: 'node-open', later: 'node-later' } as const;
const DISC = 38;

/**
 * The lessons of the unit a student is in, as a winding path: finished steps in gold, the current
 * one marked "Start here", lessons still to come greyed out.
 */
export function LearningPath({ courseId, now, open, map }: { courseId: string; now: string | undefined; open: Set<string>; map: Map<string, SkillState> }) {
  const course = getCourse(courseId);
  const unit = course?.units.find((u) => !!now && u.lessons.includes(now)) ?? course?.units.find((u) => u.lessons.some((l) => open.has(l))) ?? course?.units[0];
  if (!course || !unit) return null;
  const steps = unit.lessons.map((id, i) => {
    const lesson = courseLesson(course.id, id)!;
    const mastered = lesson.skills.length > 0 && lesson.skills.every((s) => ['proficient', 'mastered'].includes(map.get(s)?.level ?? ''));
    const state: keyof typeof NODE_CLASS = !open.has(id) ? 'later' : id === now ? 'now' : mastered ? 'done' : 'open';
    return { lesson, state, x: BENDS[i % BENDS.length], y: i * ROW };
  });
  const height = steps.length * ROW;
  const trail = steps.map((s, i) => (i === 0 ? `M ${s.x} ${s.y + DISC}` : `C ${steps[i - 1].x} ${s.y - ROW / 2 + DISC}, ${s.x} ${s.y - ROW / 2 + DISC}, ${s.x} ${s.y + DISC}`)).join(' ');
  return (
    <section aria-label="Your learning path">
      <div className={cn('on-pop flex flex-wrap items-center justify-between gap-3 rounded-4xl px-5 py-4 sm:px-6', subjectStyle(course.subject).bg)}>
        <div className="min-w-0">
          <div className="text-sm font-bold">
            {course.shortTitle}, Unit {unit.number}
          </div>
          <h2 className="text-2xl font-extrabold leading-tight">{unit.title}</h2>
        </div>
        <Link to="/s/learn" className="rounded-xl bg-white px-4 py-2 text-sm font-extrabold text-pop-ink shadow-[0_4px_0_rgb(21_15_61/0.25)] transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none">
          All units
        </Link>
      </div>
      <ol className="relative mt-8" style={{ height }}>
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" viewBox={`0 0 100 ${height}`} preserveAspectRatio="none">
          <path d={trail} fill="none" className="stroke-line" strokeWidth="14" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {steps.map(({ lesson, state, x, y }) => {
          const disc = (
            <span className={cn('node-disc', NODE_CLASS[state])}>
              {state === 'done' ? <Check className="h-9 w-9" strokeWidth={3.5} /> : state === 'later' ? <Lock className="h-7 w-7" /> : state === 'now' ? <Star className="h-8 w-8" strokeWidth={2.8} /> : <span className="font-display text-2xl font-extrabold">{lesson.number}</span>}
            </span>
          );
          const label = (
            <span className={cn('line-clamp-2 rounded-lg bg-canvas px-1.5 text-center text-sm font-bold leading-snug', state === 'later' ? 'text-ink-3' : 'text-ink')}>
              {lesson.number} {lesson.title}
            </span>
          );
          return (
            <li key={lesson.id} className="absolute flex w-40 -translate-x-1/2 flex-col items-center sm:w-48" style={{ left: `${x}%`, top: y }}>
              {state === 'now' && (
                <span className={cn('absolute top-5 animate-bob whitespace-nowrap rounded-xl border-2 border-line bg-surface px-3 py-1 text-sm font-extrabold text-brand shadow-card', x > 50 ? 'right-[calc(50%+3.6rem)]' : 'left-[calc(50%+3.6rem)]')}>
                  Start here
                </span>
              )}
              {state === 'later' ? (
                <span className="flex flex-col items-center gap-3">
                  {disc}
                  {label}
                  <span className="sr-only">Not open yet</span>
                </span>
              ) : (
                <Link to={`/s/learn/${lesson.id}`} className="flex flex-col items-center gap-3">
                  {disc}
                  {label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
