import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Lock, Play, Star } from 'lucide-react';
import { allSkillInfos, courseOfLesson, LISTED_COURSES as COURSES, SUBJECTS } from '@engine/curriculum/index.ts';
import { api, demoApi, setDemoBackend } from '@/data/index.ts';
import { useAuth } from '@/features/auth/AuthProvider.tsx';
import { Button, Spinner, Tabs } from '@/components/ui/index.ts';
import { Logo } from '@/components/layout/Logo.tsx';
import { LegalLinks } from '@/features/legal/LegalLayout.tsx';
import { coursePath, COURSES_PATH } from '@/seo/paths.ts';
import { DEMO_PASSWORD, DEMO_STUDENT_EMAIL, DEMO_TEACHER_EMAIL } from '@/data/demo/constants.ts';
import { subjectStyle } from '@/features/shared/subjects.ts';
import { cn } from '@/lib/cn.ts';
import { HeroQuiz } from './HeroQuiz.tsx';

const DEMO_START_KEY = 'educore-demo-start';

const LESSON_COUNT = COURSES.reduce((n, c) => n + c.lessons.length, 0);
/** Question generators of the listed courses (a course still being written is not counted yet). */
const SKILL_COUNT = allSkillInfos().filter((s) => !courseOfLesson(s.lessonId)?.draft).length;
const OUTCOME_COUNT = COURSES.reduce((n, c) => n + c.outcomes.length, 0);

const LEARNING_PATH = [
  { title: 'Read the lesson', body: 'Definitions, worked examples and common mistakes.', node: 'node-done', icon: Check },
  { title: 'Watch the video', body: 'The idea explained on screen, step by step.', node: 'node-done', icon: Play },
  { title: 'Practise', body: 'Fresh questions with hints and worked solutions.', node: 'node-now', icon: Star },
  { title: 'Review next week', body: 'The skill comes back until it has really stuck.', node: 'node-later', icon: Lock },
];

const TEACHER_STEPS = [
  ['Present', 'Teach any lesson full screen and reveal worked examples one step at a time.'],
  ['Assign', 'Set classwork, homework or a quiz from the skills in a lesson, with reminders for anyone who has not finished.'],
  ['Respond', 'Marking is automatic, the gradebook and mastery map stay current, and the AI assistant (powered by MiniMax) suggests who needs help next.'],
];

export default function LandingPage() {
  const demo = demoApi();
  const { setUser } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState<string | null>(null);
  const tryDemo = async (who: 'teacher' | 'student') => {
    if (!demo) {
      // On a live site the demo runs in this browser only; switch over and sign in after the reload.
      try {
        sessionStorage.setItem(DEMO_START_KEY, who);
      } catch {
        /* storage unavailable */
      }
      setDemoBackend(true);
      return;
    }
    setBusy(who);
    try {
      const u = await api().signIn(who === 'teacher' ? DEMO_TEACHER_EMAIL : DEMO_STUDENT_EMAIL, DEMO_PASSWORD);
      setUser(u);
      navigate(who === 'teacher' ? '/t' : '/s');
    } finally {
      setBusy(null);
    }
  };

  useEffect(() => {
    let who: string | null = null;
    try {
      who = sessionStorage.getItem(DEMO_START_KEY);
      sessionStorage.removeItem(DEMO_START_KEY);
    } catch {
      who = null;
    }
    if (demo && (who === 'teacher' || who === 'student')) void tryDemo(who);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [courseId, setCourseId] = useState(COURSES[0].id);
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];
  const openSubject = (subject: string) => {
    const first = COURSES.find((c) => c.subject === subject);
    if (first) setCourseId(first.id);
    document.getElementById('curriculum')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-canvas">
      <header className="sticky top-0 z-30 bg-canvas/90 backdrop-blur">
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <span className="sm:hidden">
            <Logo compact />
          </span>
          <span className="hidden sm:inline">
            <Logo />
          </span>
          <nav className="hidden items-center gap-1 rounded-full bg-surface-2 p-1 lg:flex" aria-label="Subjects">
            {SUBJECTS.map((s) => (
              <button key={s} type="button" onClick={() => openSubject(s)} className="rounded-full px-4 py-2 text-sm font-bold text-ink-2 transition hover:bg-surface hover:text-ink">
                {s}
              </button>
            ))}
          </nav>
          <nav className="flex items-center gap-1.5 sm:gap-2.5" aria-label="Account">
            {/* The public lesson pages are plain pages, not part of the app, so this is an ordinary link. */}
            <a href={COURSES_PATH} className="hidden rounded-xl px-3 py-2 text-sm font-bold text-ink-2 hover:bg-surface-2 hover:text-ink md:block">
              Lessons
            </a>
            <Button variant="secondary" size="sm" to="/login">
              Sign in
            </Button>
            <Button size="sm" to="/signup">
              Start free
            </Button>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-2 sm:mx-4">
          <div className="relative mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-[2rem] bg-spotlight px-5 py-10 text-white sm:rounded-[2.75rem] sm:px-10 sm:py-14 lg:grid-cols-[1.05fr_.95fr] lg:px-16 lg:py-[4.5rem]">
            <HeroShapes />
            <div className="relative min-w-0">
              <h1 className="text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl xl:text-[4.5rem]">Practise maths, science and English until it makes sense</h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">
                Clear lessons for Grades 5 to 12, explainer videos and questions that keep coming until you are ready to move on.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <HeroButton tone="sun" busy={busy === 'student'} onClick={() => tryDemo('student')}>
                  Try it as a student <ArrowRight className="h-5 w-5" />
                </HeroButton>
                <HeroButton tone="white" busy={busy === 'teacher'} onClick={() => tryDemo('teacher')}>
                  Open the teacher view
                </HeroButton>
              </div>
              <p className="mt-5 text-sm text-white/80">No sign-up needed for the demo. It runs entirely in your browser.</p>
            </div>
            <div className="relative min-w-0">
              <HeroQuiz />
            </div>
          </div>
        </section>

        <section id="subjects" className="mx-auto max-w-7xl scroll-mt-24 px-4 pt-16 sm:px-6 sm:pt-20">
          <h2 className="text-3xl font-extrabold sm:text-5xl">Subjects</h2>
          <p className="mt-3 text-lg text-ink-2">Each subject has its own colour, so you always know where you are.</p>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {SUBJECTS.map((s) => {
              const st = subjectStyle(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => openSubject(s)}
                  className={cn('on-pop group relative flex h-52 flex-col justify-end overflow-hidden rounded-4xl p-4 text-left transition duration-300 ease-[cubic-bezier(.3,1.6,.5,1)] hover:-translate-y-2 sm:h-80 sm:p-6', st.bg)}
                >
                  <span aria-hidden="true" className="absolute right-3 top-2 font-display text-[5.5rem] font-extrabold leading-none transition duration-300 group-hover:-rotate-12 group-hover:scale-110 sm:text-[9rem]">
                    {st.glyph}
                  </span>
                  <b className="font-display text-xl font-extrabold leading-tight sm:text-3xl">{s}</b>
                  <span className="mt-1 text-sm font-bold sm:text-base">{st.grades}</span>
                </button>
              );
            })}
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-3 rounded-4xl border-2 border-line p-5 text-center sm:p-7">
            {[
              [OUTCOME_COUNT, 'syllabus outcomes'],
              [LESSON_COUNT, 'lessons'],
              [SKILL_COUNT, 'skills with unlimited questions'],
            ].map(([n, l]) => (
              <div key={l} className="flex flex-col-reverse">
                <dt className="mt-1 text-xs font-semibold text-ink-3 sm:text-sm">{l}</dt>
                <dd className="font-display text-3xl font-extrabold text-brand sm:text-5xl">{n}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 sm:pt-20">
          <h2 className="text-3xl font-extrabold sm:text-5xl">Your learning path</h2>
          <ol className="mt-8 grid gap-8 rounded-4xl bg-surface-2 p-6 sm:grid-cols-2 sm:p-9 lg:grid-cols-4">
            {LEARNING_PATH.map((step) => (
              <li key={step.title} className="flex flex-col items-center text-center">
                <span className={cn('node-disc', step.node)}>
                  <step.icon className="h-8 w-8" strokeWidth={2.8} />
                </span>
                <h3 className="mt-5 text-xl font-extrabold">{step.title}</h3>
                <p className="mt-1 max-w-[15rem] text-sm text-ink-2">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mx-2 mt-16 sm:mx-4 sm:mt-20">
          <div className="mx-auto max-w-7xl rounded-[2rem] bg-[#150F3D] px-5 py-10 text-white sm:rounded-[2.75rem] sm:px-10 sm:py-14 lg:px-16">
            <div className="grid items-center gap-10 lg:grid-cols-2">
              <div className="min-w-0">
                <h2 className="text-3xl font-extrabold text-white sm:text-5xl">For teachers</h2>
                <p className="mt-4 text-lg text-[#D9D6F5]">Send a question to every device, watch the answers arrive and reteach the idea the class is missing.</p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <HeroButton tone="sun" busy={busy === 'teacher'} onClick={() => tryDemo('teacher')}>
                    See a real class <ArrowRight className="h-5 w-5" />
                  </HeroButton>
                  <Button variant="ghost" size="lg" to="/signup?role=teacher" className="text-white hover:bg-white/10 hover:text-white">
                    Create a free teacher account
                  </Button>
                </div>
                <p className="mt-4 text-sm text-white/70">The demo class has 16 students, a month of graded work and mastery data.</p>
              </div>
              <ClassAnswers />
            </div>
            <ol className="mt-12 grid gap-4 md:grid-cols-3">
              {TEACHER_STEPS.map(([title, body], i) => (
                <li key={title} className="rounded-3xl bg-white/[0.07] p-5">
                  <span className="on-pop flex h-9 w-9 items-center justify-center rounded-full bg-mint font-extrabold">{i + 1}</span>
                  <h3 className="mt-3 text-xl font-extrabold text-white">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#D9D6F5]">{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="curriculum" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20">
          <h2 className="text-3xl font-extrabold sm:text-5xl">Courses</h2>
          <p className="mt-3 max-w-2xl text-lg text-ink-2">Each course covers every outcome of its grade and stream, and every outcome is taught, practised and assessed.</p>
          <p className="mt-3 max-w-2xl text-ink-2">
            Tell Gradileo where you go to school and your year there, such as Year 11 in England, SS 1 in Nigeria, Form 3 in Kenya or MYP 5 in the IB, and it finds the course at your level. Schools in the US, the UK, Canada, Nigeria, Ghana, Kenya, South Africa, India, Australia, Ireland and New Zealand, the IB and Cambridge are all listed.
          </p>
          <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Subject">
            {SUBJECTS.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={course.subject === s}
                onClick={() => setCourseId(COURSES.find((c) => c.subject === s)!.id)}
                className={cn('rounded-full border-2 px-4 py-2 text-sm font-extrabold transition', course.subject === s ? cn('on-pop border-transparent', subjectStyle(s).bg) : 'border-line text-ink-2 hover:border-brand-300 hover:text-ink')}
              >
                {s}
              </button>
            ))}
          </div>
          <Tabs className="mt-4 flex-wrap" value={courseId} onChange={setCourseId} items={COURSES.filter((c) => c.subject === course.subject).map((c) => ({ value: c.id, label: c.shortTitle }))} />
          <p className="mt-4 max-w-3xl text-ink-2">
            {course.description}{' '}
            <a href={coursePath(course)} className="font-bold text-brand hover:underline">
              Read every lesson of {course.title} free
            </a>
          </p>
          <div key={course.id} className="mt-6 grid animate-slide-up gap-4 md:grid-cols-2">
            {course.units.map((u) => (
              <div key={u.id} className="card card-lift flex gap-4 p-5">
                <div className={cn('on-pop flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-display text-xl font-extrabold', subjectStyle(course.subject).bg)}>{u.number}</div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg font-extrabold">{u.title}</h3>
                    {u.outcomes.map((o) => (
                      <span key={o} className="rounded-md bg-surface-2 px-1.5 py-0.5 text-[11px] font-bold text-ink-3">
                        {o}
                      </span>
                    ))}
                  </div>
                  <p className="mt-1 text-sm text-ink-3">{u.description}</p>
                  <p className="mt-2 text-xs font-bold text-ink-3">{u.lessons.length} lessons</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-ink-3 lg:flex-row lg:items-center lg:justify-between sm:px-6">
          <Logo compact />
          <p>Mathematics, chemistry, physics and English for teachers and students.</p>
          <a href={COURSES_PATH} className="text-ink-3 hover:text-ink hover:underline">
            All lessons
          </a>
          <SocialLinks />
          <LegalLinks />
        </div>
      </footer>
    </div>
  );
}

/** Gradileo's own accounts, so visitors (and search engines) can find the explainer videos. */
const SOCIAL = [
  ['YouTube', 'https://www.youtube.com/@Gradileo'],
  ['Facebook', 'https://www.facebook.com/learnwithgradileo'],
] as const;

function SocialLinks() {
  return (
    <nav aria-label="Gradileo elsewhere" className="flex gap-4 text-sm">
      {SOCIAL.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer me" className="text-ink-3 hover:text-ink hover:underline">
          {name}
        </a>
      ))}
    </nav>
  );
}

/** A large press-down button on the dark panels. */
function HeroButton({ tone, busy, onClick, children }: { tone: 'sun' | 'white'; busy?: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={busy}
      className={cn(
        'on-pop inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-2xl px-6 font-extrabold transition hover:-translate-y-0.5 active:translate-y-1 active:shadow-none',
        tone === 'sun' ? 'bg-sun shadow-[0_5px_0_rgb(var(--sun-edge))]' : 'bg-white shadow-[0_5px_0_#CFCAF2]',
      )}
    >
      {busy && <Spinner className="h-4 w-4" />}
      {children}
    </button>
  );
}

function HeroShapes() {
  return (
    <>
      <svg className="float-shape left-[47%] top-7 hidden lg:block" aria-hidden="true" width="64" height="64" viewBox="0 0 70 70">
        <path d="M35 6 L66 60 H4 Z" className="fill-sun" />
      </svg>
      <svg className="float-shape bottom-8 left-[43%] hidden lg:block" style={{ animationDelay: '-2s' }} aria-hidden="true" width="52" height="52" viewBox="0 0 56 56">
        <rect x="6" y="6" width="44" height="44" rx="12" className="fill-coral" />
      </svg>
      <svg className="float-shape -right-5 -top-4" style={{ animationDelay: '-4s' }} aria-hidden="true" width="90" height="90" viewBox="0 0 90 90">
        <circle cx="45" cy="45" r="32" fill="none" strokeWidth="18" className="stroke-mint" />
      </svg>
    </>
  );
}

/** A picture of a live class question: the answers as they come in. */
function ClassAnswers() {
  const bars = [
    ['A', 82, 'bg-mint'],
    ['B', 36, 'bg-coral'],
    ['C', 16, 'bg-sun'],
    ['D', 9, 'bg-sky'],
  ] as const;
  return (
    <div className="flex h-60 items-end gap-4 rounded-4xl bg-[#221A57] p-6 sm:gap-5" role="img" aria-label="Example of live answers: most students chose A, some chose B, a few chose C or D">
      {bars.map(([label, pct, colour], i) => (
        <div key={label} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-2 text-center font-extrabold">
          <span className={cn('block origin-bottom animate-grow rounded-t-xl rounded-b', colour)} style={{ height: `${pct}%`, animationDelay: `${i * 120}ms` }} />
          {label}
        </div>
      ))}
    </div>
  );
}
