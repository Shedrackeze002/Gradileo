import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CalendarClock, Check, Compass, KeyRound, Megaphone, PlayCircle, RotateCcw, Sparkles, Target, X } from 'lucide-react';
import { courseLesson, courseOfSkill, lessonById, getCourse } from '@engine/curriculum/index.ts';
import { analyzeStudent, buildStudentContext } from '@engine/ai/index.ts';
import type { SkillState } from '@engine/mastery.ts';
import { TYPE_LABEL } from '@engine/assemble.ts';
import { useAnnouncements, useAssignments, useEvents, useMastery, usePublications, useSubmissions } from '@/data/hooks.ts';
import { useMe } from '@/features/auth/AuthProvider.tsx';
import { Badge, Button, Card, CardBody, CardHeader, PageSpinner, ProgressRing } from '@/components/ui/index.ts';
import { MasteryChip } from '@/components/mastery/Mastery.tsx';
import { Markdown } from '@/components/math/Markdown.tsx';
import { dueLabel, greeting, relative } from '@/lib/dates.ts';
import { courseMastery, masteryMap, recommendedSkills, selfPacedLessons, skillLabel, sortByDue, studentWork, type StudentWork } from '../shared/derive.ts';
import { useStudentClass } from '../shared/useStudentClass.ts';
import { clearReviewSkills, reviewSkills } from './review.ts';
import { MyRequests } from './JoinClassPage.tsx';
import { WaitingToJoin } from './WaitingToJoin.tsx';
import { TypeIcon } from '../shared/TypeIcon.tsx';
import { LearningPath } from './LearningPath.tsx';
import { cn } from '@/lib/cn.ts';

export default function StudentHome() {
  const me = useMe();
  const { cls, isLoading } = useStudentClass();
  const assignments = useAssignments(cls?.id);
  const subs = useSubmissions({ studentId: me.id });
  const mastery = useMastery({ studentId: me.id });
  const pubs = usePublications(cls?.id);
  const events = useEvents(cls?.id, me.id, 30);
  const ann = useAnnouncements(cls?.id);

  const work = useMemo(() => studentWork(assignments.data ?? [], subs.data ?? []), [assignments.data, subs.data]);
  const map = useMemo(() => masteryMap(mastery.data ?? []), [mastery.data]);
  const todo = sortByDue(work.filter((w) => w.status === 'todo' || w.status === 'in_progress' || w.status === 'missing'));
  const missing = todo.filter((w) => w.status === 'missing');
  const upcoming = todo.filter((w) => w.status !== 'missing');
  const next = upcoming[0] ?? missing[0];
  const self = cls?.kind === 'self';
  // Self-paced study opens every lesson, so the lessons up to the student's next one count as taught.
  const frontier = useMemo(() => (cls && self ? selfPacedLessons(cls.courseId, map) : null), [cls, self, map]);
  const published = frontier ? frontier.taught : (pubs.data ?? []).sort((a, b) => a.publishedAt.localeCompare(b.publishedAt)).map((p) => p.lessonId);
  const recs = recommendedSkills(published, map, 4);
  const course = cls ? getCourse(cls.courseId) : undefined;
  const cm = cls ? courseMastery(cls.courseId, map) : null;
  const latestLesson = frontier ? courseLesson(cls?.courseId, frontier.next ?? '') : published.length ? courseLesson(cls?.courseId, published[published.length - 1]!) : undefined;

  const coach = useMemo(() => {
    if (!cls || !mastery.data || !events.data) return null;
    const ctx = buildStudentContext(
      {
        courseId: cls.courseId,
        className: cls.name,
        students: [{ id: me.id, name: me.fullName }],
        taughtLessonIds: published,
        mastery: mastery.data,
        events: events.data.map((e) => ({ studentId: e.studentId, skillId: e.skillId, correct: e.correct, assisted: e.assisted, at: e.at, prompt: e.prompt, answer: e.answer, expected: e.expected })),
        assignments: (assignments.data ?? []).map((a) => ({ id: a.id, title: a.title, type: a.type, dueAt: a.dueAt, assignedTo: a.assignedTo, status: a.status })),
        submissions: (subs.data ?? []).filter((s) => s.assignmentId).map((s) => ({ assignmentId: s.assignmentId!, studentId: s.studentId, status: s.status, submittedAt: s.submittedAt, percent: s.percent })),
      },
      me.id,
    );
    return analyzeStudent(ctx);
  }, [cls, mastery.data, events.data, assignments.data, subs.data, published, me.id, me.fullName]);

  const week = useMemo(() => {
    const practised = new Set((events.data ?? []).map((e) => new Date(e.at).toDateString()));
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date();
      day.setDate(day.getDate() - (6 - i));
      return { letter: day.toLocaleDateString('en', { weekday: 'narrow' }), name: day.toLocaleDateString('en', { weekday: 'long' }), on: practised.has(day.toDateString()) };
    });
  }, [events.data]);
  const activeDays = week.filter((d) => d.on).length;

  if (isLoading) return <PageSpinner />;
  if (!cls) return me.nameOnly ? <WaitingToJoin /> : <GetStarted name={me.fullName.split(' ')[0]} />;

  const open = new Set(published);
  const current = frontier ? frontier.next : published[published.length - 1];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-extrabold sm:text-4xl">
          {greeting()}, {me.fullName.split(' ')[0]}
        </h1>
        <p className="text-ink-3">{self ? `${course?.title} · Self-paced with your AI tutor` : `${cls.name}${cls.section ? ` · ${cls.section}` : ''} · ${course?.title}`}</p>
      </div>

      {/* Phones read it top to bottom: what to do next, the path, then the week. */}
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-[auto_1fr] xl:grid-cols-[280px_minmax(0,1fr)_320px] xl:grid-rows-none">
        <div className="min-w-0 space-y-5 lg:col-start-2 lg:row-start-1 xl:col-start-3">
          {next ? <UpNext w={next} /> : self && latestLesson ? <NextLesson lesson={latestLesson} /> : <AllDone />}
          {latestLesson && !(self && !next) && (
            <Card>
              <CardBody>
                <div className="text-sm font-bold text-brand">
                  {self ? 'Your next lesson' : 'Continue learning'} · Lesson {latestLesson.number}
                </div>
                <h2 className="mt-1 text-xl font-extrabold leading-snug">{latestLesson.title}</h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <Button to={`/s/learn/${latestLesson.id}/tutor`} icon={<Sparkles className="h-4 w-4" />}>
                    Start with your AI tutor
                  </Button>
                  <Button variant="soft" to={`/s/learn/${latestLesson.id}`}>
                    Open lesson <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </CardBody>
            </Card>
          )}
          {coach?.studentNote && (
            <div className="rounded-4xl bg-surface-2 p-5">
              <div className="flex items-center gap-2 text-sm font-extrabold text-brand">
                <Sparkles className="h-4 w-4" /> {self ? 'Your AI tutor' : 'Your study coach'}
              </div>
              <p className="mt-2 text-[15px] font-semibold leading-relaxed text-ink-2">{coach.studentNote}</p>
              {coach.strengths.length > 0 && (
                <div className="mt-3 text-sm text-ink-3">
                  Strongest: <span className="font-bold text-ink-2">{coach.strengths.slice(0, 2).map((s) => skillLabel(s.skillId ?? '')).join(', ')}</span>
                </div>
              )}
            </div>
          )}
          <MyRequests pendingOnly className="" />
          <PlacementReview classId={cls.id} map={map} />
        </div>

        <div className="min-w-0 space-y-8 lg:col-start-1 lg:row-span-2 lg:row-start-1 xl:col-start-2 xl:row-span-1">
          {!self && pubs.isLoading ? (
            <PageSpinner />
          ) : !self && pubs.isError ? (
            <div className="rounded-4xl border-2 border-dashed border-line-strong p-8 text-center text-ink-2">Your lessons did not load. Please refresh the page.</div>
          ) : current ? (
            <LearningPath courseId={cls.courseId} now={current} open={open} map={map} />
          ) : (
            <div className="rounded-4xl border-2 border-dashed border-line-strong p-8 text-center text-ink-2">Your learning path starts when your teacher opens the first lesson.</div>
          )}
          <section>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold">
              <Target className="h-6 w-6 text-brand" /> Recommended practice
            </h2>
            <p className="mt-1 text-sm text-ink-3">Short, focused sets build mastery fastest.</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {recs.length === 0 && <p className="text-sm text-ink-3">{self ? 'Open your next lesson to start; recommended skills appear as you practise.' : 'When your teacher publishes lessons, recommended skills appear here.'}</p>}
              {recs.map((r) => (
                <Link key={r.skillId} to={`/s/practice?skills=${r.skillId}`} className="card card-lift group p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="font-bold text-ink">{skillLabel(r.skillId)}</div>
                    <PlayCircle className="h-6 w-6 shrink-0 text-brand transition group-hover:scale-110" />
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <MasteryChip level={r.level} />
                    <span className="text-xs text-ink-3">{r.reason === 'weak' ? 'Needs practice' : r.reason === 'review' ? 'Review due' : 'Not started'}</span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </div>

        <div className="min-w-0 space-y-5 lg:col-start-2 lg:row-start-2 xl:col-start-1 xl:row-start-1">
          <Card className="p-5">
            <h2 className="text-xl font-extrabold">This week</h2>
            <p className="mt-0.5 text-sm font-semibold text-ink-2">
              Practised on <strong>{activeDays}</strong> of the last 7 days
            </p>
            <ol className="mt-3 grid grid-cols-7 gap-1.5 text-center text-xs font-bold text-ink-3">
              {week.map((d, i) => (
                <li key={i} aria-label={`${d.name}: ${d.on ? 'practised' : 'no practice'}`}>
                  <span className={cn('mb-1 flex aspect-square items-center justify-center rounded-full', d.on ? 'bg-sun text-pop-ink' : 'bg-surface-3')}>{d.on && <Check className="h-3.5 w-3.5" strokeWidth={4} />}</span>
                  <span aria-hidden="true">{d.letter}</span>
                </li>
              ))}
            </ol>
            <div className="mt-5 flex items-center gap-4 border-t-2 border-line pt-5">
              <ProgressRing value={cm?.percent ?? 0} size={84} stroke={9} sublabel="mastery" />
              <div className="min-w-0 text-sm text-ink-2">
                <div>
                  <strong className="text-ink">{cm?.counts.mastered ?? 0}</strong> mastered
                </div>
                <div>
                  <strong className="text-ink">{cm?.counts.proficient ?? 0}</strong> proficient
                </div>
                <div>
                  <strong className="text-ink">{cm?.counts.familiar ?? 0}</strong> familiar
                </div>
              </div>
            </div>
            <Link to="/s/progress" className="mt-4 inline-flex items-center gap-1 text-sm font-extrabold text-brand hover:underline">
              See my progress <ArrowRight className="h-4 w-4" />
            </Link>
          </Card>

          <Card>
            <CardHeader title="To do" subtitle={`${upcoming.length} upcoming${missing.length ? ` · ${missing.length} missing` : ''}`} icon={<CalendarClock className="h-5 w-5" />} action={<Button variant="ghost" size="sm" to="/s/work">View all</Button>} />
            <CardBody className="space-y-1 pt-3">
              {todo.length === 0 && <p className="py-6 text-center text-sm text-ink-3">Nothing due. Great time to practise a skill!</p>}
              {todo.slice(0, 5).map((w) => (
                <WorkRow key={w.assignment.id} w={w} />
              ))}
            </CardBody>
          </Card>

          {!self && (
            <Card>
              <CardHeader title="Announcements" icon={<Megaphone className="h-5 w-5" />} />
              <CardBody className="space-y-4 pt-4">
                {(ann.data ?? []).length === 0 && <p className="text-sm text-ink-3">No announcements yet.</p>}
                {(ann.data ?? []).slice(0, 3).map((a) => (
                  <div key={a.id}>
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="font-bold">{a.title}</div>
                      <div className="shrink-0 text-xs text-ink-3">{relative(a.createdAt)}</div>
                    </div>
                    <Markdown md={a.body} className="mt-1 text-sm text-ink-2" sanitize />
                  </div>
                ))}
              </CardBody>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

/** The big "do this next" panel. */
function NextPanel({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-4xl bg-spotlight p-6 text-white shadow-[0_8px_0_rgb(46_31_176)]">
      <svg className="float-shape -right-5 -top-5" aria-hidden="true" width="80" height="80" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r="32" fill="none" strokeWidth="18" className="stroke-mint" />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}

const panelButton = 'on-pop inline-flex h-12 items-center gap-2 rounded-2xl bg-sun px-5 font-extrabold shadow-[0_5px_0_rgb(var(--sun-edge))] transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none';

function UpNext({ w }: { w: StudentWork }) {
  const due = dueLabel(w.assignment.dueAt);
  return (
    <NextPanel>
      <div className="text-sm font-extrabold text-sun">Next up</div>
      <h2 className="mt-1 text-2xl font-extrabold leading-snug text-white">{w.assignment.title}</h2>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold text-white/85">
        <Badge tone={due.tone === 'overdue' ? 'bad' : due.tone === 'urgent' ? 'warn' : 'brand'}>{w.status === 'missing' ? 'Missing' : due.text}</Badge>
        <span>{TYPE_LABEL[w.assignment.type]}</span>
      </div>
      {w.assignment.instructions && <p className="mt-3 line-clamp-3 text-sm text-white/85">{w.assignment.instructions}</p>}
      <Link to={`/s/work/${w.assignment.id}`} className={cn(panelButton, 'mt-5')}>
        {w.status === 'in_progress' ? 'Continue' : 'Start'} <ArrowRight className="h-4 w-4" />
      </Link>
    </NextPanel>
  );
}

/** Self-paced students with nothing due: their next lesson is the thing to do. */
function NextLesson({ lesson }: { lesson: NonNullable<ReturnType<typeof lessonById>> }) {
  return (
    <NextPanel>
      <div className="text-sm font-extrabold text-sun">Your next lesson · Lesson {lesson.number}</div>
      <h2 className="mt-1 text-2xl font-extrabold leading-snug text-white">{lesson.title}</h2>
      <p className="mt-3 text-sm text-white/85">Your AI tutor takes you through the lesson step by step, out loud. Try its questions, then practise its skills. You move on once you are proficient.</p>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <Link to={`/s/learn/${lesson.id}/tutor`} className={panelButton}>
          <Sparkles className="h-4 w-4" /> Start with your AI tutor
        </Link>
        <Link to={`/s/learn/${lesson.id}`} className="inline-flex h-12 items-center gap-2 rounded-2xl px-4 font-bold text-white ring-2 ring-white/35 hover:bg-white/10">
          Read it myself <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </NextPanel>
  );
}

function AllDone() {
  return (
    <div className="on-pop rounded-4xl bg-mint p-6">
      <div className="font-display text-2xl font-extrabold">You’re all caught up 🎉</div>
      <p className="mt-2 font-semibold">No assignments due. Practise a recommended skill to keep your mastery growing.</p>
    </div>
  );
}

export function WorkRow({ w }: { w: StudentWork }) {
  const due = dueLabel(w.assignment.dueAt, w.best);
  return (
    <Link to={`/s/work/${w.assignment.id}`} className="flex items-center gap-3 rounded-2xl px-2 py-2.5 transition hover:translate-x-0.5 hover:bg-surface-2">
      <TypeIcon type={w.assignment.type} />
      <div className="min-w-0 flex-1">
        <div className="truncate font-bold">{w.assignment.title}</div>
        <div className={cn('text-xs', due.tone === 'overdue' ? 'text-bad-ink' : due.tone === 'urgent' ? 'text-warn-ink' : 'text-ink-3')}>
          {TYPE_LABEL[w.assignment.type]} · {due.text}
        </div>
      </div>
      {w.status === 'missing' ? <Badge tone="bad">Missing</Badge> : w.status === 'in_progress' ? <Badge tone="info">In progress</Badge> : w.status === 'done' || w.status === 'late_done' ? <Badge tone="good">Done</Badge> : null}
    </Link>
  );
}

/** A student with no class yet: find a course to study on their own, or join a teacher's class. */
function GetStarted({ name }: { name: string }) {
  return (
    <div className="mx-auto max-w-3xl space-y-6 py-4">
      <div>
        <h1 className="text-3xl font-extrabold sm:text-4xl">Welcome, {name}</h1>
        <p className="mt-1 text-ink-3">Choose how you want to learn. You can do both.</p>
      </div>
      <MyRequests pendingOnly className="" />
      <div className="grid gap-4 sm:grid-cols-2">
        <Link to="/s/welcome" className="card card-lift group flex flex-col gap-3 p-6">
          <span className="on-pop flex h-12 w-12 items-center justify-center rounded-2xl bg-sun">
            <Compass className="h-6 w-6" />
          </span>
          <span className="font-display text-xl font-extrabold">Find my course</span>
          <span className="text-[15px] text-ink-2">Tell us your grade and plans, take an optional placement check, and study at your own pace with an AI tutor.</span>
          <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand">
            Get started <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
        <Link to="/s/join" className="card card-lift group flex flex-col gap-3 p-6">
          <span className="on-pop flex h-12 w-12 items-center justify-center rounded-2xl bg-sky">
            <KeyRound className="h-6 w-6" />
          </span>
          <span className="font-display text-xl font-extrabold">Join my teacher’s class</span>
          <span className="text-[15px] text-ink-2">Enter the 6-character class code your teacher gave you to see their lessons, classwork and announcements.</span>
          <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-brand">
            Enter a class code <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}

/** Skills missed on the placement check before this course, until the student is proficient in them. */
function PlacementReview({ classId, map }: { classId: string; map: Map<string, SkillState> }) {
  const [hidden, setHidden] = useState<string | null>(null);
  const skills = useMemo(() => reviewSkills(classId).filter((id) => {
    const level = map.get(id)?.level;
    return level !== 'proficient' && level !== 'mastered';
  }), [classId, map]);
  if (!skills.length || hidden === classId) return null;
  const from = courseOfSkill(skills[0])?.shortTitle;
  return (
    <Card className="border-warn/30">
      <CardBody>
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-warn-ink">
            <RotateCcw className="h-4 w-4" /> Review from {from ?? 'the course before'}
          </div>
          <button
            type="button"
            onClick={() => {
              clearReviewSkills(classId);
              setHidden(classId);
            }}
            className="-m-1 rounded-lg p-1 text-ink-3 hover:bg-surface-2"
            aria-label="Dismiss the review list"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-sm text-ink-2">Your placement check found these skills worth a refresh. A few short practice sets will help the new course make sense.</p>
        <ul className="mt-3 space-y-1.5 text-[15px]">
          {skills.map((id) => (
            <li key={id} className="flex gap-2">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-warn" />
              {skillLabel(id)}
            </li>
          ))}
        </ul>
        <Button className="mt-4" variant="soft" to={`/s/practice?skills=${skills.join(',')}`} icon={<PlayCircle className="h-4 w-4" />}>
          Practise these
        </Button>
      </CardBody>
    </Card>
  );
}
