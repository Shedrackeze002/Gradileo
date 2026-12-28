/**
 * Canvas pages drawn into PNG pictures without a browser, so the server can show the AI a student's
 * handwriting and sketched graphs when it marks them after submission. The pictures are greyscale:
 * dark ink on white paper, with the paper's squares or lines so a graph can be read off them.
 */
import { BOARD_H, BOARD_W, decodeCanvas, widthAt, type BoardPage, type Stroke } from './ink.ts';

const PAPER = 255;
const RULE = 205;
const INK = 20;
const HIGHLIGHT = 200;
/** Longest piece of a line drawn at once, in pixels: keeps the area searched around it small. */
const PIECE = 12;
/** Most pixels tested for one page, far above real handwriting, so a crafted canvas cannot stall the server. */
const BUDGET = 30_000_000;

export interface Raster {
  width: number;
  height: number;
  /** One byte per pixel, row by row: 0 black, 255 white. */
  pixels: Uint8Array;
}

/** One page drawn at `width` pixels across. */
export function rasterPage(page: BoardPage, width = 1200): Raster {
  const scale = width / BOARD_W;
  const height = Math.round(BOARD_H * scale);
  const pixels = new Uint8Array(width * height).fill(PAPER);
  let budget = BUDGET;

  /** Darkens the pixels within `r` of the segment, with a soft edge. */
  const segment = (ax: number, ay: number, bx: number, by: number, r: number, tone: number) => {
    const x0 = Math.max(0, Math.floor(Math.min(ax, bx) - r - 1));
    const x1 = Math.min(width - 1, Math.ceil(Math.max(ax, bx) + r + 1));
    const y0 = Math.max(0, Math.floor(Math.min(ay, by) - r - 1));
    const y1 = Math.min(height - 1, Math.ceil(Math.max(ay, by) + r + 1));
    if (x1 < x0 || y1 < y0) return;
    budget -= (x1 - x0 + 1) * (y1 - y0 + 1);
    const dx = bx - ax;
    const dy = by - ay;
    const len = dx * dx + dy * dy;
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const t = len ? Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len)) : 0;
        const ex = x - (ax + t * dx);
        const ey = y - (ay + t * dy);
        const cover = r + 0.5 - Math.sqrt(ex * ex + ey * ey);
        if (cover <= 0) continue;
        const value = Math.round(PAPER - Math.min(1, cover) * (PAPER - tone));
        const at = y * width + x;
        if (value < pixels[at]) pixels[at] = value;
      }
    }
  };

  const stroke = (s: Stroke, tone: number) => {
    const p = s.points;
    const n = p.length / 3;
    for (let i = 0; i < Math.max(1, n - 1) && budget > 0; i++) {
      const j = Math.min(n - 1, i + 1);
      const ax = p[i * 3] * scale;
      const ay = p[i * 3 + 1] * scale;
      const bx = p[j * 3] * scale;
      const by = p[j * 3 + 1] * scale;
      const r = Math.max(0.8, (widthAt(s, p[j * 3 + 2]) * scale) / 2);
      const pieces = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / PIECE));
      for (let k = 0; k < pieces && budget > 0; k++) {
        const u = k / pieces;
        const v = (k + 1) / pieces;
        segment(ax + (bx - ax) * u, ay + (by - ay) * u, ax + (bx - ax) * v, ay + (by - ay) * v, r, tone);
      }
    }
  };

  // The paper, at the same spacing as the screen's (drawBackground in src/lib/ink.ts).
  const rule = (x: number, y: number, w: number, h: number) => {
    for (let j = Math.max(0, y); j < Math.min(height, y + h); j++) {
      for (let i = Math.max(0, x); i < Math.min(width, x + w); i++) pixels[j * width + i] = RULE;
    }
  };
  if (page.background === 'grid') {
    for (let x = 40; x < BOARD_W; x += 40) rule(Math.round(x * scale), 0, 1, height);
    for (let y = 40; y < BOARD_H; y += 40) rule(0, Math.round(y * scale), width, 1);
  } else if (page.background === 'lined') {
    for (let y = 60; y < BOARD_H; y += 50) rule(0, Math.round(y * scale), width, 1);
  } else if (page.background === 'dots') {
    for (let x = 40; x < BOARD_W; x += 40) for (let y = 40; y < BOARD_H; y += 40) rule(Math.round(x * scale) - 1, Math.round(y * scale) - 1, 3, 3);
  }

  for (const s of page.strokes) if (s.tool === 'highlighter') stroke(s, HIGHLIGHT);
  for (const s of page.strokes) if (s.tool !== 'highlighter') stroke(s, INK);
  return { width, height, pixels };
}

const CRC = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function chunk(type: string, data: Uint8Array): Uint8Array {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  let c = 0xffffffff;
  for (let i = 4; i < 8 + data.length; i++) c = CRC[(c ^ out[i]) & 0xff] ^ (c >>> 8);
  view.setUint32(8 + data.length, (c ^ 0xffffffff) >>> 0);
  return out;
}

/** A greyscale PNG of the raster. */
export async function encodePng({ width, height, pixels }: Raster): Promise<Uint8Array> {
  // Each row starts with its filter byte (0: the bytes as they are).
  const rows = new Uint8Array((width + 1) * height);
  for (let y = 0; y < height; y++) rows.set(pixels.subarray(y * width, (y + 1) * width), y * (width + 1) + 1);
  // "deflate" is the zlib format PNG uses.
  const packed = new Uint8Array(await new Response(new Blob([rows]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer());
  const header = new Uint8Array(13);
  const view = new DataView(header.buffer);
  view.setUint32(0, width);
  view.setUint32(4, height);
  header[8] = 8; // bits per pixel; colour type and the rest stay 0 (greyscale)
  const parts = [new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', header), chunk('IDAT', packed), chunk('IEND', new Uint8Array(0))];
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

function base64(bytes: Uint8Array): string {
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}

/** A canvas answer's pages as PNG data URLs, up to the last page with working on it. */
export async function canvasPngs(canvas: string | undefined, width = 1200): Promise<string[]> {
  const pages = decodeCanvas(canvas);
  const last = pages.reduce((n, p, i) => (p.strokes.length ? i : n), -1);
  const out: string[] = [];
  for (const page of pages.slice(0, last + 1)) out.push(`data:image/png;base64,${base64(await encodePng(rasterPage(page, width)))}`);
  return out;
}
