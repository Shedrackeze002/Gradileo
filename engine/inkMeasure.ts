/**
 * Measurements of a graph sketched on a canvas answer. A vision model reads a picture of a graph
 * well but can be a square out on a coordinate, so when the strokes show two axes we measure the
 * lines and dots from the strokes themselves and give the AI those numbers with the picture.
 */
import { decodeCanvas, type BoardPage, type Stroke } from './ink.ts';

/** The side of one square of the grid paper, in board units. */
const SQUARE = 40;

interface Shape {
  xs: number[];
  ys: number[];
  /** Distance travelled by the pen. */
  path: number;
  w: number;
  h: number;
  /** Straight line fitted through the points: a point on it and its direction. */
  cx: number;
  cy: number;
  ux: number;
  uy: number;
  /** Furthest any point lies from that line. */
  off: number;
  /** Length along the line. */
  length: number;
}

function shape(s: Stroke): Shape {
  const xs: number[] = [];
  const ys: number[] = [];
  for (let i = 0; i < s.points.length; i += 3) {
    xs.push(s.points[i]);
    ys.push(s.points[i + 1]);
  }
  let path = 0;
  for (let i = 1; i < xs.length; i++) path += Math.hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1]);
  const cx = xs.reduce((a, b) => a + b, 0) / xs.length;
  const cy = ys.reduce((a, b) => a + b, 0) / ys.length;
  let xx = 0;
  let yy = 0;
  let xy = 0;
  for (let i = 0; i < xs.length; i++) {
    xx += (xs[i] - cx) ** 2;
    yy += (ys[i] - cy) ** 2;
    xy += (xs[i] - cx) * (ys[i] - cy);
  }
  const angle = 0.5 * Math.atan2(2 * xy, xx - yy);
  const ux = Math.cos(angle);
  const uy = Math.sin(angle);
  let off = 0;
  let lo = 0;
  let hi = 0;
  for (let i = 0; i < xs.length; i++) {
    const along = (xs[i] - cx) * ux + (ys[i] - cy) * uy;
    off = Math.max(off, Math.abs((xs[i] - cx) * uy - (ys[i] - cy) * ux));
    lo = Math.min(lo, along);
    hi = Math.max(hi, along);
  }
  return { xs, ys, path, w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys), cx, cy, ux, uy, off, length: hi - lo };
}

const straight = (s: Shape, least: number) => s.length >= least && s.off <= Math.max(9, s.length * 0.025) && s.path <= s.length * 1.25;
/** A tap, or a small filled or circled mark, as students plot a point. */
const dot = (s: Shape) => {
  const size = Math.max(s.w, s.h);
  if (size <= 7) return true;
  return size <= 26 && Math.min(s.w, s.h) >= size * 0.6 && s.path >= Math.hypot(s.w, s.h) * 1.9;
};

/** Rounded to a tenth of a square, without "-0". */
const n = (v: number) => String(Math.round(v * 10) / 10 || 0);

function measurePage(page: BoardPage): string | null {
  // Only squared and dotted paper have the squares these numbers count.
  if (page.background !== 'grid' && page.background !== 'dots') return null;
  const shapes = page.strokes.filter((s) => s.tool === 'pen').map(shape);
  // An axis is the one long line in its direction. With two that could be it (the graph of
  // y = -3, or two graphs on one page) we measure nothing rather than guess.
  const only = (list: Shape[]) => {
    const [first, second] = list.sort((a, b) => b.length - a.length);
    return first && (!second || second.length < first.length / 2) ? first : null;
  };
  const across = only(shapes.filter((s) => straight(s, 200) && Math.abs(s.uy) < 0.07));
  const up = only(shapes.filter((s) => straight(s, 200) && Math.abs(s.ux) < 0.07));
  if (!across || !up) return null;
  // Where the axes cross, moved to the grid's corner when drawn right next to one.
  const snap = (v: number) => (Math.abs(v - Math.round(v / SQUARE) * SQUARE) <= 12 ? Math.round(v / SQUARE) * SQUARE : v);
  const ox = snap(up.cx);
  const oy = snap(across.cy);
  if (ox < Math.min(...across.xs) - SQUARE || ox > Math.max(...across.xs) + SQUARE || oy < Math.min(...up.ys) - SQUARE || oy > Math.max(...up.ys) + SQUARE) return null;
  const at = (x: number, y: number) => `(${n((x - ox) / SQUARE)}, ${n((oy - y) / SQUARE)})`;

  const lines = shapes
    .filter((s) => s !== across && s !== up && straight(s, 70))
    .slice(0, 8)
    .map((s) => {
      const half = s.length / 2;
      const ends = [
        { x: s.cx - s.ux * half, y: s.cy - s.uy * half },
        { x: s.cx + s.ux * half, y: s.cy + s.uy * half },
      ].sort((a, b) => a.x - b.x);
      const facts = [`from ${at(ends[0].x, ends[0].y)} to ${at(ends[1].x, ends[1].y)}`];
      if (Math.abs(s.ux) < 0.04) facts.push(`vertical at x = ${n((s.cx - ox) / SQUARE)}`);
      else {
        const slope = -s.uy / s.ux;
        const b = (oy - (s.cy + (s.uy / s.ux) * (ox - s.cx))) / SQUARE;
        facts.push(`slope ${n(slope)}`, `meets the y-axis at ${n(b)}`);
        if (Math.abs(slope) >= 0.05) facts.push(`meets the x-axis at ${n(-b / slope)}`);
      }
      return facts.join(', ');
    });
  const dots = shapes.filter(dot).slice(0, 16).map((s) => at((Math.min(...s.xs) + Math.max(...s.xs)) / 2, (Math.min(...s.ys) + Math.max(...s.ys)) / 2));
  if (!lines.length && !dots.length) return null;
  return [lines.length ? `Straight lines drawn: ${lines.map((l, i) => `line ${i + 1} ${l}`).join('; ')}.` : 'No straight line drawn apart from the axes.', dots.length ? `Small round marks (plotted points, or parts of writing): ${dots.join(', ')}.` : ''].filter(Boolean).join(' ');
}

/** What the strokes of a canvas answer show about its graph, or null when it has no pair of axes. */
export function measureGraph(canvas: string | undefined): string | null {
  const found = decodeCanvas(canvas)
    .map((p, i) => ({ i, text: measurePage(p) }))
    .filter((p) => p.text);
  if (!found.length) return null;
  return found.map((p) => `Page ${p.i + 1}, in grid squares from where the two axes cross (right and up are positive): ${p.text}`).join(' ');
}
