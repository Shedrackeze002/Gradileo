import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Tex } from '@/components/math/Markdown.tsx';
import { Confetti } from '@/components/ui/index.ts';
import { subjectStyle } from '@/features/shared/subjects.ts';
import { cn } from '@/lib/cn.ts';

interface Question {
  subject: string;
  prompt: string;
  /** Shown after the prompt, set as maths. */
  tex?: string;
  choices: { text?: string; tex?: string; hint?: string }[];
  answer: number;
  why: string;
}

const QUESTIONS: Question[] = [
  {
    subject: 'Mathematics',
    prompt: 'Write this in simplest form:',
    tex: '\\sqrt{72}',
    choices: [
      { tex: '6\\sqrt{2}' },
      { tex: '2\\sqrt{18}', hint: 'That is equal, but 18 still has the perfect square 9 inside it.' },
      { tex: '3\\sqrt{8}', hint: 'That is equal, but 8 still has the perfect square 4 inside it.' },
      { tex: '36\\sqrt{2}', hint: 'The 36 leaves the root as its square root.' },
    ],
    answer: 0,
    why: '72 is 36 times 2, and the square root of 36 is 6.',
  },
  {
    subject: 'Chemistry',
    prompt: 'How many moles are in 36 g of water? Its molar mass is 18 g/mol.',
    choices: [
      { text: '0.5 mol', hint: 'Divide the mass by the molar mass, in that order.' },
      { text: '18 mol', hint: '18 is the molar mass. How many of those fit into 36 g?' },
      { text: '2.0 mol' },
      { text: '648 mol', hint: 'Dividing gives the moles, not multiplying.' },
    ],
    answer: 2,
    why: '36 g divided by 18 g/mol is 2.0 mol.',
  },
  {
    subject: 'Physics',
    prompt: 'What net force gives a 2 kg cart an acceleration of 3 m/s²?',
    choices: [
      { text: '1.5 N', hint: 'Newton’s second law multiplies mass by acceleration.' },
      { text: '6 N' },
      { text: '5 N', hint: 'Mass and acceleration are multiplied, not added.' },
      { text: '0.67 N', hint: 'Newton’s second law multiplies mass by acceleration.' },
    ],
    answer: 1,
    why: 'F = ma, so 2 kg times 3 m/s² is 6 N.',
  },
  {
    subject: 'English',
    prompt: 'Which word is the verb in “The dog barked at the door”?',
    choices: [
      { text: 'dog', hint: 'The dog is who did it. Which word says what it did?' },
      { text: 'door', hint: 'The door is a thing. Which word is an action?' },
      { text: 'at', hint: '“At” links the barking to the door. Which word is the action?' },
      { text: 'barked' },
    ],
    answer: 3,
    why: '“Barked” says what the dog did, so it is the verb.',
  },
];

/** A real question a visitor can answer before signing up. */
export function HeroQuiz() {
  const [index, setIndex] = useState(0);
  const [tried, setTried] = useState<number[]>([]);
  const q = QUESTIONS[index];
  const solved = tried.includes(q.answer);
  const last = tried[tried.length - 1];
  const next = () => {
    setTried([]);
    setIndex((i) => (i + 1) % QUESTIONS.length);
  };
  return (
    <div className="relative min-w-0 rounded-4xl bg-surface p-5 text-ink shadow-[0_12px_0_rgb(46_31_176)] sm:p-7">
      {solved && <Confetti key={index} />}
      <div className="flex items-center justify-between gap-3">
        <span className="font-bold text-brand">Try one now</span>
        <span className={cn('on-pop rounded-full px-3 py-1 text-xs font-extrabold', subjectStyle(q.subject).bg)}>{q.subject}</span>
      </div>
      <h2 className="mt-2 text-2xl font-extrabold leading-snug sm:text-[28px]">
        {q.prompt} {q.tex && <Tex tex={q.tex} />}
      </h2>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">
        {q.choices.map((c, i) => {
          const picked = tried.includes(i);
          const right = picked && i === q.answer;
          return (
            <button
              key={`${index}-${i}`}
              type="button"
              disabled={solved || picked}
              onClick={() => setTried((t) => [...t, i])}
              className={cn(
                'min-h-[4.75rem] rounded-2xl border-[3px] px-2 font-display text-2xl font-bold transition disabled:cursor-default',
                !picked && !solved && 'border-line-strong bg-surface shadow-[0_5px_0_rgb(var(--line-strong))] hover:-translate-y-0.5 hover:border-brand hover:shadow-[0_7px_0_rgb(var(--brand))] active:translate-y-1 active:shadow-none',
                right && 'animate-boing border-good bg-good-soft text-good-ink shadow-[0_5px_0_rgb(var(--good))]',
                picked && !right && 'animate-shake border-bad bg-bad-soft text-bad-ink shadow-[0_5px_0_rgb(var(--bad))]',
                solved && !picked && 'border-line opacity-50',
              )}
            >
              {c.tex ? <Tex tex={c.tex} /> : c.text}
              {right && <span className="sr-only"> (correct)</span>}
              {picked && !right && <span className="sr-only"> (not right)</span>}
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        {solved ? (
          <div className="mt-4 flex animate-slide-up flex-wrap items-center justify-between gap-3 rounded-2xl bg-good-soft px-4 py-3 text-good-ink">
            <p className="font-semibold">Correct. {q.why}</p>
            <button type="button" onClick={next} className="inline-flex items-center gap-1.5 rounded-xl bg-surface px-3 py-2 text-sm font-bold text-ink">
              Next question <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        ) : last !== undefined ? (
          <p key={last} className="mt-4 animate-slide-up rounded-2xl bg-bad-soft px-4 py-3 font-semibold text-bad-ink">
            Nearly. {q.choices[last].hint}
          </p>
        ) : (
          <p className="mt-4 text-sm text-ink-3">Pick an answer. A wrong one gives you a hint and another go.</p>
        )}
      </div>
    </div>
  );
}
