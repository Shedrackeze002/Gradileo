import { describe, expect, it } from 'vitest';
import { getCourse } from '../../engine/curriculum/index.ts';
import { fieldsFromText, levelOf, SUBSCRIBE, withSubscribeLine, youtubeFields, youtubeText, youtubeTitle } from './youtube-text.ts';

const video = { title: 'Percents of Money, Part 1: Percent of an Amount and Tips', summary: 'Finding a percent of an amount.', lessonId: 'm104-3-3' };
const chapters = [
  { title: 'Introduction', t: 0 },
  { title: 'Tips', t: 63 },
  { title: 'Summary', t: 129 },
];

describe('youtubeText', () => {
  const text = youtubeText(video, chapters);
  const lines = text.split('\n');

  it('leads the title with the topic and names no course', () => {
    expect(lines[1]).toBe('Percents of Money, Part 1: Percent of an Amount and Tips | Gradileo');
    expect(lines[0]).toBe(`TITLE (${lines[1].length}/100 characters)`);
  });

  it('gives the topic and the level in words used around the world', () => {
    expect(text).toContain('Topic: Decimals, Percents and Money');
    expect(text).toContain('Level: Grade 10 / Year 11 · everyday mathematics');
    expect(text).toContain('Chapters\n0:00 Introduction\n1:03 Tips\n2:09 Summary');
  });

  it('names the course by its grade and stream, and no province or course code', () => {
    expect(text).toContain('Course\nGrade 10 Mathematics: Essentials, lesson 3.3: Percent in Everyday Life');
    expect(text).not.toMatch(/Alberta|10-4/);
  });

  it('keeps commas out of tags, since YouTube splits tags at commas', () => {
    const tags = lines[lines.indexOf('TAGS') + 1].split(', ');
    expect(tags).toContain('Decimals Percents and Money');
    expect(tags).toContain('Year 11 maths');
    expect(new Set(tags).size).toBe(tags.length);
  });

  it('drops the brand from a title that would pass 100 characters, and leaves out empty chapters', () => {
    const long = youtubeText({ ...video, title: 'A'.repeat(95) }, null);
    expect(long.split('\n')[1]).toBe('A'.repeat(95));
    expect(long).not.toContain('Chapters');
  });

  it('keeps the topic and the part of a title too long even without the brand, so YouTube takes it', () => {
    // Math 30-1 lesson 6.4, part 2: 111 characters, which YouTube refused on 4 November 2026.
    const title = 'Solving Trigonometric Equations Using Identities, Part 2: Square Roots, Impossible Values and Calculator Values';
    expect(youtubeTitle(title)).toBe('Solving Trigonometric Equations Using Identities, Part 2 | Gradileo');
    const plain = youtubeTitle(`${'word '.repeat(30)}end`);
    expect(plain.length).toBeLessThanOrEqual(100);
    expect(plain.endsWith('word…')).toBe(true);
  });
});

describe('youtubeFields', () => {
  it('gives the same title, description and tags as the text file', () => {
    const f = youtubeFields(video, chapters);
    const text = youtubeText(video, chapters);
    expect(text).toContain(`${f.title}\n\nDESCRIPTION\n${f.description}\n\nTAGS\n${f.tags.join(', ')}`);
  });

  it('describes a video about Gradileo itself with its own tags and no course', () => {
    const f = youtubeFields({ title: 'A Math Platform for Students, Teachers and Parents', summary: 'A tour of Gradileo.', lessonId: '', tags: ['AI tutor', 'report cards'] }, chapters);
    expect(f.description).toContain('Try Gradileo: https://gradileo.com/');
    expect(f.description).not.toMatch(/Topic:|Level:|Curriculum|Practise this topic/);
    expect(f.description).toMatch(/^A tour of Gradileo\.\n\nChapters\n/);
    expect(f.tags).toEqual(['Gradileo', 'math', 'maths', 'explainer', 'AI tutor', 'report cards']);
  });

  it('swaps the "<" and ">" that YouTube refuses for full-width signs', () => {
    const f = youtubeFields({ ...video, title: 'When x < 2', summary: 'Solve 0° ≤ θ < 360° and |r| > 1.' }, null);
    expect(f.title).toBe('When x ＜ 2 | Gradileo');
    expect(f.description).toContain('Solve 0° ≤ θ ＜ 360° and |r| ＞ 1.');
    expect(f.description).not.toMatch(/[<>]/);
  });
});

describe('levelOf', () => {
  it('names the grade, the UK year and the kind of course', () => {
    expect(levelOf(getCourse('math-30-1')!)).toBe('Grade 12 / Year 13 · pre-calculus');
    expect(levelOf(getCourse('math-7')!)).toBe('Grade 7 / Year 8 · mathematics');
    expect(levelOf(getCourse('math-more')!, 6)).toBe('Grade 6 / Year 7 · mathematics');
  });
  it('tags chemistry and English videos with their own subject, not mathematics', () => {
    const chem = youtubeFields({ title: 'The Particle Model', summary: 'States of matter.', lessonId: 'c10-1-1' }, null);
    expect(chem.tags).toContain('chemistry');
    expect(chem.tags).toContain('Grade 10 chemistry');
    expect(chem.tags).toContain('high school chemistry');
    expect(chem.tags.filter((t) => /\bmaths?\b/i.test(t))).toEqual([]);
  });
  it('gives an exam question video its source and licence, filed under the lesson it practises', () => {
    const exam = {
      lesson: 'p20-2-4',
      source: 'OpenStax, Physics, section 5.4',
      licence: 'CC BY 4.0',
      url: 'https://openstax.org/books/physics/pages/5-4-inclined-planes',
      question: 'A skier with a mass of 67 kg is skiing down a snowy slope with an incline of 37°. Find the friction if the coefficient of kinetic friction is 0.07.',
      choices: ['27.66 N', '34.70 N', '36.71 N', '45.96 N'],
    };
    const f = youtubeFields({ title: 'A Skier on a Slope', summary: 'Kinetic friction on a slope.', lessonId: '', exam }, null);
    // The whole question comes first, with its choices, so a search for it finds the video.
    expect(f.description).toMatch(/^The question:\nA skier with a mass of 67 kg .* is 0\.07\.\n\(A\) 27\.66 N\n\(B\) 34\.70 N\n\(C\) 36\.71 N\n\(D\) 45\.96 N\n\nKinetic friction on a slope\./);
    expect(f.description).toContain(`\n\n${SUBSCRIBE}\n\n`);
    expect(f.description).toContain('Source: OpenStax, Physics, section 5.4. CC BY 4.0. https://openstax.org/books/physics/pages/5-4-inclined-planes');
    expect(f.description).toContain('Level: Grade 11');
    expect(f.tags).toContain('exam question');
    expect(f.tags).not.toContain('explainer');
  });
});

describe('fieldsFromText', () => {
  it('reads back the title, description and tags that youtubeText writes', () => {
    const exam = {
      ...video,
      lessonId: '',
      exam: { lesson: 'm104-3-3', source: 'A test source', licence: 'CC BY 4.0', url: 'https://example.org/', question: 'What is 15% of 40?', choices: ['4', '6'] },
    };
    expect(fieldsFromText(youtubeText(exam, chapters))).toEqual(youtubeFields(exam, chapters));
    expect(fieldsFromText(youtubeText(video, null))).toEqual(youtubeFields(video, null));
  });

  it('refuses a file that is not a YouTube text', () => {
    expect(() => fieldsFromText('hello')).toThrow();
  });

  it('puts the subscribe line into a description already on YouTube where youtubeFields puts it', () => {
    const course = getCourse('math-10c')!;
    const lessonId = course.units[0].lessons[0];
    const x = { title: 'Units', summary: 'Choosing units.', lessonId };
    const before = youtubeFields(x, [{ title: 'Introduction', t: 0 }]).description.replace(`${SUBSCRIBE}\n\n`, '');
    expect(before).not.toContain(SUBSCRIBE);
    expect(withSubscribeLine(before)).toBe(youtubeFields(x, [{ title: 'Introduction', t: 0 }]).description);
    expect(withSubscribeLine(withSubscribeLine(before)!)).toBeUndefined();
    const exam = 'The question:\nWhat is 2 + 2?\n(A) 4\n\nAdding.\n\nSource: OpenStax.\n\nLevel: Grade 5';
    expect(withSubscribeLine(exam)).toBe(`The question:\nWhat is 2 + 2?\n(A) 4\n\nAdding.\n\n${SUBSCRIBE}\n\nSource: OpenStax.\n\nLevel: Grade 5`);
    expect(withSubscribeLine('A tour of Gradileo.\n\nChapters\n0:00 Start')).toBeUndefined();
  });
});
