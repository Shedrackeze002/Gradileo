import { inflateSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { aiMarkResponses, mergeAiMarks, type AiMarkPatch } from './automark.ts';
import type { MarkRequest, MarkResult } from './marking.ts';
import { gradeSubmission, markResponse, waitingForAi, type AssignmentContent, type StoredResponse } from '../assemble.ts';
import { encodeCanvas, type Stroke } from '../ink.ts';
import { measureGraph } from '../inkMeasure.ts';
import { canvasPngs, encodePng, rasterPage } from '../inkRaster.ts';
import { rubricFromTemplate } from '../rubric.ts';

/** A pen stroke from one point to another, sampled as a hand would be. */
function line(x0: number, y0: number, x1: number, y1: number): Stroke {
  const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 12));
  const points: number[] = [];
  for (let i = 0; i <= n; i++) points.push(x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 0.5);
  return { tool: 'pen', color: 'ink', size: 6, points };
}
const dot = (x: number, y: number): Stroke => ({ tool: 'pen', color: 'ink', size: 12, points: [x, y, 0.8] });
/** y = 2x - 1 on axes crossing at (800, 560), one square a unit, with its two plotted points. */
const graph = [line(440, 560, 1160, 560), line(800, 80, 800, 800), dot(800, 600), dot(840, 520), line(720, 760, 960, 280)];
const canvasOf = (strokes: Stroke[]) => encodeCanvas([{ background: 'grid', strokes }]);

const content: AssignmentContent = {
  sections: [],
  custom: [
    { id: 'q1', kind: 'manual', prompt: 'Explain how to find the slope.', points: 4, solution: 'Rise over run.' },
    { id: 'q2', kind: 'manual', prompt: 'Graph $y=2x-1$.', points: 3, solution: 'Through (0,-1) and (1,1).' },
    { id: 'q3', kind: 'numeric', prompt: '$1+1$', value: 2, points: 1 },
  ],
};
const items = [{ custom: 0 }, { custom: 1 }, { custom: 2 }];
const response = (patch: Partial<StoredResponse> = {}): StoredResponse => ({ answers: ['rise over run'], hintsUsed: 0, ...patch });

const suggestion = (points: number, patch: Partial<NonNullable<MarkResult['suggestion']>> = {}): MarkResult => ({
  suggestion: { points, reasons: 'Because.', comment: 'Good method.', confidence: 'high', readCanvas: true, ...patch },
  source: 'minimax',
  model: 'MiniMax-M3.1-Flash',
});

async function run(responses: Record<number, StoredResponse>, suggest: (req: MarkRequest) => Promise<MarkResult>) {
  const marks: Record<number, AiMarkPatch> = {};
  const errors = await aiMarkResponses({
    items,
    responses,
    content,
    assignmentId: 'a1',
    indices: waitingForAi(items, responses, content),
    ai: { apiKey: 'test' },
    onMark: (i, patch) => void (marks[i] = patch),
    suggest,
    now: () => '2026-12-28T21:00:00.000Z',
  });
  return { marks, errors };
}

describe('the written answers waiting for the AI', () => {
  it('are the written ones with no mark that it has not tried', () => {
    expect(waitingForAi(items, {}, content)).toEqual([0, 1]);
    const tried: StoredResponse = response({ aiMark: { status: 'unsure', confidence: 'low', model: null, at: '' } });
    expect(waitingForAi(items, { 0: response({ manualScore: 0 }), 1: tried }, content)).toEqual([]);
  });
});

describe('marking after submission', () => {
  it('marks a blank answer 0 and says that nothing was given', async () => {
    const content = { sections: [], custom: [{ id: 'q', kind: 'manual' as const, prompt: 'Explain.', points: 4, solution: 'x' }] };
    const marks: AiMarkPatch[] = [];
    const errors = await aiMarkResponses({ items: [{ custom: 0 }], responses: { 0: response({ answers: [''] }) }, content, assignmentId: 'a', indices: [0], ai: { apiKey: 'k' }, onMark: (_, m) => void marks.push(m) });
    expect(errors).toEqual([]);
    expect(marks[0]).toMatchObject({ manualScore: 0, comment: 'No answer was given.' });
  });

  it('takes nothing off without saying why', async () => {
    const content = { sections: [], custom: [{ id: 'q', kind: 'manual' as const, prompt: 'Explain.', points: 4, solution: 'x' }] };
    const run = async (points: number, comment: string) => {
      const marks: AiMarkPatch[] = [];
      const errors = await aiMarkResponses({ items: [{ custom: 0 }], responses: { 0: response({ answers: ['Because.'] }) }, content, assignmentId: 'a', indices: [0], ai: { apiKey: 'k' }, onMark: (_, m) => void marks.push(m), suggest: async () => suggestion(points, { comment }) });
      return { marks: marks.length, errors };
    };
    expect(await run(3, '')).toEqual({ marks: 0, errors: ['No explanation for the marks taken off'] });
    expect(await run(3, 'The rise is missing.')).toEqual({ marks: 1, errors: [] });
    expect(await run(4, '')).toEqual({ marks: 1, errors: [] });
  });

  it('gives a sure mark straight away, with its comment and a record that the AI gave it', async () => {
    const { marks, errors } = await run({ 0: response(), 1: response({ answers: [], canvas: canvasOf(graph) }) }, async (req) => suggestion(req.points === 4 ? 3 : 3));
    expect(errors).toEqual([]);
    expect(marks[0]).toMatchObject({ manualScore: 0.75, comment: 'Good method.', aiMark: { status: 'marked', confidence: 'high', model: 'MiniMax-M3.1-Flash' } });
    expect(marks[1].manualScore).toBe(1);
    const g = gradeSubmission(items, mergeAiMarks({ 0: response() }, marks).responses, content, 'a1');
    expect(g).toMatchObject({ score: 6, maxScore: 8, pendingManual: 0 });
  });

  it('sends the pictures and the measured graph of a drawn answer', async () => {
    let seen: MarkRequest | undefined;
    await run({ 0: response({ manualScore: 1 }), 1: response({ canvas: canvasOf(graph) }) }, async (req) => ((seen = req), suggestion(3)));
    expect(seen?.pages).toHaveLength(1);
    expect(seen?.pages[0].startsWith('data:image/png;base64,')).toBe(true);
    expect(seen?.measured).toContain('slope 2, meets the y-axis at -1');
  });

  it('leaves an answer it is not sure of, or cannot read, for the teacher', async () => {
    const { marks } = await run({ 0: response(), 1: response({ canvas: canvasOf(graph) }) }, async (req) =>
      req.pages.length ? suggestion(2, { readCanvas: false, confidence: 'medium' }) : suggestion(2, { confidence: 'low' }),
    );
    for (const i of [0, 1]) {
      expect(marks[i].aiMark?.status).toBe('unsure');
      expect(marks[i].manualScore).toBeUndefined();
    }
  });

  it('changes nothing when the AI cannot be reached, so it can be asked again', async () => {
    const { marks, errors } = await run({ 0: response(), 1: response() }, async () => ({ suggestion: null, source: 'offline', model: null, error: 'timeout' }));
    expect(marks).toEqual({});
    expect(errors).toEqual(['timeout', 'timeout']);
  });

  it('does not settle for a mark from the typed words when the request with the drawing failed', async () => {
    const { marks, errors } = await run({ 0: response({ manualScore: 1 }), 1: response({ canvas: canvasOf(graph) }) }, async () => ({ ...suggestion(3, { readCanvas: false }), error: 'MiniMax API error 429' }));
    expect(marks).toEqual({});
    expect(errors).toEqual(['MiniMax API error 429']);
  });

  it('gives a level on each rubric criterion', async () => {
    const rubric = rubricFromTemplate('short-response')!;
    const marks: Record<number, AiMarkPatch> = {};
    await aiMarkResponses({
      items: [{ custom: 0 }],
      responses: { 0: response() },
      content: { sections: [], custom: [{ id: 'q', kind: 'manual', prompt: 'Explain.', points: 4, rubric }] },
      assignmentId: 'a1',
      indices: [0],
      ai: { apiKey: 'test' },
      onMark: (i, patch) => void (marks[i] = patch),
      suggest: async () => suggestion(4, { criteria: rubric.criteria.map((c) => ({ id: c.id, level: 4, reason: '' })) }),
    });
    expect(marks[0].manualScore).toBe(1);
    expect(Object.values(marks[0].rubric ?? {})).toEqual(rubric.criteria.map(() => 4));
  });
});

describe("the teacher's own mark", () => {
  const ai: AiMarkPatch = { manualScore: 0, comment: 'AI', rubric: null, aiMark: { status: 'marked', confidence: 'high', model: null, at: '' } };

  it('is never overwritten, and a teacher comment is kept', () => {
    const merged = mergeAiMarks({ 0: response({ manualScore: 1 }), 1: response({ comment: 'See me.' }) }, { 0: ai, 1: ai });
    expect(merged.changed).toBe(1);
    expect(merged.responses[0].manualScore).toBe(1);
    expect(merged.responses[1]).toMatchObject({ manualScore: 0, comment: 'See me.' });
  });

  it('replaces the AI mark and its record', () => {
    expect(markResponse(null, response(ai), { score: 0.5 })).toMatchObject({ manualScore: 0.5, aiMark: null });
    expect(markResponse(null, response(ai), { score: null })).toMatchObject({ manualScore: null, aiMark: null });
  });
});

describe('drawing a canvas answer for the AI', () => {
  it('puts dark ink where the pen went, on white paper with its squares', async () => {
    const raster = rasterPage({ background: 'grid', strokes: [line(100, 100, 700, 100)] });
    const at = (x: number, y: number) => raster.pixels[Math.round(y * 0.75) * raster.width + Math.round(x * 0.75)];
    expect([raster.width, raster.height]).toEqual([1200, 675]);
    expect(at(400, 100)).toBeLessThan(60);
    expect(at(420, 160)).toBe(205); // a grid line
    expect(at(420, 620)).toBe(255);

    const png = await encodePng(raster);
    expect([...png.slice(0, 8)]).toEqual([137, 80, 78, 71, 13, 10, 26, 10]);
    const view = new DataView(png.buffer);
    const rows = inflateSync(png.slice(41, 41 + view.getUint32(33)));
    expect(rows.length).toBe((raster.width + 1) * raster.height);
    expect(rows[1]).toBe(raster.pixels[0]);
  });

  it('draws each page up to the last with working, and nothing for a blank canvas', async () => {
    const canvas = encodeCanvas([{ background: 'plain', strokes: [] }, { background: 'grid', strokes: graph }, { background: 'grid', strokes: [] }]);
    expect(await canvasPngs(canvas)).toHaveLength(2);
    expect(await canvasPngs(undefined)).toEqual([]);
  });

  it('stays quick for a canvas crafted to be expensive', () => {
    const points: number[] = [];
    for (let i = 0; i < 6000; i++) points.push(i % 2 ? 1600 : 0, i % 2 ? 900 : 0, 0.5);
    const started = Date.now();
    rasterPage({ background: 'plain', strokes: [{ tool: 'highlighter', color: 'yellow', size: 60, points }] });
    expect(Date.now() - started).toBeLessThan(2000);
  });
});

describe('measuring a sketched graph', () => {
  it('reads the line and the plotted points from where the axes cross', () => {
    const text = measureGraph(canvasOf(graph))!;
    expect(text).toContain('slope 2, meets the y-axis at -1, meets the x-axis at 0.5');
    expect(text).toContain('(0, -1), (1, 1)');
  });

  it('says nothing on paper without squares to count', () => {
    for (const background of ['plain', 'lined'] as const) expect(measureGraph(encodeCanvas([{ background, strokes: graph }]))).toBeNull();
  });

  it('says nothing without a clear pair of axes', () => {
    expect(measureGraph(canvasOf([line(440, 560, 1160, 560), line(440, 400, 1160, 400), line(800, 80, 800, 800)]))).toBeNull();
    expect(measureGraph(canvasOf([line(200, 200, 600, 500)]))).toBeNull();
    expect(measureGraph(undefined)).toBeNull();
  });
});
