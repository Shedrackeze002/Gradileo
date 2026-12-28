/**
 * grade-submission: everything that creates or changes a graded attempt.
 *   start  — student starts an assignment; the server chooses the questions.
 *   submit — student submits; the server re-grades with the shared engine,
 *            updates mastery and records analytics events. Written responses are then marked by
 *            the AI in the background (engine/ai/automark.ts); it gets the question, its marking
 *            guide, the typed answer and pictures of the canvas pages, never a name.
 *   automark — marks the written responses still waiting: for the class's teacher at any time, and
 *            for the student in the day after submitting, if the background run did not finish.
 *   manual — teacher scores a written response.
 *   return — teacher returns the work with feedback.
 *   reopen — teacher reopens a submitted attempt: it is kept for the record but stops
 *            counting, and the student gets a fresh attempt with new questions.
 */
import { background, HttpError, readJson, serve } from '../_shared/http.ts';
import { adminClient, getCaller, notify, requireTeacherOf, str, type Caller, type Db } from '../_shared/db.ts';
import { aiConfig, loadAnalystInput } from '../_shared/analyst.ts';
import {
  buildItemRefs,
  cleanCanvas,
  cleanIntegrity,
  draftFromAction,
  freshSeed,
  gradeSubmission,
  isQuestionType,
  itemFromRef,
  markResponse,
  mergeIntegrity,
  overtimeLabel,
  overtimeSeconds,
  processSubmission,
  TYPE_LABEL,
  validateRefs,
  waitingForAi,
  type AssignmentContent,
  type AssignmentType,
  type ItemRef,
  type SkillState,
  type StoredResponse,
} from '../_shared/engine/index.ts';
import { aiMarkResponses, generateInsight, mergeAiMarks, type AiMarkPatch, type MiniMaxConfig } from '../_shared/engine/ai/index.ts';
import { ownAiConfig } from '../_shared/ownAi.ts';
// Every course's question generators, for grading any class on the server.
import '../_shared/engine/curriculum/all.ts';

// deno-lint-ignore no-explicit-any
type Row = Record<string, any>;
const EMPTY: AssignmentContent = { sections: [], custom: [] };
const MARKS_PER_HOUR = Number(Deno.env.get('AI_MARKS_PER_HOUR') ?? 150);
/** Written answers of one student the AI marks in an hour, so resubmitting practice cannot run up cost. */
const AUTOMARKS_PER_HOUR = 40;
/** Short enough that a request the AI is slow to answer still ends within the function's limit. */
const AUTOMARK_TIMEOUT_MS = 60_000;

serve(async (req) => {
  const db = adminClient();
  const me = await getCaller(req, db);
  const body = await readJson(req);
  switch (body.action) {
    case 'now':
      // The page counts a time limit down against this clock, not the device's.
      return { now: Date.now() };
    case 'start':
      return { submission: await start(db, me, str(body.assignmentId, 64)) };
    case 'submit':
      return { submission: await submit(db, me, body) };
    case 'manual':
      return { submission: await manual(db, me, body) };
    case 'automark':
      return { submission: await automarkAgain(db, me, str(body.submissionId, 64)) };
    case 'return':
      return { submission: await giveBack(db, me, body) };
    case 'reopen':
      return { submission: await reopen(db, me, body) };
    default:
      throw new HttpError(400, 'Unknown action.');
  }
});

async function loadAssignment(db: Db, id: string): Promise<Row> {
  const { data } = await db.from('assignments').select('*').eq('id', id).maybeSingle();
  if (!data) throw new HttpError(404, 'Assignment not found.');
  return data;
}

async function start(db: Db, me: Caller, assignmentId: string): Promise<Row> {
  if (me.role !== 'student') throw new HttpError(403, 'Only students start assignments.');
  const a = await loadAssignment(db, assignmentId);
  const { data: enrolled } = await db.from('enrollments').select('student_id').eq('class_id', a.class_id).eq('student_id', me.id).maybeSingle();
  const assigned = !a.assigned_to || (a.assigned_to as string[]).includes(me.id);
  if (!enrolled || !assigned || a.status !== 'published') throw new HttpError(404, 'Assignment not found.');
  if (a.open_at && new Date(a.open_at) > new Date()) throw new HttpError(400, 'This assignment is not open yet.');

  const { data: mine } = await db.from('submissions').select('*').eq('assignment_id', a.id).eq('student_id', me.id);
  const open = (mine ?? []).find((s: Row) => s.status === 'in_progress');
  if (open) {
    // An attempt the teacher reopened starts its clock now, when the student first opens it.
    // Otherwise a timed quiz reopened in the morning would be out of time by the afternoon.
    if (!open.integrity?.awaitingStart) return open;
    const { awaitingStart: _waiting, ...integrity } = open.integrity as Row;
    const { data: begun, error } = await db.from('submissions').update({ started_at: new Date().toISOString(), integrity }).eq('id', open.id).eq('status', 'in_progress').select().single();
    if (error) throw new Error(error.message);
    return begun;
  }
  // A reopened attempt is kept for the record but does not use up an attempt.
  const used = (mine ?? []).filter((s: Row) => !s.reopened_at).length;
  const attempts = a.settings?.attempts as number | null;
  if (attempts && used >= attempts) throw new HttpError(400, 'You have used all of your attempts.');
  if (a.due_at && new Date(a.due_at) < new Date() && !a.allow_late) throw new HttpError(400, 'This assignment is closed.');

  const { data, error } = await newAttempt(db, a, me.id, nextAttempt(mine ?? []));
  if (error) {
    // Two tabs started at once: return the attempt the other request created.
    if (error.code === '23505') {
      const { data: again } = await db.from('submissions').select('*').eq('assignment_id', a.id).eq('student_id', me.id).eq('status', 'in_progress').single();
      if (again) return again;
    }
    throw new Error(error.message);
  }
  return data;
}

/** Attempt numbers keep counting past reopened attempts, so every attempt keeps its own number. */
function nextAttempt(mine: Row[]): number {
  return mine.reduce((m, s) => Math.max(m, Number(s.attempt) || 0), 0) + 1;
}

/** A new attempt with a fresh seed, so the generated questions are new. */
function newAttempt(db: Db, a: Row, studentId: string, attempt: number, awaitingStart = false) {
  const seed = freshSeed();
  const items = isQuestionType(a.type as AssignmentType) ? buildItemRefs(a.content as AssignmentContent, seed) : [];
  return db
    .from('submissions')
    .insert({ assignment_id: a.id, class_id: a.class_id, student_id: studentId, attempt, status: 'in_progress', seed, items, responses: {}, integrity: awaitingStart ? { blurCount: 0, awaitingStart: true } : { blurCount: 0 } })
    .select()
    .single();
}

function cleanResponses(v: unknown): Record<number, StoredResponse> {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
  const out: Record<number, StoredResponse> = {};
  for (const [k, raw] of Object.entries(v as Record<string, unknown>)) {
    const i = Number(k);
    if (!Number.isInteger(i) || i < 0 || i > 200 || !raw || typeof raw !== 'object') continue;
    const r = raw as Row;
    out[i] = {
      answers: Array.isArray(r.answers) ? r.answers.slice(0, 12).map((x: unknown) => String(x ?? '').slice(0, 2000)) : [],
      hintsUsed: Math.max(0, Math.min(20, Number(r.hintsUsed) || 0)),
      revealed: !!r.revealed,
      timeMs: Math.max(0, Math.min(86_400_000, Number(r.timeMs) || 0)),
      at: typeof r.at === 'string' ? r.at.slice(0, 40) : undefined,
      checked: !!r.checked,
      canvas: cleanCanvas(r.canvas),
      history: Array.isArray(r.history)
        ? r.history.slice(0, 5).map((h: Row) => ({
            ref: h.ref as ItemRef,
            answers: Array.isArray(h.answers) ? h.answers.slice(0, 12).map((x: unknown) => String(x ?? '').slice(0, 2000)) : [],
            hintsUsed: Math.max(0, Math.min(20, Number(h.hintsUsed) || 0)),
          }))
        : undefined,
    };
  }
  return out;
}

function toState(m: Row): SkillState {
  return {
    skillId: m.skill_id,
    pKnown: m.p_known,
    attempts: m.attempts,
    correct: m.correct,
    streak: m.streak,
    sessions: m.sessions,
    level: m.level,
    lastPracticedAt: m.last_practiced_at,
    lastCorrectAt: m.last_correct_at,
    lastSessionId: m.last_session_id,
  };
}

async function submit(db: Db, me: Caller, body: Record<string, unknown>): Promise<Row> {
  const id = str(body.submissionId, 64);
  const { data: s } = await db.from('submissions').select('*').eq('id', id).maybeSingle();
  if (!s || s.student_id !== me.id) throw new HttpError(404, 'Submission not found.');
  if (s.status !== 'in_progress') return s; // already submitted (double click, retry)

  const a = s.assignment_id ? await loadAssignment(db, s.assignment_id) : null;
  const now = new Date().toISOString();
  const responses = cleanResponses(body.responses);
  // Exam mode records only grow; the teacher's extra allowance comes from the stored record.
  const integrity = mergeIntegrity(s.integrity, body.integrity ?? { ...cleanIntegrity(s.integrity), blurCount: Number(body.blurCount ?? 0) });
  // The page ends a timed attempt itself; the server's clock says whether it really came in on time.
  const over = a ? overtimeSeconds(s.started_at, a.settings?.timeLimitMinutes, now) : 0;
  if (over) integrity.overtimeSeconds = over;
  const late = !!a?.due_at && new Date(now) > new Date(a.due_at);

  if (a && !isQuestionType(a.type as AssignmentType)) {
    const { data, error } = await db
      .from('submissions')
      .update({ status: 'graded', submitted_at: now, score: 1, max_score: 1, percent: 100, late, responses, integrity })
      .eq('id', s.id)
      .select()
      .single();
    if (error) throw new Error(error.message);
    if (late || over) await tellTeacher(db, a, me, data);
    return data;
  }

  const content: AssignmentContent = (a?.content as AssignmentContent) ?? EMPTY;
  // When "try a similar question" is off the questions are fixed at start; otherwise the
  // client may have swapped in new versions, which must still match the assignment.
  const lockItems = !!a && !a.settings?.retrySimilar;
  const items: ItemRef[] = lockItems ? (s.items as ItemRef[]) : Array.isArray(body.items) ? (body.items as ItemRef[]) : (s.items as ItemRef[]);
  const invalid = validateRefs(items, content, s.practice_skill_ids ?? undefined);
  if (invalid) throw new HttpError(400, invalid);
  // Earlier tries on a slot must be versions of the same skill, and only when retries are allowed.
  for (const [k, r] of Object.entries(responses)) {
    if (!r.history) continue;
    const slot = items[Number(k)];
    r.history = lockItems || !slot || 'custom' in slot ? undefined : r.history.filter((h) => h?.ref && !('custom' in h.ref) && h.ref.skillId === slot.skillId && [1, 2, 3].includes(h.ref.difficulty) && Number.isInteger(h.ref.seed));
  }

  const { data: rows } = await db.from('skill_mastery').select('*').eq('student_id', me.id);
  const before = new Map<string, SkillState>((rows ?? []).map((m: Row) => [m.skill_id, toState(m)]));
  const out = processSubmission({ assignmentId: a?.id ?? null, content, dueAt: a?.due_at ?? null, submissionId: s.id, items, responses, mastery: before, now });

  const { data: saved, error } = await db
    .from('submissions')
    .update({
      items,
      responses,
      integrity,
      status: out.status,
      submitted_at: now,
      score: out.summary.score,
      max_score: out.summary.maxScore,
      percent: out.summary.percent,
      pending_manual: out.summary.pendingManual,
      late: out.late,
      mastery_changes: out.changes,
    })
    .eq('id', s.id)
    .eq('status', 'in_progress')
    .select()
    .single();
  if (error || !saved) throw new HttpError(409, 'This attempt was already submitted.');

  const changed = [...out.mastery.values()].filter((st) => JSON.stringify(st) !== JSON.stringify(before.get(st.skillId)));
  if (changed.length) {
    const { error: e1 } = await db.from('skill_mastery').upsert(
      changed.map((st) => ({
        student_id: me.id,
        skill_id: st.skillId,
        p_known: st.pKnown,
        attempts: st.attempts,
        correct: st.correct,
        streak: st.streak,
        sessions: st.sessions,
        level: st.level,
        last_practiced_at: st.lastPracticedAt,
        last_correct_at: st.lastCorrectAt,
        last_session_id: st.lastSessionId ?? null,
        updated_at: now,
      })),
    );
    if (e1) console.error('mastery upsert failed', e1.message);
  }
  if (out.events.length) {
    const { error: e2 } = await db.from('skill_events').insert(
      out.events.map((e) => ({
        student_id: me.id,
        class_id: s.class_id,
        skill_id: e.skillId,
        correct: e.correct,
        assisted: e.assisted,
        submission_id: s.id,
        assignment_id: a?.id ?? null,
        at: e.at,
        prompt: e.correct ? null : e.prompt.slice(0, 180),
        answer: e.correct ? null : e.answer,
        expected: e.correct ? null : e.expected.slice(0, 80),
      })),
    );
    if (e2) console.error('event insert failed', e2.message);
  }

  if (a) {
    const marker = saved.pending_manual > 0 ? await classAi(db, a.class_id) : null;
    if (saved.pending_manual > 0 || saved.late || integrity.autoSubmitted || integrity.overtimeSeconds) await tellTeacher(db, a, me, saved, !!marker);
    if (marker) background(autoMarkAfterSubmit(db, a, me, saved, marker));
    background(autopilot(db, a.class_id, me.id));
  } else {
    // Self-paced students have no teacher: the AI tutor may assign targeted practice after their own
    // practice too (autopilot is on for self-paced classes and limits itself to once every 3 days).
    background(autopilot(db, s.class_id, me.id));
  }
  return saved;
}

/** The AI that marks a class's written answers: the teacher's own, or Gradileo's; null when neither. */
async function classAi(db: Db, classId: string): Promise<MiniMaxConfig | null> {
  const { data: c } = await db.from('classes').select('teacher_id').eq('id', classId).single();
  return (c?.teacher_id ? await ownAiConfig(db, c.teacher_id) : null) ?? aiConfig();
}

/** Counts up to `wanted` marks towards a user's hourly limit and returns how many are allowed. */
async function marksAllowed(db: Db, userId: string, wanted: number, perHour: number): Promise<number> {
  const since = new Date(Date.now() - 3_600_000).toISOString();
  const { count } = await db.from('tutor_requests').select('id', { count: 'exact', head: true }).eq('user_id', userId).eq('kind', 'mark').gte('created_at', since);
  const n = Math.max(0, Math.min(wanted, perHour - (count ?? 0)));
  if (n) await db.from('tutor_requests').insert(Array.from({ length: n }, () => ({ user_id: userId, kind: 'mark' })));
  return n;
}

/**
 * Whether this attempt's results are still held until the due date. A student can read their own
 * submission row through the API, so comments on a held attempt go to `held_comments` instead.
 */
function heldNow(a: Row | null, s: Row): boolean {
  return a?.settings?.feedback === 'after_due' && !!a.due_at && new Date(a.due_at) > new Date() && !(s.status === 'returned' && !s.reopened_at);
}

/**
 * Saves the AI's marks onto the submission as it is now, and regrades it. A teacher may be marking
 * at the same moment, so the write only goes through if the row has not changed since it was read;
 * otherwise it is tried again on the newer row.
 */
async function saveAiMarks(db: Db, a: Row, id: string, content: AssignmentContent, marks: Record<number, AiMarkPatch>) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const { data: s } = await db.from('submissions').select('*').eq('id', id).maybeSingle();
    if (!s || s.status === 'in_progress') return;
    const held = heldNow(a, s as Row);
    const onRow = held ? Object.fromEntries(Object.entries(marks).map(([i, m]) => [i, { ...m, comment: null }])) : marks;
    const before = s.responses as Record<number, StoredResponse>;
    const { responses, changed } = mergeAiMarks(before, onRow);
    if (!changed) return;
    const g = gradeSubmission(s.items as ItemRef[], responses, content, s.assignment_id);
    const status = s.status === 'submitted' && g.pendingManual === 0 ? 'graded' : s.status;
    const { data, error } = await db
      .from('submissions')
      .update({ responses, score: g.score, max_score: g.maxScore, percent: g.percent, pending_manual: g.pendingManual, status })
      .eq('id', id)
      .eq('revision', s.revision)
      .select('id');
    if (error) throw new Error(error.message);
    if (!data?.length) continue;
    // Only for the marks just saved, and never over a comment that is already there.
    const rows = held ? Object.entries(marks).flatMap(([i, m]) => (m.comment && responses[Number(i)] !== before[Number(i)] ? [{ submission_id: id, question: Number(i), comment: m.comment }] : [])) : [];
    if (rows.length) {
      const { error: kept } = await db.from('held_comments').upsert(rows, { onConflict: 'submission_id,question', ignoreDuplicates: true });
      if (kept) console.error('AI comment not saved', id, kept.message);
    }
    return;
  }
  console.error('AI marks not saved: the submission kept changing', id);
}

/**
 * Has the AI mark the written responses of a submitted attempt that are still waiting. Says how
 * many it tried and how many of those it could not mark at all.
 */
async function autoMark(db: Db, a: Row, s: Row, ai: MiniMaxConfig, countedAgainst: string, perHour: number): Promise<{ tried: number; failed: number }> {
  const content = (a.content as AssignmentContent) ?? EMPTY;
  const items = s.items as ItemRef[];
  const responses = s.responses as Record<number, StoredResponse>;
  let indices = waitingForAi(items, responses, content);
  if (perHour) indices = indices.slice(0, await marksAllowed(db, countedAgainst, indices.length, perHour));
  if (!indices.length) return { tried: 0, failed: 0 };
  // One save at a time, in the order the marks arrive.
  let saved: Promise<void> = Promise.resolve();
  const errors = await aiMarkResponses({
    items,
    responses,
    content,
    assignmentId: a.id,
    indices,
    ai: { ...ai, timeoutMs: AUTOMARK_TIMEOUT_MS },
    onMark: (i, patch) => (saved = saved.catch(() => {}).then(() => saveAiMarks(db, a, s.id, content, { [i]: patch }))),
  });
  if (errors.length) console.error('AI marking: some answers were not marked', errors.slice(0, 3));
  return { tried: indices.length, failed: errors.length };
}

/** The AI's marking after a student submits; the teacher hears about any answer it left to them. */
async function autoMarkAfterSubmit(db: Db, a: Row, me: Caller, s: Row, ai: MiniMaxConfig) {
  await autoMark(db, a, s, ai, me.id, AUTOMARKS_PER_HOUR);
  const { data: now } = await db.from('submissions').select('pending_manual').eq('id', s.id).maybeSingle();
  const left = Number(now?.pending_manual ?? 0);
  if (!left) return;
  const { data: c } = await db.from('classes').select('id, teacher_id').eq('id', a.class_id).single();
  if (!c?.teacher_id) return;
  await notify(db, [
    {
      user_id: c.teacher_id,
      kind: 'submission',
      title: `${a.title}: ${left} written answer${left === 1 ? '' : 's'} from ${me.full_name} need${left === 1 ? 's' : ''} your mark`,
      body: 'The AI did not mark everything.',
      link: `/t/c/${c.id}/submissions/${s.id}`,
      assignment_id: a.id,
    },
  ]);
}

/** A second run, for the teacher or for a student whose answers are still waiting soon after submitting. */
async function automarkAgain(db: Db, me: Caller, id: string): Promise<Row> {
  const { data: s } = await db.from('submissions').select('*').eq('id', id).maybeSingle();
  if (!s) throw new HttpError(404, 'Submission not found.');
  const own = s.student_id === me.id;
  if (!own) await requireTeacherOf(db, s.class_id, me);
  if (s.status === 'in_progress') throw new HttpError(400, 'This attempt has not been submitted yet.');
  if (own && !(Date.now() - new Date(s.submitted_at).getTime() < 86_400_000)) throw new HttpError(403, 'Ask your teacher to mark this attempt.');
  if (!s.assignment_id || !s.pending_manual) return s;
  const a = await loadAssignment(db, s.assignment_id);
  const ai = await classAi(db, a.class_id);
  if (!ai) throw new HttpError(400, 'The AI is not set up, so these answers wait for a mark by hand.');
  // A teacher who added a key of their own pays for their own use, so it is not limited.
  const limit = own ? AUTOMARKS_PER_HOUR : (await ownAiConfig(db, me.id)) ? 0 : MARKS_PER_HOUR;
  const { tried, failed } = await autoMark(db, a, s, ai, me.id, limit);
  if (!own && waitingForAi(s.items as ItemRef[], s.responses as Record<number, StoredResponse>, (a.content as AssignmentContent) ?? EMPTY).length) {
    if (!tried) throw new HttpError(429, 'You have asked for many AI marks this hour. Please try again later.');
    if (failed === tried) throw new HttpError(503, 'The AI could not mark these just now. Please try again, or mark them yourself.');
  }
  const { data } = await db.from('submissions').select('*').eq('id', id).single();
  return data;
}

async function tellTeacher(db: Db, a: Row, me: Caller, s: Row, aiMarking = false) {
  const { data: c } = await db.from('classes').select('id, teacher_id').eq('id', a.class_id).single();
  if (!c?.teacher_id) return;
  const score = s.percent !== null && isQuestionType(a.type as AssignmentType) ? `Score: ${Math.round(Number(s.percent))}%` : 'Completed.';
  await notify(db, [
    {
      user_id: c.teacher_id,
      kind: 'submission',
      title: `${me.full_name} submitted ${a.title}${s.integrity?.autoSubmitted ? ' (automatically, after leaving exam mode)' : s.integrity?.overtimeSeconds ? ` (${overtimeLabel(s.integrity.overtimeSeconds)} after the time limit)` : s.late ? ' (late)' : ''}`,
      body: s.pending_manual > 0 ? `${score} · ${aiMarking ? `the AI is marking ${s.pending_manual} written answer${s.pending_manual === 1 ? '' : 's'}` : `${s.pending_manual} to grade`}` : score,
      link: s.pending_manual > 0 ? `/t/c/${c.id}/submissions/${s.id}` : `/t/c/${c.id}/assignments/${a.id}`,
      assignment_id: a.id,
    },
  ]);
}

/** When autopilot is on, assign targeted practice for the student's weakest skill (at most every 3 days). */
async function autopilot(db: Db, classId: string, studentId: string) {
  const { data: c } = await db.from('classes').select('id, teacher_id, settings').eq('id', classId).single();
  if (!c?.settings?.aiAutopilot) return;
  const since = new Date(Date.now() - 3 * 86_400_000).toISOString();
  const { data: recent } = await db.from('assignments').select('id').eq('class_id', classId).eq('created_by', 'ai').contains('assigned_to', [studentId]).gte('created_at', since).limit(1);
  if (recent?.length) return;
  const input = await loadAnalystInput(db, classId);
  const res = await generateInsight(input, { scope: 'student', studentId }, aiConfig());
  const action = res.data.actions.find((x) => x.type === 'assign_practice');
  const draft = action ? draftFromAction(action) : null;
  if (!action || !draft) return;
  const { data: a, error } = await db
    .from('assignments')
    .insert({
      class_id: classId,
      title: draft.title,
      type: draft.type,
      instructions: draft.instructions,
      content: draft.content,
      settings: draft.settings,
      due_at: draft.dueAt,
      reminder_hours: draft.reminderHours,
      assigned_to: [studentId],
      status: 'published',
      created_by: 'ai',
      ai_rationale: draft.aiRationale,
    })
    .select()
    .single();
  if (error || !a) return;
  const { data: p } = await db.from('profiles').select('full_name').eq('id', studentId).single();
  if (c.teacher_id) await notify(db, [{ user_id: c.teacher_id, kind: 'insight', title: `Autopilot assigned ${TYPE_LABEL.practice.toLowerCase()} to ${p?.full_name ?? 'a student'}`, body: `${a.title}. ${action.rationale}`, link: `/t/c/${classId}/assignments/${a.id}`, assignment_id: a.id }]);
  await db.from('insights').insert({
    class_id: classId,
    student_id: studentId,
    source: res.source,
    model: res.model,
    data: { ...res.data, actions: res.data.actions.map((x) => (x.id === action.id ? { ...x, status: 'done' } : x)) },
    error: res.error ?? null,
  });
}

async function teacherSubmission(db: Db, me: Caller, id: string) {
  const { data: s } = await db.from('submissions').select('*').eq('id', id).maybeSingle();
  if (!s) throw new HttpError(404, 'Submission not found.');
  await requireTeacherOf(db, s.class_id, me);
  const a = s.assignment_id ? await loadAssignment(db, s.assignment_id) : null;
  return { s: s as Row, a };
}

async function manual(db: Db, me: Caller, body: Record<string, unknown>): Promise<Row> {
  // The AI may save a mark on this attempt while the teacher does; try again on the newer row.
  for (let attempt = 0; attempt < 4; attempt++) {
    const saved = await manualOnce(db, me, body);
    if (saved) return saved;
  }
  throw new HttpError(409, 'This attempt changed while you were saving. Please try again.');
}

async function manualOnce(db: Db, me: Caller, body: Record<string, unknown>): Promise<Row | null> {
  const { s, a } = await teacherSubmission(db, me, str(body.submissionId, 64));
  if (s.status === 'in_progress') throw new HttpError(400, 'The student has not submitted yet.');
  const index = Number(body.itemIndex);
  if (!Number.isInteger(index) || index < 0 || index >= (s.items as unknown[]).length) throw new HttpError(400, 'Unknown question.');
  const content = (a?.content as AssignmentContent) ?? EMPTY;
  const responses = { ...(s.responses as Record<number, StoredResponse>) };
  const held = heldNow(a, s);
  const comment = str(body.comment, 2000).trim();
  // null clears the teacher's mark: an auto-graded question goes back to its automatic mark. On a
  // question with a rubric, the levels on its criteria set the score.
  try {
    const item = itemFromRef((s.items as ItemRef[])[index], content, a?.id ?? 'practice');
    responses[index] = markResponse(item, responses[index], { score: body.score === null ? null : Number(body.score), comment: held ? '' : comment, rubric: body.rubric });
  } catch (e) {
    throw new HttpError(400, e instanceof Error ? e.message : 'Invalid mark.');
  }
  const g = gradeSubmission(s.items as ItemRef[], responses, content, a?.id ?? 'practice');
  const status = s.status === 'submitted' && g.pendingManual === 0 ? 'graded' : s.status;
  const { data, error } = await db
    .from('submissions')
    .update({ responses, score: g.score, max_score: g.maxScore, percent: g.percent, pending_manual: g.pendingManual, status })
    .eq('id', s.id)
    .eq('revision', s.revision)
    .select()
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) return data;
  // The teacher's comment replaces any held one, wherever it is now kept.
  const { error: kept } =
    held && comment
      ? await db.from('held_comments').upsert({ submission_id: s.id, question: index, comment, updated_at: new Date().toISOString() }, { onConflict: 'submission_id,question' })
      : await db.from('held_comments').delete().eq('submission_id', s.id).eq('question', index);
  if (kept) throw new Error(kept.message);
  return data;
}

async function giveBack(db: Db, me: Caller, body: Record<string, unknown>): Promise<Row> {
  const { s, a } = await teacherSubmission(db, me, str(body.submissionId, 64));
  if (s.status === 'in_progress') throw new HttpError(400, 'The student has not submitted yet.');
  const feedback = str(body.feedback, 5000).trim();
  const { data, error } = await db.from('submissions').update({ feedback: feedback || null, status: 'returned' }).eq('id', s.id).select().single();
  if (error) throw new Error(error.message);
  await notify(db, [
    {
      user_id: s.student_id,
      kind: 'graded',
      title: `${a?.title ?? 'Your work'} was returned`,
      body: feedback ? `Feedback: ${feedback.slice(0, 120)}` : 'Your teacher returned your work.',
      link: a ? `/s/work/${a.id}` : '/s/work',
      assignment_id: a?.id ?? null,
    },
  ]);
  return data;
}

/**
 * The teacher reopens a submitted attempt, for example when a student handed it in by mistake.
 * The attempt is kept for the record (marked reopened) but no longer counts, and the student gets
 * a fresh attempt straight away with newly generated questions. Mastery changes already made by
 * the old attempt stay, as they are part of the student's learning history.
 */
async function reopen(db: Db, me: Caller, body: Record<string, unknown>): Promise<Row> {
  const { s, a } = await teacherSubmission(db, me, str(body.submissionId, 64));
  if (!a) throw new HttpError(400, 'Only assignment attempts can be reopened.');
  if (s.status === 'in_progress') throw new HttpError(400, 'This attempt is still in progress.');
  if (s.reopened_at) throw new HttpError(400, 'This attempt was already reopened.');
  const { data: mine } = await db.from('submissions').select('id, attempt, status').eq('assignment_id', a.id).eq('student_id', s.student_id);
  if ((mine ?? []).some((x: Row) => x.status === 'in_progress')) throw new HttpError(400, 'The student already has an attempt in progress.');

  const now = new Date().toISOString();
  const { data: marked } = await db.from('submissions').update({ reopened_at: now, reopened_by: me.id }).eq('id', s.id).is('reopened_at', null).select('id').maybeSingle();
  if (!marked) throw new HttpError(409, 'This attempt was already reopened.');
  const { data: fresh, error } = await newAttempt(db, a, s.student_id, nextAttempt(mine ?? []), true);
  if (error || !fresh) {
    // Put the old attempt back as it was, so the student is never left with nothing that counts.
    await db.from('submissions').update({ reopened_at: null, reopened_by: null }).eq('id', s.id);
    if (error?.code === '23505') throw new HttpError(400, 'The student already has an attempt in progress.');
    throw new Error(error?.message ?? 'Could not reopen the attempt.');
  }
  await notify(db, [
    {
      user_id: s.student_id,
      kind: 'announcement',
      title: `Your teacher reopened ${a.title}`,
      body: 'You can start again with a new set of questions.',
      link: `/s/work/${a.id}`,
      assignment_id: a.id,
    },
  ]);
  return fresh;
}
