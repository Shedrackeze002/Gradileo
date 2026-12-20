/** A teacher moves students they already teach into another of their classes, or adds them to it. */
import { beforeEach, describe, expect, it } from 'vitest';
import { DEMO_PASSWORD, DEMO_TEACHER_EMAIL } from './constants.ts';

class MemoryStorage {
  private m = new Map<string, string>();
  getItem(k: string) {
    return this.m.get(k) ?? null;
  }
  setItem(k: string, v: string) {
    this.m.set(k, String(v));
  }
  removeItem(k: string) {
    this.m.delete(k);
  }
  clear() {
    this.m.clear();
  }
}

async function teacherApi() {
  Object.assign(globalThis, { localStorage: new MemoryStorage(), sessionStorage: new MemoryStorage() });
  const { DemoApi } = await import('./demoApi.ts');
  const api = new DemoApi();
  await api.signIn(DEMO_TEACHER_EMAIL, DEMO_PASSWORD);
  return api;
}

describe('moving students between classes (demo)', () => {
  let api: Awaited<ReturnType<typeof teacherApi>>;
  beforeEach(async () => {
    api = await teacherApi();
  });

  it('moves students out of one class into another and keeps their past work with the old class', async () => {
    const from = (await api.listMyClasses()).find((c) => c.kind === 'teacher' && !c.archived)!;
    const roster = await api.listRoster(from.id);
    expect(roster.length).toBeGreaterThan(2);
    const to = await api.createClass({ name: 'Grade 5', courseId: from.courseId, section: 'Move test' });
    const [a, b] = roster;
    const workBefore = (await api.listSubmissions({ classId: from.id })).filter((s) => s.studentId === a.id).length;

    expect(await api.moveStudents({ fromClassId: from.id, toClassId: to.id, studentIds: [a.id, b.id, a.id], keepInSource: false })).toBe(2);
    const left = (await api.listRoster(from.id)).map((s) => s.id);
    const now = (await api.listRoster(to.id)).map((s) => s.id);
    expect(left).not.toContain(a.id);
    expect(left).not.toContain(b.id);
    expect(now.sort()).toEqual([a.id, b.id].sort());
    expect((await api.listSubmissions({ classId: from.id })).filter((s) => s.studentId === a.id)).toHaveLength(workBefore);
  });

  it('adds students to a second class while they stay in the first', async () => {
    const from = (await api.listMyClasses()).find((c) => c.kind === 'teacher' && !c.archived)!;
    const [a] = await api.listRoster(from.id);
    const to = await api.createClass({ name: 'Grade 5', courseId: from.courseId, section: 'Add test' });
    expect(await api.moveStudents({ fromClassId: from.id, toClassId: to.id, studentIds: [a.id], keepInSource: true })).toBe(1);
    expect((await api.listRoster(from.id)).map((s) => s.id)).toContain(a.id);
    expect((await api.listRoster(to.id)).map((s) => s.id)).toContain(a.id);
  });

  it('refuses the same class, an archived class and students who are not in the first class', async () => {
    const from = (await api.listMyClasses()).find((c) => c.kind === 'teacher' && !c.archived)!;
    const [a] = await api.listRoster(from.id);
    const archived = await api.createClass({ name: 'Old', courseId: from.courseId, section: 'Old' });
    await api.updateClass(archived.id, { archived: true });
    const to = await api.createClass({ name: 'Grade 5', courseId: from.courseId, section: 'Refuse test' });
    await expect(api.moveStudents({ fromClassId: from.id, toClassId: from.id, studentIds: [a.id], keepInSource: false })).rejects.toThrow(/different class/);
    await expect(api.moveStudents({ fromClassId: from.id, toClassId: archived.id, studentIds: [a.id], keepInSource: false })).rejects.toThrow(/active classes/);
    await expect(api.moveStudents({ fromClassId: to.id, toClassId: from.id, studentIds: [a.id], keepInSource: false })).rejects.toThrow(/not in Grade 5/);
    await expect(api.moveStudents({ fromClassId: from.id, toClassId: to.id, studentIds: [], keepInSource: false })).rejects.toThrow(/at least one/);
  });
});
