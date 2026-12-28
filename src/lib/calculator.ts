/**
 * The arithmetic behind the on-screen scientific calculator. It reads what a student types the way
 * a handheld one does (brackets may be left open, 2π and 3(4) multiply, -2² is -4). It is separate
 * from the grading parser, which has no inverse trigonometry, statistics or combinations.
 */

export type AngleMode = 'deg' | 'rad' | 'grad';
export type ResultFormat = 'norm' | 'frac' | 'sci' | 'eng' | 'dms';

export interface CalcContext {
  mode?: AngleMode;
  /** The last answer, typed as Ans. */
  ans?: number;
  /** The memory, typed as M. */
  memory?: number;
  random?: () => number;
}

export class CalcError extends Error {}

// Longest first, so that "sinh" is not read as "sin" followed by "h".
const FUNCTIONS = [
  'RanInt', 'asinh', 'acosh', 'atanh', 'sigma', 'asin', 'acos', 'atan', 'sinh', 'cosh', 'tanh', 'sqrt', 'cbrt', 'root', 'logb', 'mean',
  'sin', 'cos', 'tan', 'log', 'abs', 'sum', 'Pol', 'Rec', 'ln', 'sx',
] as const;
type Fn = (typeof FUNCTIONS)[number];

type Token = { t: 'num'; v: number } | { t: 'const'; v: number } | { t: 'fn'; v: Fn } | { t: 'op'; v: string };

/** The keypad's symbols as plain text. */
function plain(src: string): string {
  return src
    .replace(/(sin|cos|tan)h⁻¹/g, 'a$1h')
    .replace(/(sin|cos|tan)⁻¹/g, 'a$1')
    .replace(/⁻¹/g, 'ⁱ')
    .replace(/σx/g, 'sigma')
    .replace(/Σ/g, 'sum')
    .replace(/√/g, 'sqrt')
    .replace(/∛/g, 'cbrt')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/−/g, '-')
    .replace(/nCr/g, 'C')
    .replace(/nPr/g, 'P')
    .replace(/Ran#/g, 'Ran');
}

function tokenize(src: string, ctx: Required<CalcContext>): Token[] {
  const s = plain(src);
  const out: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const rest = s.slice(i);
    const num = /^(\d+(\.\d*)?|\.\d+)(E[+-]?\d+)?/.exec(rest);
    const fn = FUNCTIONS.find((f) => rest.startsWith(f));
    const named: [string, () => number][] = [
      ['Ans', () => ctx.ans],
      ['Ran', () => Math.floor(ctx.random() * 1000) / 1000],
      ['pi', () => Math.PI],
      ['π', () => Math.PI],
      ['e', () => Math.E],
      ['M', () => ctx.memory],
    ];
    const name = named.find(([n]) => rest.startsWith(n));
    if (/^\s/.test(rest)) i += 1;
    else if (num) {
      out.push({ t: 'num', v: Number(num[0]) });
      i += num[0].length;
    } else if (fn) {
      out.push({ t: 'fn', v: fn });
      i += fn.length;
    } else if (name) {
      out.push({ t: 'const', v: name[1]() });
      i += name[0].length;
    } else if ('+-*/^()!%CP,°′″²³ⁱE'.includes(rest[0])) {
      out.push({ t: 'op', v: rest[0] });
      i += 1;
    } else throw new CalcError(`“${rest[0]}” is not something this calculator reads.`);
  }
  return out;
}

/** Floating-point leftovers such as sin(180°) = 1.2e-16 read as zero. */
const tidy = (x: number) => (Math.abs(x) < 1e-12 ? 0 : x);

/** Stops at the first step with no answer, so that 1÷(1÷0) does not come out as 0. */
function ok(x: number): number {
  if (!Number.isFinite(x)) throw new CalcError('Math error');
  return x;
}

/** a + b, where what is left after the two cancel (0.1 + 0.2 − 0.3) is zero. */
const add = (a: number, b: number) => (Math.abs(a + b) <= 1e-14 * Math.abs(a) ? 0 : a + b);

/** Radians in one unit of the angle mode. */
const unit = (mode: AngleMode) => (mode === 'deg' ? Math.PI / 180 : mode === 'grad' ? Math.PI / 200 : 1);

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0 || n > 170) return NaN;
  let r = 1;
  for (let k = 2; k <= n; k++) r *= k;
  return r;
}

/** nPr, or nCr when `choose` is set. */
function arrangements(n: number, r: number, choose: boolean): number {
  if (!Number.isInteger(n) || !Number.isInteger(r) || r < 0 || r > n || n > 10000) return NaN;
  let out = 1;
  const k = choose ? Math.min(r, n - r) : r;
  for (let i = 0; i < k && Number.isFinite(out); i++) out = choose ? (out * (n - i)) / (i + 1) : out * (n - i);
  return choose ? Math.round(out) : out;
}

/** A root of a negative number: odd roots exist, as in (-8)^(1/3) = -2. */
function power(base: number, exp: number): number {
  if (base >= 0 || Number.isInteger(exp)) return Math.pow(base, exp);
  const q = Math.round(1 / exp);
  return q % 2 !== 0 && Math.abs(1 / q - exp) < 1e-12 ? -Math.pow(-base, exp) : NaN;
}

const total = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

/** Standard deviation of a list: of a sample, or of a whole population. */
function deviation(xs: number[], sample: boolean): number {
  const n = xs.length - (sample ? 1 : 0);
  const m = total(xs) / xs.length;
  return n > 0 ? Math.sqrt(total(xs.map((x) => (x - m) ** 2)) / n) : NaN;
}

function apply(fn: Fn, args: number[], ctx: Required<CalcContext>): number {
  const want = (n: number) => {
    if (args.length !== n) throw new CalcError(n === 1 ? 'That function takes one value.' : `That function takes ${n} values, with a comma between.`);
  };
  switch (fn) {
    case 'mean':
      return total(args) / args.length;
    case 'sum':
      return total(args);
    case 'sx':
      return deviation(args, true);
    case 'sigma':
      return deviation(args, false);
    case 'logb':
      want(2);
      return args[0] > 0 && args[0] !== 1 && args[1] > 0 ? Math.log(args[1]) / Math.log(args[0]) : NaN;
    case 'root':
      want(2);
      return power(args[1], 1 / args[0]);
    case 'RanInt': {
      want(2);
      const [a, b] = args;
      return Number.isInteger(a) && Number.isInteger(b) && a <= b ? a + Math.floor(ctx.random() * (b - a + 1)) : NaN;
    }
    case 'Pol':
    case 'Rec':
      throw new CalcError(`Use ${fn} on its own.`);
    default:
      break;
  }
  want(1);
  const x = args[0];
  const u = unit(ctx.mode);
  // sin(180°) is zero, but the sine of a very small angle is not.
  const trig = (v: number) => (Math.abs(x * u) > 1e-6 ? tidy(v) : v);
  switch (fn) {
    case 'sin':
      return trig(Math.sin(x * u));
    case 'cos':
      return trig(Math.cos(x * u));
    case 'tan':
      return Math.abs(Math.cos(x * u)) < 1e-12 ? NaN : trig(Math.tan(x * u));
    case 'asin':
      return Math.asin(x) / u;
    case 'acos':
      return Math.acos(x) / u;
    case 'atan':
      return Math.atan(x) / u;
    case 'sinh':
      return Math.sinh(x);
    case 'cosh':
      return Math.cosh(x);
    case 'tanh':
      return Math.tanh(x);
    case 'asinh':
      return Math.asinh(x);
    case 'acosh':
      return Math.acosh(x);
    case 'atanh':
      return Math.atanh(x);
    case 'sqrt':
      return Math.sqrt(x);
    case 'cbrt':
      return Math.cbrt(x);
    case 'abs':
      return Math.abs(x);
    case 'log':
      return x > 0 ? Math.log10(x) : NaN;
    case 'ln':
      return x > 0 ? Math.log(x) : NaN;
  }
}

function parse(tokens: Token[], ctx: Required<CalcContext>): number {
  let pos = 0;
  const isOp = (v: string) => {
    const t = tokens[pos];
    return t?.t === 'op' && t.v === v;
  };
  const take = (v: string) => {
    if (!isOp(v)) return false;
    pos += 1;
    return true;
  };

  const sum = (): number => {
    let x = product();
    for (;;) {
      if (take('+')) x = add(x, product());
      else if (take('-')) x = add(x, -product());
      else return x;
    }
  };
  const product = (): number => {
    let x = combination();
    for (;;) {
      const next = tokens[pos];
      if (take('*')) x = ok(x * combination());
      else if (take('/')) x = ok(x / combination());
      // 2π, 3(4) and 2sin(30) multiply.
      else if (next && (next.t === 'const' || next.t === 'fn' || (next.t === 'op' && next.v === '('))) x = ok(x * combination());
      else return x;
    }
  };
  const combination = (): number => {
    let x = signed();
    for (;;) {
      if (take('C')) x = ok(arrangements(x, signed(), true));
      else if (take('P')) x = ok(arrangements(x, signed(), false));
      else return x;
    }
  };
  const signed = (): number => {
    if (take('-')) return -signed();
    if (take('+')) return signed();
    const base = postfixed();
    return take('^') ? ok(power(base, signed())) : base;
  };
  const postfixed = (): number => {
    let x = primary();
    for (;;) {
      if (take('!')) x = ok(factorial(x));
      else if (take('%')) x /= 100;
      else if (take('°')) x = degrees(x);
      else if (take('²')) x = ok(x * x);
      else if (take('³')) x = ok(x * x * x);
      else if (take('ⁱ')) x = ok(1 / x);
      // "×10ˣ" after Ans, π or a bracket; after digits it is part of the number.
      else if (take('E')) x = ok(x * 10 ** signed());
      else return x;
    }
  };
  /** 30°15′36″: the angle in the unit of the angle mode. */
  const degrees = (whole: number): number => {
    let value = whole;
    for (const [mark, part] of [['′', 60], ['″', 3600]] as const) {
      const t = tokens[pos];
      const after = tokens[pos + 1];
      if (t?.t === 'num' && after?.t === 'op' && after.v === mark) {
        value += t.v / part;
        pos += 2;
      }
    }
    return (value * (Math.PI / 180)) / unit(ctx.mode);
  };
  const close = () => {
    // A bracket left open at the end closes itself.
    if (!take(')') && pos < tokens.length) throw new CalcError('Check the brackets.');
  };
  const primary = (): number => {
    const t = tokens[pos];
    if (!t) throw new CalcError('Finish the calculation.');
    pos += 1;
    if (t.t === 'num' || t.t === 'const') return ok(t.v);
    if (t.t === 'fn') {
      if (!take('(')) return ok(apply(t.v, [signed()], ctx));
      const args = [sum()];
      while (take(',')) args.push(sum());
      close();
      return ok(apply(t.v, args, ctx));
    }
    if (t.v === '(') {
      const x = sum();
      close();
      return x;
    }
    throw new CalcError('Check the calculation.');
  };

  const value = sum();
  if (pos < tokens.length) throw new CalcError('Check the calculation.');
  return ok(value);
}

const withDefaults = (ctx: CalcContext): Required<CalcContext> => ({ mode: 'deg', ans: 0, memory: 0, random: Math.random, ...ctx });

export function calculate(src: string, context: CalcContext = {}): number {
  const ctx = withDefaults(context);
  return parse(tokenize(src, ctx), ctx);
}

export interface Line {
  /** What Ans becomes. */
  value: number;
  /** Pol and Rec give two answers, already written out. */
  pair?: string;
}

/** A whole line of the display: a calculation, or a change between polar and rectangular form. */
export function calculateLine(src: string, context: CalcContext = {}): Line {
  const ctx = withDefaults(context);
  const tokens = tokenize(src, ctx);
  const head = tokens[0];
  if (head?.t !== 'fn' || (head.v !== 'Pol' && head.v !== 'Rec')) return { value: parse(tokens, ctx) };
  const inside = tokens.slice(tokens[1]?.t === 'op' && tokens[1].v === '(' ? 2 : 1);
  const last = inside[inside.length - 1];
  if (last?.t === 'op' && last.v === ')') inside.pop();
  let depth = 0;
  const comma = inside.findIndex((t) => {
    if (t.t === 'op') depth += t.v === '(' ? 1 : t.v === ')' ? -1 : 0;
    return depth === 0 && t.t === 'op' && t.v === ',';
  });
  if (comma < 0) throw new CalcError(`${head.v} takes two values, with a comma between.`);
  const a = parse(inside.slice(0, comma), ctx);
  const b = parse(inside.slice(comma + 1), ctx);
  if (head.v === 'Pol') {
    const r = Math.hypot(a, b);
    return { value: r, pair: `r = ${formatResult(r)}, θ = ${formatResult(Math.atan2(b, a) / unit(ctx.mode))}` };
  }
  // Zero next to the length of the line, not next to zero: 1.6×10^-19 is a real coordinate.
  const side = (v: number) => (Math.abs(v) <= 1e-12 * Math.abs(a) ? 0 : v);
  const x = side(a * Math.cos(b * unit(ctx.mode)));
  return { value: x, pair: `x = ${formatResult(x)}, y = ${formatResult(side(a * Math.sin(b * unit(ctx.mode))))}` };
}

/** Up to ten significant figures, with very large and very small numbers as powers of ten. */
export function formatResult(x: number): string {
  const s = String(Number(x.toPrecision(10)));
  const [digits, exp] = s.split('e');
  return exp === undefined ? s : `${digits}×10^${Number(exp)}`;
}

/** The nearest fraction with a denominator up to 10 000, if the number is one. */
function fraction(x: number): string | null {
  let [h0, h1, k0, k1] = [0, 1, 1, 0];
  let rest = Math.abs(x);
  for (let i = 0; i < 32; i++) {
    const a = Math.floor(rest);
    [h0, h1] = [h1, a * h1 + h0];
    [k0, k1] = [k1, a * k1 + k0];
    if (k1 > 10000 || h1 > 1e10) return null;
    if (Math.abs(Math.abs(x) - h1 / k1) <= 1e-10 * Math.max(1, Math.abs(x))) return k1 === 1 ? null : `${x < 0 ? '-' : ''}${h1}/${k1}`;
    rest = 1 / (rest - a);
  }
  return null;
}

function powerOfTen(x: number, step: number): string {
  if (x === 0) return '0';
  let exp = Math.floor(Math.floor(Math.log10(Math.abs(x))) / step) * step;
  let digits = Number((x / 10 ** exp).toPrecision(10));
  // Rounding can carry 9.999999999999 up to 10.
  if (Math.abs(digits) >= 10 ** step) {
    digits /= 10 ** step;
    exp += step;
  }
  return `${digits}×10^${exp}`;
}

function sexagesimal(x: number): string {
  const all = Math.round(Math.abs(x) * 3600 * 100) / 100;
  const d = Math.floor(all / 3600);
  const m = Math.floor((all - d * 3600) / 60);
  const s = Number((all - d * 3600 - m * 60).toFixed(2));
  return `${x < 0 ? '-' : ''}${d}°${m}′${s}″`;
}

/** The answer in the chosen form; a number with no such form is written as usual. */
export function formatAs(x: number, format: ResultFormat): string {
  if (format === 'frac') return fraction(x) ?? formatResult(x);
  if (format === 'sci') return powerOfTen(x, 1);
  if (format === 'eng') return powerOfTen(x, 3);
  if (format === 'dms') return sexagesimal(x);
  return formatResult(x);
}
