/**
 * YouTube Shorts made from lesson questions (owner's choice, 12 December 2026): a "Can you solve this?"
 * question, a countdown, the answer with its working, and a closing card naming the full lesson.
 *
 * Every lesson video whose "Your turn" scene asks a multiple-choice question can become a Short: the
 * question, choices and working come from its `try` card, and the narration from the scene's own
 * lines (the question without "Your turn" and "Pause the video…", then the answer). The five Shorts
 * the owner approved are written out by hand in video/shorts/samples.json and go first. A chemistry
 * or physics lesson in the paper style also lends the Short a muted stretch of its animation.
 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { courseOfLesson, lessonById } from '../../engine/curriculum/index.ts';
import type { El, Explainer, TryEl } from '../../src/video/script.ts';
import { rich as stageRich } from '../../src/video/stage/tex.ts';
import { speechText } from '../../src/video/words.ts';
import { MANIFEST, SCRIPT_FILES } from './catalog.ts';

export interface ShortSpec {
  /** short-<lesson video id>. */
  id: string;
  /** The lesson video the question comes from. */
  lesson: string;
  /** "Grade 11 Chemistry · Boyle's law". */
  label: string;
  /** The topic alone, for the YouTube title. */
  topic: string;
  lessonTitle: string;
  subject: string;
  /** A stretch of the lesson's own video to show, muted, from this second. */
  clip: { from: number } | null;
  /** A clock turning through some hours while the answer is read (clock arithmetic). */
  clock?: { start: number; hours: number };
  /** HTML (from Markdown with $…$ maths). */
  question: string;
  choices: string[];
  answer: number;
  working: string;
  say: { question: string; answer: string };
}

const ROOT = path.resolve(import.meta.dirname, '../..');

/**
 * The stage's colours for the dark style (which is what tex.ts picks outside a browser), each with
 * its paper colour, since a Short is drawn on the paper page.
 */
const PAPER_TONE: Record<string, string> = {
  '#FFD166': '#C27C0E',
  '#FF8A4C': '#E0592A',
  '#4DA3FF': '#2F6FEB',
  '#F472B6': '#D23F86',
  '#A78BFA': '#6D4AFF',
  '#34D399': '#0E9468',
  '#F87171': '#D64545',
};

/**
 * Text from a lesson as HTML, made the way the lesson's own video makes it (Markdown, $…$ maths with
 * the stage's macros, \$ money, [[tone:words]]), with the paper colours. Throws when the text does
 * not render, so a lesson with broken text never becomes a Short.
 */
export function rich(text: string): string {
  return stageRich(text).replace(/#[0-9A-F]{6}/gi, (hex) => PAPER_TONE[hex.toUpperCase()] ?? hex);
}

const SUBJECT: Record<string, string> = { Mathematics: 'Maths' };

/** A lesson title's topic: "Boyle's Law, Part 1: Pressure and Volume" is "Boyle's Law". */
const topicOf = (title: string) => title.split(/, Part \d+|: /)[0].trim();

/** The question as said in the lesson, without "Your turn." before it or "Pause the video…" after it. */
export function spokenQuestion(say: string): string | undefined {
  const q = say
    .replace(/^Your turn[.,!:]?\s*/i, '')
    .replace(/\s*(Pause the video|Pause here|Pause it|Pause now)[^.!?]*[.!?]\s*$/i, '')
    .trim();
  return q && !/^pause\b/i.test(q) ? q : undefined;
}

/** The Short for a lesson video, made from its "Your turn" question; undefined when it has none to use. */
export async function autoSpec(video: string): Promise<ShortSpec | undefined> {
  const file = SCRIPT_FILES.get(video);
  const entry = MANIFEST[video];
  if (!file || !entry) return undefined;
  const x = (await import(file)).default as Explainer;
  if (x.exam) return undefined;
  const scene = x.scenes.find((s) => s.chapter === 'Your turn');
  const els: El[] = scene ? [...(scene.main ?? []), ...(scene.left ?? []), ...(scene.right ?? [])] : [];
  const card = els.find((e): e is TryEl => e.kind === 'try' && Array.isArray(e.choices) && e.choices.length >= 2 && typeof e.answer === 'number');
  if (!scene || !card || scene.lines.length < 2) return undefined;
  const said = spokenQuestion(scene.lines[0].say);
  if (!said) return undefined;
  const course = courseOfLesson(entry.lessonId);
  if (!course) return undefined;
  const grade = lessonById(entry.lessonId)?.grade ?? course.grade;
  const subject = SUBJECT[course.subject] ?? course.subject;
  const topic = topicOf(entry.title);
  // Science lessons in the paper style move from their first teaching chapter on.
  const animated = x.style === 'paper' && (course.subject === 'Chemistry' || course.subject === 'Physics');
  const teach = entry.chapters[1]?.t;
  let question: string, choices: string[], working: string;
  try {
    [question, choices, working] = [rich(card.prompt), card.choices!.map(rich), rich(card.working ?? '')];
  } catch {
    return undefined;
  }
  return {
    id: `short-${video}`,
    lesson: video,
    label: `Grade ${grade} ${subject} · ${topic}`,
    topic,
    lessonTitle: entry.title,
    subject: course.subject,
    clip: animated && teach !== undefined ? { from: Math.round(teach) } : null,
    question,
    choices,
    answer: card.answer as number,
    working,
    say: { question: said, answer: scene.lines.slice(1).map((l) => l.say).join(' ') },
  };
}

/** The approved samples, written by hand. */
export function samples(): ShortSpec[] {
  return JSON.parse(readFileSync(path.join(ROOT, 'video/shorts/samples.json'), 'utf8')) as ShortSpec[];
}

/** A steady shuffle: the same order every run, but courses and units mixed. */
const hash = (s: string) => createHash('sha1').update(s).digest().readUInt32BE(0);

/**
 * Every Short in the order they go up: the samples, then one from each subject in turn (maths,
 * chemistry, physics, English), each subject's lessons in a steady shuffled order.
 */
export function queue(): string[] {
  const first = samples().map((s) => s.lesson);
  const bySubject = new Map<string, string[]>();
  for (const id of Object.keys(MANIFEST)) {
    if (first.includes(id) || !SCRIPT_FILES.has(id)) continue;
    const subject = courseOfLesson(MANIFEST[id].lessonId)?.subject;
    if (!subject) continue;
    bySubject.set(subject, [...(bySubject.get(subject) ?? []), id]);
  }
  for (const ids of bySubject.values()) ids.sort((a, b) => hash(a) - hash(b) || a.localeCompare(b));
  const order = ['Mathematics', 'Chemistry', 'Physics', 'English', ...[...bySubject.keys()].sort()].filter((s, i, a) => a.indexOf(s) === i && bySubject.has(s));
  const out = [...first];
  for (let i = 0; order.some((s) => i < bySubject.get(s)!.length); i++) for (const s of order) if (i < bySubject.get(s)!.length) out.push(bySubject.get(s)![i]);
  return out;
}

/** The Short for a lesson video: its sample when there is one, else made from the lesson. */
export async function specFor(video: string): Promise<ShortSpec | undefined> {
  return samples().find((s) => s.lesson === video) ?? (await autoSpec(video));
}

/** What the narrator says, in order: the question, the pause, the answer, the closing line. */
export function narration(spec: ShortSpec): string[] {
  return [
    `Can you solve this? ${spec.say.question}`,
    'Pause the video, and pick an answer.',
    spec.say.answer,
    'Learn the whole topic in the full lesson on the Gradileo channel, and subscribe for a new question every day.',
  ].map(speechText);
}

/** The YouTube title, description and tags of a Short. */
export function shortText(spec: ShortSpec, lessonYoutubeId: string | undefined, subscribe: string, site: string) {
  // The title keeps its "#shorts" however long the topic is (YouTube allows 100 characters).
  const room = 100 - 'Can you solve this?  #shorts'.length;
  const topic = spec.topic.length <= room ? spec.topic : `${spec.topic.slice(0, room - 1).replace(/\s+\S*$/, '')}…`;
  const title = `Can you solve this? ${topic} #shorts`;
  const description = [
    `${spec.label}. ${spec.say.question}`,
    '',
    `Full lesson: ${spec.lessonTitle}${lessonYoutubeId ? ` https://youtu.be/${lessonYoutubeId}` : ''}`,
    '',
    subscribe,
    '',
    `Practise this topic with instant feedback on Gradileo: ${site}`,
    '',
    `#shorts #${spec.subject.toLowerCase()}`,
  ]
    .join('\n')
    .replace(/</g, '＜')
    .replace(/>/g, '＞');
  const tags = ['Gradileo', 'shorts', spec.topic, spec.subject.toLowerCase(), 'quiz', 'can you solve this'];
  return { title: title.replace(/</g, '＜').replace(/>/g, '＞'), description, tags };
}
