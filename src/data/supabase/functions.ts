/**
 * Calling an Edge Function, with the function's own error message when it sends one.
 *
 * Supabase keeps a function's worker alive for 150 seconds on the free plan and serves several
 * requests with it, so a long AI request that lands on a worker already in use can be stopped part
 * way through (status 546). That worker is gone afterwards, so one repeat of an `ai-agent` call
 * starts on a fresh one. Its actions keep nothing until their last step, which makes a stopped call
 * safe to repeat (it counts twice towards the hourly limit).
 */
import type { SupabaseClient } from '@supabase/supabase-js';

/** The status Supabase answers with when it stops a worker for using up its time or memory. */
const WORKER_STOPPED = 546;
const REPEATABLE = new Set(['ai-agent']);
export const STOPPED_MESSAGE = 'The server stopped this request because it ran too long. Please try again, or ask for less at once.';

export async function callFunction<T>(functions: SupabaseClient['functions'], fn: string, body: Record<string, unknown>): Promise<T> {
  const status = (error: unknown) => (error as { context?: { status?: number } } | null)?.context?.status;
  let { data, error } = await functions.invoke(fn, { body });
  if (status(error) === WORKER_STOPPED && REPEATABLE.has(fn)) ({ data, error } = await functions.invoke(fn, { body }));
  if (error) {
    if (status(error) === WORKER_STOPPED) throw new Error(STOPPED_MESSAGE);
    // Surface the function's JSON error message when available.
    let message = (error as Error).message;
    try {
      const ctx = (error as { context?: Response }).context;
      if (ctx && typeof ctx.json === 'function') {
        const j = await ctx.json();
        if (j?.error) message = j.error;
      }
    } catch {
      /* keep default message */
    }
    throw new Error(message);
  }
  if (data && typeof data === 'object' && 'error' in (data as Record<string, unknown>)) throw new Error(String((data as { error: unknown }).error));
  return data as T;
}
