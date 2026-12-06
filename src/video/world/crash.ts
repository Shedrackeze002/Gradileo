/**
 * The physics behind a 3D world's head-on crash (src/video/world/semis.ts), worked out from the
 * forces in the same way as motion.ts: two trucks drive at each other (one may brake for the last
 * seconds), their fronts touch at x = 0 at time 0, and the force between them rises in a straight
 * line to a peak and falls back while the fronts crush a set distance between them. They then move
 * on together (the trucks lock) and the wreck skids to a stop.
 *
 * With reduced mass μ = mA·mB/(mA + mB) and closing speed u, the impulse on each truck is J = μu.
 * For a force that rises and falls in a triangle over T seconds, the fronts close in by uT/2, so a
 * crush of d takes T = 2d/u and the peak force is 2J/T.
 */
import type { WorldTruck } from '../script.ts';

/** How hard the locked wreck skids to a stop afterwards (m/s²). */
export const SKID = 4;

export interface TruckState {
  /** Where the truck's front would be without crushing (m); the crushed front is `x ∓ crush`. */
  x: number;
  v: number;
  /** How far its front has crushed (m). */
  crush: number;
  /** Momentum (kg·m/s) and kinetic energy (J). */
  p: number;
  ke: number;
  /** The braking force on it, if it is braking (N, against its motion). */
  brake: number;
}

export interface PairState {
  a: TruckState;
  b: TruckState;
  /** The force each truck feels from the other (N). */
  force: number;
  /** Seconds from first contact. */
  t: number;
  /** The kinetic energy lost so far (J). */
  lost: number;
}

export interface PairModel {
  /** Speeds at contact. */
  ua: number;
  ub: number;
  /** How long the crash lasts (s) and its peak force (N). */
  T: number;
  peak: number;
  /** The impulse on each truck (N·s). */
  J: number;
  /** The wreck's speed just after (m/s). */
  after: number;
  at(t: number): PairState;
  /** The force on each truck at t seconds after contact. */
  forceAt(t: number): number;
}

/** Speed and distance before contact for a truck that may brake: x is its front's position, reaching 0 at t = 0. */
function approach(tr: WorldTruck, t: number, dir: 1 | -1): { x: number; v: number; brake: number } {
  const s = tr.brake?.seconds ?? 0;
  const d = tr.brake?.decel ?? 0;
  const speed0 = Math.abs(tr.v);
  const atContact = Math.max(0, speed0 - d * s);
  // Distance still to cover before contact, from time t (< 0).
  if (t >= -s) {
    const left = -t; // seconds still braking
    const v = atContact + d * left;
    const dist = atContact * left + (d * left * left) / 2;
    return { x: -dir * dist, v: dir * v, brake: d > 0 ? 1 : 0 };
  }
  const braking = atContact * s + (d * s * s) / 2;
  const dist = braking + speed0 * (-t - s);
  return { x: -dir * dist, v: dir * speed0, brake: 0 };
}

/** The model of one pair of trucks: `a` drives right (v > 0), `b` left (v < 0). */
export function pairModel(a: WorldTruck, b: WorldTruck, squeeze: number): PairModel {
  const ua = Math.max(0, a.v - (a.brake ? a.brake.decel * a.brake.seconds : 0));
  const ub = Math.min(0, b.v + (b.brake ? b.brake.decel * b.brake.seconds : 0));
  const u = ua - ub;
  const mu = (a.mass * b.mass) / (a.mass + b.mass);
  const J = mu * u;
  const T = (2 * squeeze) / u;
  const peak = (2 * J) / T;
  const after = (a.mass * ua + b.mass * ub) / (a.mass + b.mass);
  const forceAt = (s: number) => (s <= 0 || s >= T ? 0 : s < T / 2 ? (peak * 2 * s) / T : (peak * 2 * (T - s)) / T);
  /** The impulse delivered by time s, and its integral. */
  const impulse = (s: number) => (s <= 0 ? 0 : s >= T ? J : s < T / 2 ? (peak * s * s) / T : J - (peak * (T - s) ** 2) / T);
  const impulseArea = (s: number): number => {
    if (s <= 0) return 0;
    if (s < T / 2) return (peak * s ** 3) / (3 * T);
    const half = (peak * T * T) / 24;
    if (s < T) return half + J * (s - T / 2) - (peak / T) * (((T / 2) ** 3 - (T - s) ** 3) / 3);
    return impulseArea(T * (1 - 1e-12)) + J * (s - T);
  };
  const ke0 = 0.5 * a.mass * ua * ua + 0.5 * b.mass * ub * ub;
  const truck = (m: number, x: number, v: number, crush: number, brake: number): TruckState => ({ x, v, crush, p: m * v, ke: 0.5 * m * v * v, brake });
  const at = (t: number): PairState => {
    if (t <= 0) {
      const pa = approach(a, t, 1);
      const pb = approach(b, t, -1);
      return {
        a: truck(a.mass, pa.x, pa.v, 0, pa.brake ? a.mass * (a.brake?.decel ?? 0) : 0),
        b: truck(b.mass, pb.x, pb.v, 0, pb.brake ? b.mass * (b.brake?.decel ?? 0) : 0),
        force: 0,
        t,
        lost: 0,
      };
    }
    const s = Math.min(t, T);
    let xa = ua * s - impulseArea(s) / a.mass;
    let xb = ub * s + impulseArea(s) / b.mass;
    let va = ua - impulse(s) / a.mass;
    let vb = ub + impulse(s) / b.mass;
    const rel = u * s - impulseArea(s) / mu;
    if (t > T) {
      // Locked together, the wreck skids to a stop.
      const v0 = after;
      const stop = Math.abs(v0) / SKID;
      const k = Math.min(t - T, stop);
      const d = Math.abs(v0) * k - (SKID * k * k) / 2;
      xa += Math.sign(v0) * d;
      xb += Math.sign(v0) * d;
      va = vb = Math.sign(v0) * Math.max(0, Math.abs(v0) - SKID * k);
    }
    const crush = rel / 2;
    const state = { a: truck(a.mass, xa, va, crush, 0), b: truck(b.mass, xb, vb, crush, 0), force: forceAt(t), t, lost: 0 };
    state.lost = t > T ? ke0 - 0.5 * (a.mass + b.mass) * after * after : ke0 - state.a.ke - state.b.ke;
    return state;
  };
  return { ua, ub, T, peak, J, after, at, forceAt };
}
