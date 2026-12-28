import { useMemo, useState, type ReactNode } from 'react';
import { CheckCircle2, ChevronDown, CircleDashed, Lightbulb, XCircle } from 'lucide-react';
import { itemFromRef, rubricOf, type AssignmentContent, type StoredResponse } from '@engine/assemble.ts';
import { gradeItem } from '@engine/grade.ts';
import type { ItemRef } from '@engine/types.ts';
import { skillInfo } from '@engine/curriculum/index.ts';
import { QuestionView, SolutionPanel } from './QuestionView.tsx';
import { RubricGuide, RubricResult } from './Rubric.tsx';
import { cn } from '@/lib/cn.ts';
import { SkillsGate } from '@/components/SkillsGate.tsx';
import { Tabs } from '@/components/ui/Tabs.tsx';
import { refSkillIds } from '@/lib/useSkills.ts';

type ReviewListProps = {
  items: ItemRef[];
  responses: Record<number, StoredResponse>;
  content: AssignmentContent;
  assignmentId: string;
  showSolutions?: boolean;
  renderExtra?: (index: number) => ReactNode;
  /** Show the rubric and its levels on written responses (the teacher marks with their own grid instead). */
  showRubric?: boolean;
};

/** Every question of an attempt with the student's answers, once the questions' generators have loaded. */
export function ReviewList(props: ReviewListProps) {
  return (
    <SkillsGate skillIds={refSkillIds(props.content, props.items)}>
      <Rows {...props} />
    </SkillsGate>
  );
}

function Rows({ items, responses, content, assignmentId, showSolutions = true, renderExtra, showRubric = true }: ReviewListProps) {
  const rows = useMemo(
    () =>
      items.map((ref, i) => {
        const item = itemFromRef(ref, content, assignmentId);
        const resp = responses[i] ?? { answers: [], hintsUsed: 0 };
        const manual = !!item && item.parts.some((p) => p.answer.kind === 'manual');
        // A teacher's mark on an auto-graded question replaces the automatic one.
        const overridden = !manual && typeof resp.manualScore === 'number';
        const result = item && !manual ? gradeItem(item, resp.answers ?? []) : null;
        return { item, resp, result, manual, overridden, status: statusOf(resp, result, manual, overridden) };
      }),
    [items, responses, content, assignmentId],
  );
  const [open, setOpen] = useState<number | null>(() => {
    const pending = rows.findIndex((r) => r.manual && (r.resp.manualScore ?? null) === null);
    return pending >= 0 ? pending : rows.findIndex((r) => r.result && !r.result.correct);
  });
  const [filter, setFilter] = useState<Filter>('all');
  const counts = useMemo(() => {
    const c: Record<Filter | 'partial', number> = { all: 0, incorrect: 0, correct: 0, pending: 0, partial: 0 };
    for (const r of rows) {
      if (!r.item) continue;
      c.all++;
      c[filterOf(r.status)]++;
      if (r.status === 'partial') c.partial++;
    }
    return c;
  }, [rows]);
  const shown = (i: number) => !!rows[i]?.item && (filter === 'all' || filterOf(rows[i].status) === filter);
  const choose = (f: Filter) => {
    setFilter(f);
    // Keep the open question if it is still listed, otherwise open the first one that is.
    const keep = open !== null && rows[open]?.item && (f === 'all' || filterOf(rows[open].status) === f);
    if (!keep) setOpen(f === 'all' ? open : rows.findIndex((r) => r.item && filterOf(r.status) === f));
  };
  const tabs: Array<{ value: Filter; label: string; count: number }> = [
    { value: 'all', label: 'All', count: counts.all },
    { value: 'incorrect', label: 'Incorrect', count: counts.incorrect },
    { value: 'correct', label: 'Correct', count: counts.correct },
  ];
  if (counts.pending > 0) tabs.push({ value: 'pending', label: 'Needs grading', count: counts.pending });
  return (
    <div className="space-y-2">
      {counts.all > 1 && (
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
          <Tabs value={filter} onChange={choose} items={tabs} />
          {filter === 'incorrect' && counts.partial > 0 && (
            <span className="text-xs text-ink-3">
              Includes {counts.partial} partly correct {counts.partial === 1 ? 'answer' : 'answers'}
            </span>
          )}
        </div>
      )}
      {filter !== 'all' && counts[filter] === 0 && (
        <div className="rounded-2xl border border-dashed border-line px-4 py-6 text-center text-sm text-ink-3">
          {filter === 'incorrect' ? 'No incorrect answers. Every question is correct.' : filter === 'correct' ? 'No question is fully correct yet.' : 'Nothing needs grading.'}
        </div>
      )}
      {rows.map(({ item, resp, result, manual, overridden, status }, i) => {
        if (!item || !shown(i)) return null;
        const isOpen = open === i;
        const ms = resp.manualScore;
        return (
          <div key={i} className={cn('overflow-hidden rounded-2xl border bg-surface', isOpen ? 'border-line-strong shadow-card' : 'border-line')}>
            <button type="button" onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-surface-2/60">
              {status === 'right' ? <CheckCircle2 className="h-5 w-5 shrink-0 text-good" /> : status === 'pending' ? <CircleDashed className="h-5 w-5 shrink-0 text-ink-3" /> : <XCircle className={cn('h-5 w-5 shrink-0', status === 'partial' ? 'text-warn' : 'text-bad')} />}
              <span className="w-8 text-sm font-semibold text-ink-3">Q{i + 1}</span>
              <span className="min-w-0 flex-1 truncate text-sm font-medium">{skillInfo(item.skillId)?.name ?? promptStart(item.prompt) ?? (manual ? 'Written response' : 'Question')}</span>
              {resp.hintsUsed > 0 && (
                <span className="hidden items-center gap-1 text-xs text-warn-ink sm:inline-flex">
                  <Lightbulb className="h-3.5 w-3.5" /> {resp.hintsUsed} hint{resp.hintsUsed > 1 ? 's' : ''}
                </span>
              )}
              {(resp.history?.length ?? 0) > 0 && <span className="hidden text-xs text-ink-3 sm:inline">{resp.history!.length + 1} tries</span>}
              <span className="text-xs text-ink-3">{status === 'pending' ? 'Needs grading' : manual ? `${Math.round((ms ?? 0) * 100)}%${resp.aiMark?.status === 'marked' ? ' · marked by AI' : ''}` : `${status === 'right' ? 'Correct' : status === 'partial' ? 'Partly correct' : 'Incorrect'}${overridden ? ' · marked by the teacher' : ''}`}</span>
              <ChevronDown className={cn('h-4 w-4 text-ink-3 transition', isOpen && 'rotate-180')} />
            </button>
            {isOpen && (
              <div className="space-y-4 border-t border-line p-4 sm:p-5">
                <QuestionView item={item} responses={resp.answers ?? []} canvas={resp.canvas} onChange={() => {}} result={overridden ? null : result} locked showAnswers={showSolutions} />
                {overridden && (
                  <div className="rounded-xl bg-info-soft px-3 py-2 text-sm text-info-ink">
                    The teacher changed the mark on this question to {Math.round(ms! * 100)}%{result ? ` (it was marked ${result.correct ? 'correct' : result.score > 0 ? 'partly correct' : 'incorrect'} automatically)` : ''}.
                  </div>
                )}
                {showRubric && manual && <Rubric criteria={rubricOf(item)} levels={resp.rubric} scored={typeof ms === 'number'} points={Math.max(1, Math.round(item.points ?? 1))} />}
                {resp.comment && (
                  <div className="rounded-xl bg-info-soft px-3 py-2 text-sm text-info-ink">
                    <span className="font-semibold">{resp.aiMark?.status === 'marked' ? 'AI comment: ' : 'Teacher comment: '}</span>
                    {resp.comment}
                  </div>
                )}
                {!renderExtra && resp.aiMark?.status === 'marked' && <p className="text-xs text-ink-3">The AI marked this answer after it was submitted. Your teacher can change the mark.</p>}
                {renderExtra?.(i)}
                {showSolutions && item.solution.length > 0 && <SolutionPanel item={item} />}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

type Status = 'right' | 'partial' | 'wrong' | 'pending';
type Filter = 'all' | 'incorrect' | 'correct' | 'pending';

/** How a question was marked: a teacher's mark wins over the automatic one, and a written answer waits for one. */
function statusOf(resp: StoredResponse, result: ReturnType<typeof gradeItem> | null, manual: boolean, overridden: boolean): Status {
  const ms = resp.manualScore;
  const marked = (m: number): Status => (m >= 0.999 ? 'right' : m > 0 ? 'partial' : 'wrong');
  if (manual) return ms === undefined || ms === null ? 'pending' : marked(ms);
  if (overridden) return marked(ms!);
  return result?.correct ? 'right' : result && result.score > 0 ? 'partial' : 'wrong';
}

/** The filter a question falls under; a partly correct answer counts as incorrect so it comes up for review. */
function filterOf(status: Status): Exclude<Filter, 'all'> {
  return status === 'right' ? 'correct' : status === 'pending' ? 'pending' : 'incorrect';
}

/** The levels the teacher gave, or, before it is marked (or when marked without the rubric), the rubric itself. */
function Rubric({ criteria, levels, scored, points }: { criteria: ReturnType<typeof rubricOf>; levels: StoredResponse['rubric']; scored: boolean; points: number }) {
  if (!criteria) return null;
  return scored && levels ? <RubricResult criteria={criteria} levels={levels} points={points} /> : <RubricGuide criteria={criteria} />;
}

/** The start of a teacher's own question, as a row title (their questions have no skill to name them). */
export function promptStart(prompt: string | undefined): string | undefined {
  const text = (prompt ?? '')
    .replace(/:::[\s\S]*?:::/g, ' ')
    .replace(/[*_#>`$\\]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!text) return undefined;
  return text.length > 70 ? `${text.slice(0, 69).trimEnd()}…` : text;
}
