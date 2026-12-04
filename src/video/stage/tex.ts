/**
 * Text for the video stage: Markdown with $inline maths$, and [[tone:words]] to colour words with
 * the fixed video colours (for example [[opp:opposite]]). In maths, \opp{…}, \adj{…}, \hyp{…},
 * \thc{…} (θ), \brand{…}, \good{…} and \bad{…} do the same.
 */
import katex from 'katex';
// Chemistry in the maths: \ce{H2SO4}.
import 'katex/contrib/mhchem';
import { marked } from 'marked';

/**
 * The paper style (a video whose script sets `style: 'paper'`): dark ink on a light page, with one
 * accent colour. The build opens the stage with ?style=paper, and this module is evaluated before
 * any view, so every colour below is fixed before the first frame is drawn.
 */
export const PAPER = typeof location !== 'undefined' && new URLSearchParams(location.search).get('style') === 'paper';

const DARK_TONES = {
  theta: '#FFD166',
  opp: '#FF8A4C',
  adj: '#4DA3FF',
  hyp: '#F472B6',
  brand: '#A78BFA',
  good: '#34D399',
  bad: '#F87171',
} as const;

/** The same meanings on paper, deep enough to read on a light page. */
const PAPER_TONES: Record<keyof typeof DARK_TONES, string> = {
  theta: '#C27C0E',
  opp: '#E0592A',
  adj: '#2F6FEB',
  hyp: '#D23F86',
  brand: '#6D4AFF',
  good: '#0E9468',
  bad: '#D64545',
};

export const TONES: Record<keyof typeof DARK_TONES, string> = PAPER ? PAPER_TONES : DARK_TONES;

/**
 * Colours the views paint with directly (SVG attributes cannot read CSS variables): the ink, the
 * fill of a body, the ground, a faint panel.
 */
export const P = PAPER
  ? { ink: 'rgb(28 26 36)', ink2: 'rgb(74 70 90)', ink3: 'rgb(140 134 150)', body: '#FFFDF8', page: '#F5F2EA', ground: '#1C1A24', rough: '#9C7A5E', spring: '#4A465A', shine: '#1C1A24', panel: 'rgb(28 26 36 / 0.035)', panelLine: 'rgb(28 26 36 / 0.16)', track: 'rgb(28 26 36 / 0.06)', beam: 'rgb(28 26 36 / 0.1)', halo: 'rgb(245 242 234 / 0.9)', deep: '#FFFDF8', back: '#FFFDF8', bright: '#1C1A24', glow: 'rgb(109 74 255 / 0.55)', glass: '#4A465A', code: '#FFFDF8', space: 'rgb(28 26 36 / 0.04)', barrier: '#8C86A0', edge: '#1C1A24', frame: 'rgb(28 26 36 / 0.18)', metal: '#8C86A0', stand: '#A49FB5', box: '#ECE8F4', box2: '#DDD8E9', wire: '#4A465A', screen: '#FFFDF8', inset: 'rgb(255 253 248 / 0.92)', rod: '#E8E4F2', light: '#4A465A', lamp: '#D99A1E', white: '#2B2838' }
  : { ink: 'rgb(244 243 255)', ink2: 'rgb(201 198 232)', ink3: 'rgb(142 138 184)', body: '#1b1846', page: '#0d0c24', ground: '#bcd9ff', rough: '#c9a08c', spring: '#d9d4ff', shine: '#fff', panel: 'rgb(255 255 255 / 0.045)', panelLine: 'rgb(255 255 255 / 0.1)', track: 'rgb(255 255 255 / 0.05)', beam: 'rgb(188 217 255 / 0.22)', halo: 'rgb(13 12 36 / 0.85)', deep: '#15123a', back: '#17143c', bright: '#fff', glow: '#fff', glass: '#dfe7ff', code: '#07071a', space: 'rgb(8 7 28 / 0.55)', barrier: '#b9c2ee', edge: '#0d0c24', frame: 'rgb(188 217 255 / 0.25)', metal: '#c9c6e8', stand: '#5b5786', box: '#2a2752', box2: '#3b3866', wire: '#d9d5f2', screen: '#0d0c24', inset: 'rgb(13 12 36 / 0.85)', rod: '#f1eefc', light: '#e8ecff', lamp: '#FFE9A8', white: '#fffdf2' };

/**
 * A see-through colour: a wash over the page (white on the dark style, ink on paper) or one of the
 * tones, at opacity `a` (a number, or an expression in a template).
 */
const WASH = PAPER
  ? { wash: '28 26 36', theta: '194 124 14', good: '14 148 104', brand: '109 74 255', adj: '47 111 235', ground: '28 26 36', ink2: '74 70 90', page: '255 253 248', bad: '214 69 69' }
  : { wash: '255 255 255', theta: '255 209 102', good: '52 211 153', brand: '167 139 250', adj: '77 163 255', ground: '188 217 255', ink2: '201 198 232', page: '13 12 36', bad: '248 113 113' };
export const rgba = (c: keyof typeof WASH, a: number | string) => `rgb(${WASH[c]} / ${a})`;

/**
 * A colour of light, made readable as a line or a label: on the paper page a bright colour such as
 * yellow is darkened, keeping its hue, until it has at least about 3.5:1 contrast with the page. The
 * dark style keeps the colour as it is.
 */
export function ink([r, g, b]: readonly [number, number, number] | readonly number[]): string {
  if (!PAPER) return `rgb(${r} ${g} ${b})`;
  const lin = (c: number) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const lum = (k: number) => 0.2126 * lin(r * k) + 0.7152 * lin(g * k) + 0.0722 * lin(b * k);
  // The page (#F5F2EA) has a luminance of about 0.88; 0.2 gives a contrast of about 3.7 to 1.
  let k = 1;
  while (lum(k) > 0.2 && k > 0.05) k -= 0.02;
  return `rgb(${Math.round(r * k)} ${Math.round(g * k)} ${Math.round(b * k)})`;
}

// "##" is a literal "#" inside a KaTeX macro (a single "#" starts an argument).
const color = (hex: string) => `\\textcolor{##${hex.slice(1)}}{#1}`;
const MACROS: Record<string, string> = {
  '\\opp': color(TONES.opp),
  '\\adj': color(TONES.adj),
  '\\hyp': color(TONES.hyp),
  '\\thc': color(TONES.theta),
  '\\brand': color(TONES.brand),
  '\\good': color(TONES.good),
  '\\bad': color(TONES.bad),
};

const cache = new Map<string, string>();

export function tex(src: string, display = false): string {
  const key = `${display ? 'D' : 'I'}:${src}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const html = katex.renderToString(src, { displayMode: display, throwOnError: true, strict: 'ignore', output: 'html', macros: { ...MACROS } });
  cache.set(key, html);
  return html;
}

/** Inline Markdown with maths and tones. */
export function rich(md: string): string {
  const key = `R:${md}`;
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const maths: string[] = [];
  // `\$` is a dollar sign, as in the lessons, so money stays out of the maths.
  let src = md.replace(/\\\$/g, '\u0000D\u0000').replace(/\$([^$\n]+?)\$/g, (_, t: string) => {
    maths.push(tex(t.trim().replace(/\u0000D\u0000/g, '\\$')));
    return `\u0000M${maths.length - 1}\u0000`;
  });
  src = src.replace(/\[\[(\w+):([^\]]+)\]\]/g, (_, tone: string, words: string) => {
    if (!(tone in TONES)) throw new Error(`Unknown tone "${tone}" in "${md}".`);
    return `<span class="tone-${tone}">${words}</span>`;
  });
  const html = (marked.parseInline(src) as string).replace(/\u0000M(\d+)\u0000/g, (_, i: string) => maths[Number(i)]).replace(/\u0000D\u0000/g, '$');
  cache.set(key, html);
  return html;
}
