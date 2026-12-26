import { describe, expect, it } from 'vitest';
import { createClient } from '@supabase/supabase-js';
import { callFunction, STOPPED_MESSAGE } from './functions.ts';

/** The real Supabase functions client, answering with these statuses in turn. */
function client(...replies: Array<[number, unknown]>) {
  let calls = 0;
  const fetch = async () => {
    const [status, body] = replies[calls++];
    return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
  };
  const supabase = createClient('https://example.test', 'anon-key', { global: { fetch: fetch as typeof globalThis.fetch }, auth: { persistSession: false } });
  return { functions: supabase.functions, calls: () => calls };
}

const STOPPED: [number, unknown] = [546, { code: 'WORKER_RESOURCE_LIMIT' }];

describe('callFunction', () => {
  it('repeats an AI call once when its worker was stopped', async () => {
    const c = client(STOPPED, [200, { draft: 'ok' }]);
    await expect(callFunction(c.functions, 'ai-agent', { action: 'draft' })).resolves.toEqual({ draft: 'ok' });
    expect(c.calls()).toBe(2);
  });

  it('says what happened in plain words when the repeat is stopped too', async () => {
    const c = client(STOPPED, STOPPED);
    await expect(callFunction(c.functions, 'ai-agent', { action: 'draft' })).rejects.toThrow(STOPPED_MESSAGE);
    expect(c.calls()).toBe(2);
  });

  it('does not repeat a call to a function that may already have saved something', async () => {
    const c = client(STOPPED);
    await expect(callFunction(c.functions, 'grade-submission', { action: 'submit' })).rejects.toThrow(STOPPED_MESSAGE);
    expect(c.calls()).toBe(1);
  });

  it('keeps the function’s own error message and does not repeat other failures', async () => {
    const c = client([429, { error: 'Please try again later.' }]);
    await expect(callFunction(c.functions, 'ai-agent', { action: 'draft' })).rejects.toThrow('Please try again later.');
    expect(c.calls()).toBe(1);
  });
});
