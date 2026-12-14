import { describe, expect, it } from 'vitest';
import { checkScript, type Explainer } from './script.ts';

// Every explainer video script in the repository, checked the way the build checks it.
const scripts = import.meta.glob<{ default: Explainer }>('/src/content/*/videos/*.ts', { eager: true });

describe('video scripts', () => {
  it.each(Object.entries(scripts))('%s is a valid script named after its file', (file, mod) => {
    expect(checkScript(mod.default)).toEqual([]);
    expect(file.endsWith(`/${mod.default.id}.ts`)).toBe(true);
    // Every exam question video credits its question (the owner's rule, 19 November 2026).
    // It also writes out the whole question for its YouTube description (the owner's rule, same day).
    if (file.startsWith('/src/content/exams/')) {
      expect(mod.default.exam?.source).toBeTruthy();
      expect(mod.default.exam?.question.trim()).toBeTruthy();
      // Plain text, no TeX: a dollar sign is allowed only as money, before a digit.
      expect(mod.default.exam?.question).not.toMatch(/\\|\$(?!\d)/);
    }
  });
});

// A viewer noticed the "Your turn" answer was always A (14 December 2026), so no course may put
// the right answer in one place most of the time.
describe('quiz answer positions', () => {
  const byCourse = new Map<string, number[]>();
  for (const [file, mod] of Object.entries(scripts)) {
    const course = file.split('/')[3];
    for (const scene of mod.default.scenes) {
      for (const el of [...(scene.main ?? []), ...((scene as { side?: unknown[] }).side ?? [])] as Array<{ kind?: string; answer?: number }>) {
        if (el.kind === 'try' && typeof el.answer === 'number') byCourse.set(course, [...(byCourse.get(course) ?? []), el.answer]);
      }
    }
  }
  it.each([...byCourse].filter(([, answers]) => answers.length >= 12))('%s spreads its right answers over the choices', (_course, answers) => {
    const most = Math.max(...[0, 1, 2, 3].map((i) => answers.filter((a) => a === i).length));
    expect(most / answers.length).toBeLessThanOrEqual(0.5);
  });
});
