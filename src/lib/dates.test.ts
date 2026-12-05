import { describe, expect, it } from 'vitest';
import { dueLabel } from './dates.ts';

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();

describe('due labels', () => {
  it('calls unfinished work past its due date overdue', () => {
    const due = dueLabel(daysAgo(3));
    expect(due.tone).toBe('overdue');
    expect(due.text).toBe('Overdue by 3 days');
  });

  it('never calls handed-in work overdue, even past its due date', () => {
    const due = dueLabel(daysAgo(3), { submittedAt: '2026-12-01T15:00:00Z', late: false });
    expect(due.tone).toBe('neutral');
    expect(due.text).toMatch(/^Submitted Dec \d$/);
  });

  it('says when handed-in work was late', () => {
    const due = dueLabel(daysAgo(5), { submittedAt: daysAgo(1), late: true });
    expect(due.tone).toBe('neutral');
    expect(due.text).toMatch(/^Submitted late · \w{3} \d{1,2}$/);
  });

  it('treats an empty done value as not handed in', () => {
    expect(dueLabel(daysAgo(2), null).tone).toBe('overdue');
  });
});
