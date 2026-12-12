import { courseOfLesson, lessonById, unitById } from '../../engine/curriculum/index.ts';
import type { CourseMeta } from '../../engine/types.ts';
import { BRAND, type ExamSource } from './script.ts';
import { clock } from './timeline.ts';

export const SITE = 'https://gradileo.com/';

/**
 * The line under each lesson video's summary that asks viewers to subscribe (owner's choice, 12 December
 * 2026); the link opens YouTube's subscribe prompt.
 */
export const SUBSCRIBE = 'New lessons every day. Subscribe: https://www.youtube.com/@Gradileo?sub_confirmation=1';

/**
 * A description already on YouTube with the subscribe line put where youtubeFields puts it, just after
 * the summary (the first paragraph, or the second after an exam video's question). Undefined when it
 * has the line already, or is not a lesson's (no "Level:" line, as on the channel's tour).
 */
export function withSubscribeLine(description: string): string | undefined {
  const text = description.replace(/\r\n/g, '\n');
  if (text.includes(SUBSCRIBE) || !/^Level: /m.test(text)) return undefined;
  const paragraphs = text.split('\n\n');
  const at = paragraphs[0].startsWith('The question:') ? 2 : 1;
  return [...paragraphs.slice(0, at), SUBSCRIBE, ...paragraphs.slice(at)].join('\n\n');
}


/**
 * What a course covers, in words used around the world: Gradileo is for learners in every
 * English-speaking country, so the YouTube text leads with the topic and the level, and names the
 * course by its grade and stream.
 */
const KIND: Record<string, string> = {
  'math-10-3': 'workplace mathematics',
  'math-20-3': 'workplace mathematics',
  'math-30-3': 'workplace mathematics',
  'math-10-4': 'everyday mathematics',
  'math-20-4': 'everyday mathematics',
  'math-20-1': 'pre-calculus',
  'math-30-1': 'pre-calculus',
  'math-20-2': 'mathematics',
  'math-30-2': 'mathematics',
  'math-31': 'calculus',
};

/**
 * "Grade 12 / Year 13 · pre-calculus": the grade, the year it is in the UK, and the kind of course.
 * A lesson with its own level (More Mathematics Topics spans Grades 6 to 12) gives its `grade`.
 */
export function levelOf(course: CourseMeta, grade = course.grade): string {
  return `Grade ${grade} / Year ${grade + 1} · ${KIND[course.id] ?? course.subject.toLowerCase()}`;
}

/** YouTube refuses "<" and ">" in titles, descriptions and tags; the full-width signs look the same. */
const safe = (s: string) => s.replace(/</g, '＜').replace(/>/g, '＞');

/** YouTube takes a title of at most 100 characters. */
const TITLE_MAX = 100;

/**
 * The title with the brand when it fits, else without it. A title too long even then ("Topic,
 * Part 2: the part's own name") keeps the topic and the part and drops the part's name; one with
 * no such part is cut at a word, so YouTube never refuses the upload.
 */
export function youtubeTitle(title: string): string {
  const fits = (t: string) => t.length <= TITLE_MAX;
  const branded = `${title} | ${BRAND}`;
  if (fits(branded)) return branded;
  if (fits(title)) return title;
  const head = title.split(': ')[0];
  if (head !== title && fits(head)) return fits(`${head} | ${BRAND}`) ? `${head} | ${BRAND}` : head;
  return `${title.slice(0, TITLE_MAX - 1).replace(/\s+\S*$/, '')}…`;
}

interface Video {
  title: string;
  summary: string;
  lessonId: string;
  /** Tags of a video that teaches no lesson (the introduction). */
  tags?: string[];
  /** An exam question video: its source and licence, and the lesson it practises. */
  exam?: ExamSource;
  /** Credit lines for material made by others (3D models under CC BY, say). */
  credits?: string[];
}

export interface YoutubeFields {
  title: string;
  description: string;
  tags: string[];
}

/** The title, description and tags for YouTube, with the chapters as listed there. */
export function youtubeFields(x: Video, chapters: Array<{ title: string; t: number }> | null): YoutubeFields {
  // An exam question video is filed under the lesson it practises.
  const lessonId = x.lessonId || x.exam?.lesson || '';
  const lesson = lessonById(lessonId);
  const course = courseOfLesson(lessonId);
  const unit = lesson ? unitById(lesson.unitId) : undefined;
  const grade = lesson?.grade ?? course?.grade ?? 0;
  // An exam question video opens with the whole question, since people search for it word for word.
  const question = x.exam
    ? ['The question:', x.exam.question.trim(), ...(x.exam.choices ?? []).map((c, i) => `(${String.fromCharCode(65 + i)}) ${c}`), '']
    : [];
  const description = [
    ...question,
    x.summary,
    ...(lesson ? ['', SUBSCRIBE] : []),
    ...(x.exam ? ['', `Source: ${x.exam.source}. ${x.exam.licence}.${x.exam.url ? ` ${x.exam.url}` : ''}`] : []),
    ...(x.credits?.length ? ['', ...x.credits] : []),
    ...(unit || course ? ['', ...(unit ? [`Topic: ${unit.title}`] : []), ...(course ? [`Level: ${levelOf(course, grade)}`] : [])] : []),
    ...(chapters ? ['', 'Chapters', ...chapters.map((c) => `${clock(c.t)} ${c.title}`)] : []),
    '',
    lesson ? `Practise this topic with instant feedback on ${BRAND}: ${SITE}` : `Try ${BRAND}: ${SITE}`,
    ...(course && lesson ? ['', 'Course', `${course.title}, lesson ${lesson.number}: ${lesson.title}`] : []),
  ].join('\n');
  // Mathematics is tagged both ways ("math" and "maths"); chemistry and English by their own name.
  const maths = !course || course.subject === 'Mathematics';
  const [us, uk] = maths ? ['math', 'maths'] : [course.subject.toLowerCase(), course.subject.toLowerCase()];
  const tags = [
    BRAND,
    us,
    uk,
    unit?.title,
    lesson?.title,
    course && KIND[course.id],
    course && `Grade ${grade} ${us}`,
    course && `Year ${grade + 1} ${uk}`,
    course && (grade >= 9 ? `high school ${us}` : grade >= 6 ? `middle school ${us}` : `elementary ${us}`),
    ...(x.exam ? ['exam question', 'worked solution', 'step by step'] : ['explainer']),
    course?.shortTitle,
    ...(x.tags ?? []),
  ]
    // YouTube splits tags at commas, so a comma inside one ("Decimals, Percents and Money") goes.
    .map((t) => t && safe(t.replace(/,/g, '')))
    .filter((t, i, all): t is string => Boolean(t) && all.indexOf(t) === i);
  return { title: safe(youtubeTitle(x.title)), description: safe(description), tags };
}

/** The YouTube text file that goes with each video, to paste into YouTube Studio. */
export function youtubeText(x: Video, chapters: Array<{ title: string; t: number }> | null): string {
  const { title, description, tags } = youtubeFields(x, chapters);
  return [
    `TITLE (${title.length}/100 characters)`,
    title,
    '',
    'DESCRIPTION',
    description,
    '',
    'TAGS',
    tags.join(', '),
    '',
    'Upload the captions (captions.srt, English) and the thumbnail (thumbnail.png) with the video.',
  ].join('\n');
}

/**
 * The YouTube title, description and tags written in a video's youtube.txt (youtubeText writes
 * it). An exam question video has no record in videos.json, so its YouTube text is read
 * back from the file made when it was rendered.
 */
export function fieldsFromText(text: string): YoutubeFields {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const titleAt = lines.findIndex((l) => /^TITLE \(\d+\/100 characters\)$/.test(l));
  const descAt = lines.indexOf('DESCRIPTION');
  const tagsAt = lines.lastIndexOf('TAGS');
  if (titleAt < 0 || descAt < 0 || tagsAt < descAt) throw new Error('youtube.txt has no TITLE, DESCRIPTION and TAGS');
  const title = lines[titleAt + 1].trim();
  const description = lines.slice(descAt + 1, tagsAt).join('\n').trim();
  const tags = lines[tagsAt + 1].split(',').map((t) => t.trim()).filter(Boolean);
  if (!title || !description) throw new Error('youtube.txt has an empty title or description');
  return { title, description, tags };
}
