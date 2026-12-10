import { useLayoutEffect, useRef } from 'react';
import { WORLD_PARTS, type WorldEl } from '../script.ts';
import { ownPart, type ElState } from '../timeline.ts';
import { drawWorld } from '../world/semis.ts';

/** The stage is captured at 1.5 times its CSS size (1280 × 720 for 1080p). */
const SCALE = 1.5;

/** A realistic 3D world (src/video/world/), drawn with three.js into a canvas on the page. */
/** `flat` drops the rounded corners and shadow (a thumbnail filled edge to edge). */
export function WorldView({ el, st, w, h, flat }: { el: WorldEl; st: ElState | undefined; w: number; h: number; flat?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const p = st?.p ?? 0;
  const plays = st?.plays ?? [];
  const [clip, seconds] = plays.length ? plays[plays.length - 1] : (el.poster ?? [Object.keys(el.clips)[0], 0]);
  const parts = Object.fromEntries(WORLD_PARTS.map((n) => [n, ownPart(st, n)]));
  const key = JSON.stringify([clip, seconds, parts, w, h]);
  useLayoutEffect(() => {
    if (ref.current && p > 0) drawWorld(ref.current, el, clip, seconds, parts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [el, key, p > 0]);
  return (
    <canvas
      ref={ref}
      width={Math.round(w * SCALE)}
      height={Math.round(h * SCALE)}
      style={{ width: w, height: h, display: 'block', opacity: p, ...(flat ? {} : { borderRadius: 14, boxShadow: '0 8px 30px rgba(28, 26, 36, 0.18)' }) }}
    />
  );
}
