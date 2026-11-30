import { afterEach, describe, expect, it, vi } from 'vitest';
import type { CustomQuestion } from '../assemble.ts';
import { answerCheckPrompt, applyAnswerChecks, draftInRounds, draftSize, checkValue, draftAssignment, draftContext, draftPrompt, normalizeDraftRequest, normalizeRegenerateRequest, offlineDraft, parseDraft, parseRegenerated, regenerateQuestion, regeneratePrompt, repairLatex, sameQuestion, withoutRepeats, writtenFormatOf, type DraftRequest, type RegenerateRequest } from './builder.ts';

const request = (patch: Partial<DraftRequest> = {}): DraftRequest => ({
  type: 'homework',
  lessonIds: ['m8-1-3'],
  count: 8,
  difficulty: 'mixed',
  formats: ['generated', 'choice', 'short', 'written'],
  focusWeak: false,
  notes: '',
  ...patch,
});
const ctx = draftContext('math-8', ['m8-1-3'], new Map([['m8-pythagoras-leg', 0.3]]));
let n = 0;
const ids = (prefix: string) => `${prefix}${++n}`;

describe('a teacher’s request', () => {
  it('keeps only the course’s lessons and the formats it knows, within limits', () => {
    const r = normalizeDraftRequest({ type: 'quiz', lessonIds: ['m8-1-3', 'm10c-1-1', 'nope', 'm8-1-3'], count: 500, difficulty: 'odd', formats: ['choice', 'essay'], focusWeak: true, notes: 'x'.repeat(900) }, 'math-8');
    expect(r).toMatchObject({ type: 'quiz', lessonIds: ['m8-1-3'], count: 40, difficulty: 'mixed', formats: ['choice'], focusWeak: true });
    expect(r.notes).toHaveLength(600);
    expect(() => normalizeDraftRequest({ lessonIds: ['m10c-1-1'], formats: ['choice'] }, 'math-8')).toThrow(/lesson/);
    expect(() => normalizeDraftRequest({ lessonIds: ['m8-1-3'], formats: [] }, 'math-8')).toThrow(/kind of question/);
  });

  it('describes the lessons’ skills with the class’s mastery, and no student names', () => {
    expect(ctx.lessons[0].skills.map((s) => [s.id, s.mastery])).toEqual([['m8-pythagoras-hypotenuse', null], ['m8-pythagoras-leg', 0.3]]);
    const p = draftPrompt(request({ focusWeak: true }), ctx);
    expect(p.system).toMatch(/Exactly 8 questions in all/);
    expect(p.system).toMatch(/low class mastery/);
    expect(p.user).toContain('"id":"m8-pythagoras-leg"');
    expect(p.user).toContain('"mastery":0.3');
  });

  it('names the course’s subject', () => {
    expect(ctx.subject).toBe('Mathematics');
    expect(draftPrompt(request(), ctx).system).toMatch(/^You help a mathematics teacher/);
    expect(draftPrompt(request(), { ...ctx, subject: 'Chemistry' }).system).toMatch(/^You help a chemistry teacher/);
    const one: RegenerateRequest = { type: 'homework', format: 'short', skillId: 'm8-pythagoras-leg', lessonIds: ['m8-1-3'], current: 'A 10 m ladder…', notes: '' };
    expect(regeneratePrompt(one, { ...ctx, subject: 'Chemistry' }).system).toMatch(/^You help a chemistry teacher/);
  });
});

describe('the draft without the AI', () => {
  it('spreads the questions over the skills, the weakest first when asked', () => {
    const d = offlineDraft(request({ count: 5, focusWeak: true }), ctx);
    expect(d.sections).toEqual([
      { skillId: 'm8-pythagoras-leg', count: 3, difficulty: 'mixed' },
      { skillId: 'm8-pythagoras-hypotenuse', count: 2, difficulty: 'mixed' },
    ]);
    expect(d.title).toMatch(/^Homework: 1\.3 /);
    expect(offlineDraft(request({ count: 3, difficulty: 'harder' }), ctx).sections.every((s) => s.difficulty === 3)).toBe(true);
  });
});

describe('the AI’s draft', () => {
  const raw = {
    title: 'Homework: Right Triangles',
    instructions: 'Show your working.',
    rationale: 'Mostly generated practice, plus a word problem.',
    sections: [
      { skillId: 'm8-pythagoras-hypotenuse', count: 3, difficulty: 2 },
      { skillId: 'm8-pythagoras-leg', count: 2, difficulty: 'mixed' },
      { skillId: 'not-a-skill', count: 4, difficulty: 1 },
    ],
    questions: [
      { format: 'choice', skillId: 'm8-pythagoras-hypotenuse', prompt: 'Which side is the hypotenuse?', choices: ['$AB$', '$BC$', '$AC$', 'None'], correct: 2, solution: 'It is opposite the right angle. Therefore, choice $2$ is correct.' },
      { format: 'short', skillId: 'm8-pythagoras-leg', prompt: 'A ladder…', value: 8, check: 'sqrt(100-36)', solution: '…' },
      { format: 'short', prompt: 'Legs 6 and 8: the hypotenuse?', value: 10, check: '(6^2 + 8^2)^(1/2)', solution: '$\frac{1}{2}$' },
      { format: 'short', prompt: 'Wrong one', value: 12, check: '(6^2 + 8^2)^(1/2)' },
      { format: 'short', prompt: 'Name the longest side', accepted: ['hypotenuse', 'the hypotenuse'] },
      { format: 'written', prompt: 'Explain why 5, 12, 13 is a right triangle.', points: 3, solution: '25 + 144 = 169. 1 point for each square, 1 for the conclusion.' },
      { format: 'essay', prompt: 'Not asked for' },
    ],
  };

  it('keeps what checks out and says what it left out', () => {
    const { draft, dropped } = parseDraft(raw, request({ count: 9 }), ctx, ids);
    expect(draft.sections.map((s) => s.skillId)).toEqual(['m8-pythagoras-hypotenuse', 'm8-pythagoras-leg']);
    expect(draft.custom.map((q) => q.kind)).toEqual(['mc', 'numeric', 'text', 'manual']);
    const mc = draft.custom[0];
    expect(mc.correct).toBe(mc.choices![2].id);
    // "Choice 2" (an index from 0) would only confuse a student reading the solution.
    expect(mc.solution).toBe('It is opposite the right angle.');
    expect(draft.custom.every((q) => q.aiWritten)).toBe(true);
    expect(draft.custom[3].points).toBe(3);
    // "sqrt(…)" is not plain arithmetic, the 12 does not match its working, and the essay was not asked for.
    expect(dropped.join(' | ')).toMatch(/Question 2: no arithmetic check[\s\S]*Question 4: its answer \(12\) does not match its working \(10\)[\s\S]*Question 7: a format you did not ask for/);
    expect(draft.sections.reduce((t, s) => t + s.count, 0) + draft.custom.length).toBe(9);
  });

  it('trims or tops up to the number of questions asked for', () => {
    const trimmed = parseDraft(raw, request({ count: 4 }), ctx, ids).draft;
    expect(trimmed.sections.reduce((t, s) => t + s.count, 0) + trimmed.custom.length).toBe(4);
    const topped = parseDraft({ sections: [{ skillId: 'm8-pythagoras-leg', count: 1, difficulty: 1 }] }, request({ count: 6 }), ctx, ids).draft;
    expect(topped.sections.reduce((t, s) => t + s.count, 0)).toBe(6);
    expect(() => parseDraft({ sections: [] }, request({ formats: ['choice'] }), ctx, ids)).toThrow(/no usable questions/);
  });

  it('only uses generated questions when they are allowed', () => {
    const { draft } = parseDraft(raw, request({ count: 3, formats: ['choice', 'written'] }), ctx, ids);
    expect(draft.sections).toEqual([]);
    expect(draft.custom.map((q) => q.kind)).toEqual(['mc', 'manual']);
  });

  it('adds to an assignment without repeating its questions', () => {
    const existing = ['Which side is the hypotenuse?', 'Explain why $5$, $12$, $13$ is a right triangle.'];
    const req = request({ count: 9, existing });
    const p = draftPrompt(req, ctx);
    expect(p.system).toMatch(/never repeat one of them/);
    expect(JSON.parse(p.user).alreadyInAssignment).toEqual(existing);
    expect(JSON.parse(draftPrompt(request(), ctx).user).alreadyInAssignment).toBeUndefined();
    const { draft, dropped } = parseDraft(raw, req, ctx, ids);
    // The two copies are left out (maths markers and punctuation aside), and generated questions make up the count.
    expect(draft.custom.map((q) => q.kind)).toEqual(['numeric', 'text']);
    expect(dropped.filter((m) => m.endsWith('it repeats a question already in the assignment'))).toHaveLength(2);
    expect(draft.sections.reduce((t, s) => t + s.count, 0) + draft.custom.length).toBe(9);
  });

  it('counts a question as a copy only when its words are the same or nearly all the same', () => {
    expect(sameQuestion('Solve $2x + 3 = 7$.', 'solve 2x+3=7')).toBe(true);
    expect(sameQuestion('Solve $2x + 3 = 7$.', 'Solve $3x + 5 = 11$.')).toBe(false);
    expect(sameQuestion('A ladder 10 m long leans against a wall with its foot 6 m from the wall. How high does it reach?', 'A ladder 10 m long leans against the wall, with its foot 6 m from the wall. How high does it reach?')).toBe(true);
    expect(sameQuestion('A ladder 10 m long leans against a wall with its foot 6 m from the wall. How high does it reach?', 'A ramp 12 m long rises 5 m. How far along the ground does it go?')).toBe(false);
    const { kept, repeated } = withoutRepeats([{ prompt: 'Name the longest side.' }, { prompt: 'name the longest side' }, { prompt: 'Name the shortest side.' }], []);
    expect(kept.map((q) => q.prompt)).toEqual(['Name the longest side.', 'Name the shortest side.']);
    expect(repeated).toHaveLength(1);
  });

  it('keeps at most 60 existing questions from a browser, each cut to 400 characters', () => {
    const r = normalizeDraftRequest({ lessonIds: ['m8-1-3'], formats: ['choice'], existing: [...Array(80)].map((_, i) => `Q${i} ${'x'.repeat(500)}`).concat([7 as unknown as string, '']) }, 'math-8');
    expect(r.existing).toHaveLength(60);
    expect(r.existing!.every((q) => q.length === 400)).toBe(true);
  });

  it('repairs LaTeX whose backslashes were not doubled, and checks plain arithmetic only', () => {
    expect(repairLatex('Find $\frac{1}{2} \times 4$, \\$5 each.')).toBe('Find $\\frac{1}{2} \\times 4$, \\$5 each.');
    expect(checkValue('(18 - 6) / 4')).toBe(3);
    expect(checkValue('3 × 4 − 2')).toBe(10);
    expect(checkValue('x + 1')).toBeNull();
  });
});

describe('drafting', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('uses MiniMax when it is set up, and the offline draft when it fails', async () => {
    const reply = { title: 'Quiz', instructions: '', rationale: 'Two skills.', sections: [{ skillId: 'm8-pythagoras-leg', count: 4, difficulty: 'mixed' }], questions: [] };
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ model: 'MiniMax-M3.1-Flash', choices: [{ message: { content: JSON.stringify(reply) } }] }))));
    const ok = await draftAssignment(request({ count: 4 }), ctx, { apiKey: 'k' }, ids);
    expect(ok.source).toBe('minimax');
    expect(ok.draft.sections).toEqual([{ skillId: 'm8-pythagoras-leg', count: 4, difficulty: 'mixed' }]);

    vi.stubGlobal('fetch', vi.fn(async () => new Response('busy', { status: 503 })));
    const down = await draftAssignment(request({ count: 4 }), ctx, { apiKey: 'k' }, ids);
    expect(down.source).toBe('offline');
    expect(down.error).toMatch(/503/);
    expect((await draftAssignment(request(), ctx, null)).source).toBe('offline');
  });
});

describe('regenerating one question', () => {
  afterEach(() => vi.unstubAllGlobals());
  const regen = (patch: Partial<RegenerateRequest> = {}): RegenerateRequest => ({ type: 'homework', format: 'short', skillId: 'm8-pythagoras-leg', lessonIds: ['m8-1-3'], current: 'A 10 m ladder…', notes: '', ...patch });

  it('keeps to the question’s skill and format, and needs something to draw on', () => {
    expect(writtenFormatOf({ kind: 'mc' })).toBe('choice');
    expect(writtenFormatOf({ kind: 'numeric' })).toBe('short');
    expect(writtenFormatOf({ kind: 'manual' })).toBe('written');
    expect(writtenFormatOf({ kind: 'multi' })).toBeNull();
    expect(normalizeRegenerateRequest({ format: 'written', skillId: 'm8-pythagoras-leg', lessonIds: ['m8-2-1'], points: 30, current: 'Old', notes: 'Use a sports context' }, 'math-8')).toEqual({
      type: 'homework', format: 'written', skillId: 'm8-pythagoras-leg', lessonIds: ['m8-1-3'], current: 'Old', notes: 'Use a sports context', points: 10,
    });
    expect(normalizeRegenerateRequest({ format: 'choice', skillId: 'm10c-nope', lessonIds: ['m8-1-3', 'm10c-1-1'] }, 'math-8')).toMatchObject({ skillId: undefined, lessonIds: ['m8-1-3'] });
    expect(() => normalizeRegenerateRequest({ format: 'multi', lessonIds: ['m8-1-3'] }, 'math-8')).toThrow(/cannot be regenerated/);
    expect(() => normalizeRegenerateRequest({ format: 'choice', lessonIds: [] }, 'math-8')).toThrow(/Link the question to a skill/);
  });

  it('asks for a different question on the same skill, with the teacher’s request', () => {
    const p = regeneratePrompt(regen({ notes: 'Make it harder' }), ctx);
    expect(p.system).toMatch(/format "short", for the skill with id "m8-pythagoras-leg"/);
    expect(p.system).toMatch(/clearly different/);
    expect(p.user).toContain('"replace":"A 10 m ladder…"');
    expect(p.user).toContain('"teacher":"Make it harder"');
    expect(p.user).not.toContain('m8-pythagoras-hypotenuse');
  });

  it('checks the new question like a drafted one, keeping the skill and the points', () => {
    const q = parseRegenerated({ question: { prompt: 'Legs 6 and 8?', value: 10, check: '(6^2 + 8^2)^(1/2)', solution: 'Ten.' } }, regen(), ctx, ids);
    expect(q).toMatchObject({ kind: 'numeric', value: 10, skillId: 'm8-pythagoras-leg', aiWritten: true });
    const w = parseRegenerated({ question: { prompt: 'Explain.', solution: 'Guide', points: 6 } }, regen({ format: 'written', points: 3 }), ctx, ids);
    expect(w).toMatchObject({ kind: 'manual', points: 3 });
    expect(() => parseRegenerated({ question: { prompt: 'x', value: 12, check: '2 * 5' } }, regen(), ctx, ids)).toThrow(/does not match its working/);
  });

  it('says why there is no new question when the AI is off or its question fails', async () => {
    expect((await regenerateQuestion(regen(), ctx, null)).problem).toMatch(/not available/);
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ choices: [{ message: { content: JSON.stringify({ question: { prompt: 'x', value: 3, check: '1 + 1' } }) } }] }))));
    expect((await regenerateQuestion(regen(), ctx, { apiKey: 'k' }, ids)).problem).toMatch(/did not pass the checks \(its answer \(3\) does not match its working \(2\)\)/);
    vi.stubGlobal('fetch', vi.fn(async () => new Response(JSON.stringify({ model: 'MiniMax-M3.1-Flash', choices: [{ message: { content: JSON.stringify({ question: { prompt: 'Find $x$.', accepted: ['hypotenuse'], solution: 's' } }) } }] }))));
    const ok = await regenerateQuestion(regen(), ctx, { apiKey: 'k' }, ids);
    expect(ok.question).toMatchObject({ kind: 'text', accepted: ['hypotenuse'] });
    expect(ok.model).toBe('MiniMax-M3.1-Flash');
  });
});

describe('a second, independent solution of the AI’s answers', () => {
  afterEach(() => vi.unstubAllGlobals());
  /** A MiniMax reply with this JSON as its content. */
  const reply = (content: unknown) => new Response(JSON.stringify({ model: 'MiniMax-M3.1-Flash', choices: [{ message: { content: JSON.stringify(content) } }] }));
  const tan: CustomQuestion = { id: 'q1', kind: 'numeric', prompt: 'A right triangle has opposite side 24 and hypotenuse 30. Find $\\tan(\\theta)$ as a decimal.', value: 0.8, tolerance: 0.05, points: 1, aiWritten: true };
  const mc: CustomQuestion = { id: 'q2', kind: 'mc', prompt: 'Which side is the hypotenuse?', choices: [{ id: 'a', md: '$AB$' }, { id: 'b', md: '$AC$' }], correct: 'b', points: 1, aiWritten: true };
  const words: CustomQuestion = { id: 'q3', kind: 'text', prompt: 'Name the longest side.', accepted: ['hypotenuse'], points: 1, aiWritten: true };

  it('asks for every number and choice again, without the answers', () => {
    const p = answerCheckPrompt([tan, mc, words], ctx);
    expect(p.system).toMatch(/Solve each question yourself, from the beginning/);
    const user = JSON.parse(p.user);
    expect(user.questions).toEqual([{ id: 'q1', question: tan.prompt }, { id: 'q2', question: mc.prompt, choices: ['$AB$', '$AC$'] }]);
    expect(p.user).not.toMatch(/0\.8/);
  });

  it('leaves out a question whose second solution disagrees, and keeps the rest', () => {
    // The key worked the tangent as a sine (24 / 30); the second solution finds the adjacent side.
    const r = applyAnswerChecks([tan, mc, words], { answers: [{ id: 'q1', value: 1.33, check: '24 / (30^2 - 24^2)^0.5' }, { id: 'q2', choice: 1 }] });
    expect(r.questions.map((q) => q.id)).toEqual(['q2', 'q3']);
    expect(r.dropped).toEqual(['Question 1: a second, independent solution got 1.3333, not 0.8']);
    expect(applyAnswerChecks([mc], { answers: [{ id: 'q2', choice: 0 }] }).dropped).toEqual(['Question 1: a second, independent solution chose a different answer']);
  });

  it('allows for rounding, and keeps a question it could not judge', () => {
    const rounded = { ...tan, value: 1.33, tolerance: 0.005 };
    expect(applyAnswerChecks([rounded], { answers: [{ id: 'q1', check: '24 / 18' }] }).questions).toHaveLength(1);
    const whole = { ...tan, value: 75, tolerance: 1e-6 };
    expect(applyAnswerChecks([whole], { answers: [{ id: 'q1', value: 74.6 }] }).questions).toHaveLength(1);
    expect(applyAnswerChecks([tan], { answers: [] }).questions).toHaveLength(1);
    expect(applyAnswerChecks([tan], 'not json').questions).toHaveLength(1);
  });

  it('drafts, checks and tops up, and says when the answers could not be checked', async () => {
    const draft = { title: 'Quiz', instructions: '', rationale: 'r', sections: [{ skillId: 'm8-pythagoras-leg', count: 2, difficulty: 1 }], questions: [{ format: 'short', skillId: 'm8-pythagoras-leg', prompt: 'Legs 6 and 8: the hypotenuse?', value: 14, check: '6 + 8', solution: 's' }] };
    const fetch = vi
      .fn()
      .mockResolvedValueOnce(reply(draft))
      .mockImplementationOnce(async () => {
        return reply({ answers: [{ id: 'q99', value: 10 }] });
      })
      // The draft is now one short, so the AI is asked for one more question; here it is busy.
      .mockResolvedValueOnce(new Response('busy', { status: 503 }));
    vi.stubGlobal('fetch', fetch);
    // The second solution answers by the question's id, which the draft gives it.
    let k = 98;
    const one = await draftAssignment(request({ count: 3 }), ctx, { apiKey: 'k' }, (prefix) => `${prefix}${++k}`);
    expect(fetch).toHaveBeenCalledTimes(3);
    expect(one.short).toBeUndefined();
    expect(one.dropped).toEqual(['Question 1: a second, independent solution got 10, not 14']);
    expect(one.draft.custom).toEqual([]);
    expect(one.draft.sections.reduce((t, s) => t + s.count, 0)).toBe(3);
    expect(one.unchecked).toBeUndefined();

    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(reply(draft)).mockResolvedValueOnce(new Response('busy', { status: 503 })));
    const two = await draftAssignment(request({ count: 3 }), ctx, { apiKey: 'k' }, ids);
    expect(two.source).toBe('minimax');
    expect(two.unchecked).toBe(true);
    expect(two.draft.custom).toHaveLength(1);
  });

  it('asks for the missing questions again when the draft is short, and says when it still is', async () => {
    const q = (prompt: string, value: number, check: string) => ({ format: 'short', skillId: 'm8-pythagoras-leg', prompt, value, check, solution: 's' });
    const first = { title: 'Quiz', instructions: '', rationale: 'r', questions: [q('A ladder of 10 m with its foot 6 m from a wall: how high does it reach?', 8, '(10^2 - 6^2)^0.5'), q('Legs 6 and 8: the hypotenuse?', 10, '(6^2 + 8^2)^0.5')] };
    // The extra batch repeats the first question (with a comma added) and adds two new ones.
    const more = { questions: [q('A ladder of 10 m, with its foot 6 m from a wall: how high does it reach?', 8, '(10^2 - 6^2)^0.5'), q('Legs 5 and 12: the hypotenuse?', 13, '(5^2 + 12^2)^0.5'), q('Legs 9 and 12: the hypotenuse?', 15, '(9^2 + 12^2)^0.5')] };
    const asked: string[][] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (_url: string, init: RequestInit) => {
        const [system, user] = JSON.parse(String(init.body)).messages.map((m: { content: string }) => m.content);
        if (/Solve each question yourself/.test(system)) return reply({ answers: [] });
        const already = JSON.parse(user).alreadyInAssignment as string[] | undefined;
        if (already) asked.push(already);
        return reply(already ? more : first);
      }),
    );
    const r = await draftAssignment(request({ count: 5, formats: ['short'] }), ctx, { apiKey: 'k' }, ids);
    // First the three missing questions, told the two it has; then the one still missing, told all four.
    expect(asked.map((a) => a.length)).toEqual([2, 4]);
    expect(r.draft.custom.map((x) => x.prompt)).toEqual([first.questions[0].prompt, first.questions[1].prompt, more.questions[1].prompt, more.questions[2].prompt]);
    expect(r.dropped?.filter((m) => m.endsWith('it repeats a question already in the assignment'))).toHaveLength(4);
    expect(r.short).toEqual({ asked: 5, made: 4 });
  });

  it('fills a large draft with generated questions, spread over the skills', async () => {
    const offline = await draftAssignment(request({ count: 30, formats: ['generated'] }), ctx, null);
    expect(offline.draft.sections.map((s) => s.count)).toEqual([15, 15]);
    expect(offline.short).toBeUndefined();
    const most = await draftAssignment(request({ count: 40, formats: ['generated'] }), ctx, null);
    expect(most.draft.sections.map((s) => s.count)).toEqual([20, 20]);
    expect(most.short).toBeUndefined();
  });

  it('drafts more than 40 questions in rounds, each told the questions before it', async () => {
    const asked: Array<{ count: number; existing: number }> = [];
    let k = 0;
    const round = async (r: DraftRequest) => {
      asked.push({ count: r.count, existing: r.existing?.length ?? 0 });
      const written = Math.min(r.count, 10);
      // The third round repeats a question from the first.
      const custom = [...Array(written)].map((_, i) => ({ id: `q${++k}`, kind: 'text' as const, prompt: asked.length === 3 && i === 0 ? 'Question number 1 about right triangles and their sides' : `Question number ${k} about right triangles and their sides`, accepted: ['x'], points: 1, aiWritten: true as const }));
      return { draft: { title: 't', instructions: '', rationale: 'r', sections: [{ skillId: 'm8-pythagoras-leg', count: r.count - written, difficulty: 'mixed' as const }], custom }, source: 'minimax' as const, model: 'm' };
    };
    const made: number[] = [];
    const r = await draftInRounds(request({ count: 100 }), round, (n) => made.push(n));
    // The repeat leaves the third round one short, so a fourth asks for the last question.
    expect(asked).toEqual([{ count: 40, existing: 0 }, { count: 40, existing: 10 }, { count: 20, existing: 20 }, { count: 1, existing: 29 }]);
    expect(made).toEqual([40, 80, 99, 100]);
    expect(r.draft.sections).toEqual([{ skillId: 'm8-pythagoras-leg', count: 70, difficulty: 'mixed' }]);
    expect(draftSize(r.draft)).toBe(100);
    expect(r.short).toBeUndefined();
    expect(r.dropped).toHaveLength(1);
    // A round that fails keeps what was made; a first round that fails is an error.
    let calls = 0;
    const flaky = async (q: DraftRequest) => {
      if (++calls === 2) throw new Error('busy');
      return round(q);
    };
    expect((await draftInRounds(request({ count: 80 }), flaky)).short?.made).toBe(40);
    await expect(draftInRounds(request({ count: 80 }), async () => Promise.reject(new Error('off')))).rejects.toThrow('off');
  });

  it('turns down a regenerated question whose second solution disagrees', async () => {
    const regen: RegenerateRequest = { type: 'homework', format: 'short', skillId: 'm8-pythagoras-leg', lessonIds: ['m8-1-3'], current: '', notes: '' };
    vi.stubGlobal('fetch', vi.fn().mockResolvedValueOnce(reply({ question: { prompt: 'Legs 6 and 8: the hypotenuse?', value: 14, check: '6 + 8', solution: 's' } })).mockImplementationOnce(async (_url: string, init: RequestInit) => {
      const id = JSON.parse(JSON.parse(String(init.body)).messages[1].content).questions[0].id;
      return reply({ answers: [{ id, value: 10, check: '(6^2 + 8^2)^0.5' }] });
    }));
    expect((await regenerateQuestion(regen, ctx, { apiKey: 'k' }, ids)).problem).toMatch(/did not pass the checks \(a second, independent solution got 10, not 14\)/);
  });
});

describe('English written questions', () => {
  const eng = draftContext('eng-10', ['e10-6-2'], new Map());
  const engReq = request({ lessonIds: ['e10-6-2'], count: 2, formats: ['written'] });

  it('are offered the ready-made rubrics, and only in English', () => {
    expect(eng.subject).toBe('English');
    expect(draftPrompt(engReq, eng).system).toMatch(/"rubric", the id of the rubric it is marked with: "analytical-essay"/);
    expect(draftPrompt(request(), ctx).system).not.toMatch(/analytical-essay/);
  });

  it('get the rubric the AI names, and none for an unknown one', () => {
    const { draft } = parseDraft(
      {
        questions: [
          { format: 'written', skillId: 'e10-thesis', prompt: 'Write an analytical essay on “The Story of an Hour”.', points: 10, rubric: 'analytical-essay', solution: 'A strong essay argues that…' },
          { format: 'written', skillId: 'e10-evidence-analysis', prompt: 'Explain one quotation.', points: 4, rubric: 'sonnet', solution: 'Names the quotation and explains it.' },
        ],
      },
      engReq,
      eng,
      ids,
    );
    expect(draft.custom[0].rubric?.name).toBe('Analytical essay');
    expect(draft.custom[0].rubric?.criteria).toHaveLength(5);
    expect(draft.custom[1]).not.toHaveProperty('rubric');
  });
});

