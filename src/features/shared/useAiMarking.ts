import { useEffect, useRef, useState } from 'react';
import { waitingForAi, type AssignmentContent } from '@engine/assemble.ts';
import { api } from '@/data/index.ts';
import { useAiStatus } from '@/data/hooks.ts';
import type { Submission } from '@/data/types.ts';

/** How long the background marking may go without marking anything before it is asked for again. */
const RETRY_AFTER = 150_000;
/** How long after submitting a page still watches for the marks. */
const WATCH_FOR = 6 * 60_000;

/**
 * True while the AI is marking a just-submitted attempt's written answers. Refreshes the page's copy
 * every few seconds, and asks once more if the marking has not finished in good time.
 */
export function useAiMarking(s: Submission | null | undefined, content: AssignmentContent | undefined, refresh: () => void): boolean {
  const left = s && content && s.status !== 'in_progress' ? waitingForAi(s.items, s.responses, content).length : 0;
  const waiting = left > 0;
  const status = useAiStatus(waiting);
  const [, setExpired] = useState(false);
  const age = s?.submittedAt ? Date.now() - Date.parse(s.submittedAt) : Infinity;
  const marking = waiting && !!status.data?.live && age < WATCH_FOR;
  const id = s?.id;
  // How many were waiting when this page first saw the attempt, to tell progress from a stall.
  const first = useRef<{ id?: string; left: number }>({ left: 0 });
  useEffect(() => {
    if (!marking || !id) return;
    const poll = window.setInterval(refresh, 5000);
    const stop = window.setTimeout(() => setExpired(true), Math.max(0, WATCH_FOR - age));
    return () => {
      window.clearInterval(poll);
      window.clearTimeout(stop);
    };
    // `age` and `refresh` change on every render; the timers are set once per attempt being marked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [marking, id]);
  useEffect(() => {
    if (!marking || !id) return;
    if (first.current.id !== id) first.current = { id, left };
    // Each answer marked starts the wait again, so a long run is not asked for twice.
    const wait = left < first.current.left ? RETRY_AFTER : Math.max(5000, RETRY_AFTER - age);
    const again = window.setTimeout(() => void api().autoMark(id).then(refresh, () => {}), wait);
    return () => window.clearTimeout(again);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [marking, id, left]);
  return marking;
}
