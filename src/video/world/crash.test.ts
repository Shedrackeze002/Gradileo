import { describe, expect, it } from 'vitest';
import type { WorldTruck } from '../script.ts';
import { pairModel } from './crash.ts';

const semi = (id: string, v: number, mass = 15000, brake?: WorldTruck['brake']): WorldTruck => ({ id, label: id, mass, v, model: 'classic', tone: 'adj', ...(brake ? { brake } : {}) });

describe('pairModel', () => {
  it('stops two equal empty semis at 65 mph in a tenth of a second', () => {
    const m = pairModel(semi('A', 29), semi('B', -29), 2.9);
    expect(m.T).toBeCloseTo(0.1, 6);
    expect(m.peak).toBeCloseTo(8.7e6, 0);
    expect(m.J).toBeCloseTo(435000, 3);
    expect(m.after).toBeCloseTo(0, 9);
    const mid = m.at(0.05);
    expect(mid.force).toBeCloseTo(8.7e6, 0);
    expect(mid.a.v).toBeCloseTo(14.5, 6);
    expect(mid.b.v).toBeCloseTo(-14.5, 6);
    const end = m.at(0.1);
    expect(end.a.crush).toBeCloseTo(1.45, 6);
    expect(end.a.v).toBeCloseTo(0, 6);
    expect(end.lost).toBeCloseTo(2 * 0.5 * 15000 * 29 * 29, 0);
    // The crushed fronts always meet: neither passes through the other.
    for (const t of [0.01, 0.03, 0.07, 0.1, 0.5]) {
      const s = m.at(t);
      expect(s.a.x - s.a.crush).toBeCloseTo(s.b.x + s.b.crush, 9);
    }
  });

  it('drives each truck up to the contact point at its own speed', () => {
    const m = pairModel(semi('A', 29), semi('B', -29), 2.9);
    const s = m.at(-2);
    expect(s.a.x).toBeCloseTo(-58, 9);
    expect(s.b.x).toBeCloseTo(58, 9);
  });

  it('lets a braking truck hit slower, and the wreck move off the other way', () => {
    const m = pairModel(semi('A', 29, 15000, { decel: 4, seconds: 2 }), semi('B', -29), 2.5);
    expect(m.ua).toBeCloseTo(21, 9);
    expect(m.after).toBeCloseTo(-4, 9);
    expect(m.T).toBeCloseTo(0.1, 9);
    // Each truck's velocity changes by 25 m/s.
    expect(m.at(m.T).a.v - 21).toBeCloseTo(-25, 6);
    expect(m.at(m.T).b.v + 29).toBeCloseTo(25, 6);
    // Braking: 2 s at 4 m/s² from 29 m/s covers 50 m.
    expect(m.at(-2).a.x).toBeCloseTo(-50, 9);
    expect(m.at(-1).a.brake).toBeCloseTo(60000, 6);
    // The wreck skids to a stop afterwards.
    expect(Math.abs(m.at(5).a.v)).toBe(0);
  });

  it('pushes loaded trucks 2.4 times as hard', () => {
    const e = pairModel(semi('A', 29), semi('B', -29), 2.9);
    const l = pairModel(semi('A', 29, 36000), semi('B', -29, 36000), 2.9);
    expect(l.peak / e.peak).toBeCloseTo(2.4, 9);
    expect(l.T).toBeCloseTo(e.T, 9);
  });
});
