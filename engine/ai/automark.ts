/**
 * Marking written responses after a student submits. The AI (marking.ts) reads each answer that is
 * waiting for a mark, typed or drawn, and its mark counts straight away. When it is not sure, or
 * cannot read the canvas, the answer waits for the teacher as before. A teacher's own mark always
 * wins: nothing here touches a response that has one.
 *
 * Shared by demo mode and the `grade-submission` function.
 */
import { itemFromRef, markResponse, type AssignmentContent, type StoredResponse } from '../assemble.ts';
import { canvasPngs } from '../inkRaster.ts';
import type { ItemRef } from '../types.ts';
import { markRequestFor, suggestMark } from './marking.ts';
import type { MiniMaxConfig } from './minimax.ts';

/** How many answers are with the AI at once. */
const AT_ONCE = 6;

/** The parts of a response the AI's marking sets. */
export type AiMarkPatch = Pick<StoredResponse, 'manualScore' | 'comment' | 'rubric' | 'aiMark'>;

export interface AiMarkInput {
  items: ItemRef[];
  responses: Record<number, StoredResponse>;
  content: AssignmentContent;
  assignmentId: string;
  /** Which questions to mark (waitingForAi in assemble.ts). */
  indices: number[];
  ai: MiniMaxConfig;
  /** Called as each answer is marked, so that work already done is kept if the rest is cut short. */
  onMark: (index: number, patch: AiMarkPatch) => Promise<void> | void;
  suggest?: typeof suggestMark;
  now?: () => string;
}

/** Marks the given written responses. Returns what went wrong for any the AI could not mark at all. */
export async function aiMarkResponses({ items, responses, content, assignmentId, indices, ai, onMark, suggest = suggestMark, now = () => new Date().toISOString() }: AiMarkInput): Promise<string[]> {
  const errors: string[] = [];
  const one = async (i: number) => {
    const item = itemFromRef(items[i], content, assignmentId);
    if (!item) return;
    const resp = responses[i];
    const pages = resp?.canvas ? await canvasPngs(resp.canvas) : [];
    const req = markRequestFor(item, resp, pages);
    if (!req) return;
    // A failed request is asked again later; a mark from the typed words alone would miss the drawing.
    const res = await suggest(req, ai, { typedFallback: false });
    const m = res.suggestion;
    if (!m || res.error) {
      errors.push(res.error ?? res.note ?? 'No suggestion');
      return;
    }
    const unread = !!resp?.canvas && !m.readCanvas;
    const aiMark = { status: m.confidence === 'low' || unread ? ('unsure' as const) : ('marked' as const), confidence: m.confidence, model: res.model, at: now() };
    if (aiMark.status === 'unsure') return onMark(i, { aiMark });
    // Nothing is taken off without telling the student why; a reply that says nothing is asked again.
    if (m.points < req.points && !m.comment.trim()) {
      errors.push('No explanation for the marks taken off');
      return;
    }
    const scored = markResponse(item, resp, {
      score: m.points / req.points,
      comment: m.comment,
      rubric: m.criteria ? Object.fromEntries(m.criteria.map((c) => [c.id, c.level])) : undefined,
    });
    await onMark(i, { manualScore: scored.manualScore, comment: scored.comment, rubric: scored.rubric, aiMark });
  };
  for (let at = 0; at < indices.length; at += AT_ONCE) {
    const results = await Promise.allSettled(indices.slice(at, at + AT_ONCE).map(one));
    for (const r of results) if (r.status === 'rejected') errors.push(r.reason instanceof Error ? r.reason.message : String(r.reason));
  }
  return errors;
}

/**
 * The AI's marks put onto the responses as they are now: a response that a teacher has marked in the
 * meantime (or the AI has already handled) is left alone, and a teacher's comment is kept.
 */
export function mergeAiMarks(responses: Record<number, StoredResponse>, marks: Record<number, AiMarkPatch>): { responses: Record<number, StoredResponse>; changed: number } {
  const out = { ...responses };
  let changed = 0;
  for (const [k, patch] of Object.entries(marks)) {
    const i = Number(k);
    const current = out[i] ?? { answers: [], hintsUsed: 0 };
    if (typeof current.manualScore === 'number' || current.aiMark) continue;
    out[i] = { ...current, ...patch, ...(current.comment ? { comment: current.comment } : {}) };
    changed++;
  }
  return { responses: out, changed };
}
