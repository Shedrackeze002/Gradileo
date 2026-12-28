/**
 * The scientific calculator on questions that allow one. It opens inside the page, so using it in
 * exam mode never counts as leaving. The panel, its history and its memory stay as the student moves
 * between questions, and it closes once no question on screen offers a calculator.
 *
 * It is imported with the question, not loaded on the first press: a chunk fetched in the middle of
 * an exam could reload the page after a deploy.
 */
import { useEffect, useId, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { Calculator as CalculatorIcon, Delete, X } from 'lucide-react';
import { calculateLine, formatAs, type AngleMode, type CalcContext, type ResultFormat } from '@/lib/calculator.ts';
import { cn } from '@/lib/cn.ts';

interface Entry {
  expr: string;
  value: number;
  pair?: string;
}

interface State {
  open: boolean;
  expr: string;
  ans: number;
  memory: number;
  mode: AngleMode;
  format: ResultFormat;
  second: boolean;
  hyp: boolean;
  /** What Ans was when the line on show was worked out. */
  before: number;
  /** Just opened by its button, so the cursor belongs here. Moving between questions leaves it. */
  focusNext: boolean;
  /** "=" was just pressed: a digit starts afresh and an operator carries on from the answer. */
  done: boolean;
  pair: string | null;
  error: string | null;
  history: Entry[];
  /** Opened from inside a pop-up window, so it has to be drawn above that. */
  over: boolean;
  /** The page the sums belong to. */
  page: string;
  /** The calculator buttons on screen; the first one draws the panel. */
  hosts: string[];
}

const fresh = { expr: '', ans: 0, before: 0, focusNext: false, memory: 0, done: false, pair: null, error: null, history: [] as Entry[], second: false, hyp: false };
let state: State = { ...fresh, open: false, over: false, mode: 'deg', format: 'norm', page: '', hosts: [] };
const listeners = new Set<() => void>();
function set(patch: Partial<State>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const useCalculator = () => useSyncExternalStore(subscribe, () => state);

/** Forget the sums, history and memory: called when an attempt is left, so none carry to the next. */
export function clearCalculator() {
  set({ ...fresh, open: false, page: '' });
}

export function CalculatorButton() {
  const id = useId();
  const s = useCalculator();
  useEffect(() => {
    const page = window.location.pathname;
    // Another assignment or lesson starts with a clear calculator.
    set({ ...(state.page === page ? {} : { ...fresh, open: false, page }), hosts: [...state.hosts, id] });
    return () => {
      set({ hosts: state.hosts.filter((h) => h !== id) });
      // Moving to the next question swaps one button for another, so wait before closing.
      setTimeout(() => {
        if (state.hosts.length > 0) return;
        if (window.location.pathname === state.page) set({ open: false });
        else clearCalculator();
      }, 0);
    };
  }, [id]);
  return (
    <>
      <button
        type="button"
        onClick={(e) => set({ open: !state.open, focusNext: !state.open, over: !!e.currentTarget.closest('[role="dialog"]') })}
        aria-expanded={s.open}
        className={cn(
          'inline-flex min-h-[2.5rem] shrink-0 items-center gap-1.5 rounded-xl border px-3 text-sm font-semibold transition',
          s.open ? 'border-brand bg-brand-100 text-brand-800' : 'border-line bg-surface text-ink-2 hover:bg-surface-2',
        )}
      >
        <CalculatorIcon className="h-4 w-4" /> Calculator
      </button>
      {s.open && s.hosts[0] === id && createPortal(<Panel />, document.body)}
    </>
  );
}

interface Key {
  label: string;
  /** What the key types; defaults to its label. */
  types?: string;
  /** The name read out, where the label is a symbol. */
  name?: string;
  /** A key that does something instead of typing. */
  action?: 'second' | 'hyp' | 'del' | 'clear' | 'equals' | 'memoryAdd' | 'memorySubtract' | 'memoryClear';
}

const fn = (label: string, name?: string): Key => ({ label, types: `${label}(`, name });
const DMS: Key = { label: '°′″', name: 'degrees, minutes, seconds' };

/** The function keys, each with what it becomes after "2nd". */
const FUNCTION_KEYS: [Key, Key?][] = [
  [{ label: '2nd', action: 'second' }],
  [{ label: 'hyp', action: 'hyp', name: 'hyperbolic' }],
  [fn('sin'), fn('sin⁻¹', 'inverse sine')],
  [fn('cos'), fn('cos⁻¹', 'inverse cosine')],
  [fn('tan'), fn('tan⁻¹', 'inverse tangent')],
  [{ label: 'π', name: 'pi' }, { label: 'e' }],
  [{ label: 'x²', types: '²', name: 'squared' }, { label: 'x³', types: '³', name: 'cubed' }],
  [{ label: 'xʸ', types: '^', name: 'to the power' }, { label: 'ʸ√x', types: 'root(', name: 'root: type the root, a comma, then the number' }],
  [{ label: '√', types: '√(', name: 'square root' }, { label: '∛', types: '∛(', name: 'cube root' }],
  [{ label: 'x⁻¹', types: '⁻¹', name: 'reciprocal' }, { label: '|x|', types: 'abs(', name: 'absolute value' }],
  [fn('log'), { label: '10ˣ', types: '10^(', name: 'ten to the power' }],
  [fn('ln'), { label: 'eˣ', types: 'e^(', name: 'e to the power' }],
  [{ label: '(' }, { label: 'Pol', types: 'Pol(', name: 'rectangular to polar' }],
  [{ label: ')' }, { label: 'Rec', types: 'Rec(', name: 'polar to rectangular' }],
  [{ label: ',', name: 'comma' }],
  [{ label: 'x!', types: '!', name: 'factorial' }, DMS],
  [{ label: '%', name: 'percent' }, { label: 'logₐ', types: 'logb(', name: 'log to a base: type the base, a comma, then the number' }],
  [{ label: 'Ran#', name: 'random number' }, { label: 'RanInt', types: 'RanInt(', name: 'random whole number' }],
  [{ label: 'nCr', name: 'combinations' }, { label: 'nPr', name: 'permutations' }],
  [fn('mean'), { label: 'Σ', types: 'Σ(', name: 'sum' }],
  [{ label: 'sx', types: 'sx(', name: 'sample standard deviation' }, { label: 'σx', types: 'σx(', name: 'population standard deviation' }],
  [{ label: 'M+', action: 'memoryAdd', name: 'add to memory' }, { label: 'M−', action: 'memorySubtract', name: 'take from memory' }],
  [{ label: 'MR', types: 'M', name: 'recall memory' }],
  [{ label: 'MC', action: 'memoryClear', name: 'clear memory' }],
];

const NUMBER_KEYS: Key[] = [
  { label: '7' }, { label: '8' }, { label: '9' }, { label: 'del', action: 'del', name: 'delete' }, { label: 'AC', action: 'clear', name: 'clear' },
  { label: '4' }, { label: '5' }, { label: '6' }, { label: '×', name: 'times' }, { label: '÷', name: 'divide' },
  { label: '1' }, { label: '2' }, { label: '3' }, { label: '+', name: 'plus' }, { label: '−', name: 'minus' },
  { label: '0' }, { label: '.' }, { label: '×10ˣ', types: 'E', name: 'times ten to the power' }, { label: 'Ans', name: 'last answer' }, { label: '=', action: 'equals', name: 'equals' },
];

const hyperbolic = (k: Key): Key => {
  const m = /^(sin|cos|tan)(⁻¹)?$/.exec(k.label);
  if (!m) return k;
  const label = `${m[1]}h${m[2] ?? ''}`;
  return { label, types: `${label}(`, name: `${m[2] ? 'inverse ' : ''}hyperbolic ${m[1]}` };
};

/** What "delete" takes away in one press: a whole function name, not a letter of it. */
const WHOLE = [
  ...FUNCTION_KEYS.flatMap((pair) => pair.flatMap((k) => (k ? [k, hyperbolic(k)] : []))).map((k) => k.types ?? k.label),
  'Ans',
]
  .filter((t) => t.length > 1)
  .sort((a, b) => b.length - a.length);

/** Keys, on the keypad or a keyboard, that carry on from the last answer. */
const CONTINUES = /^(\+|−|-|×|\*|÷|\/|\^|²|³|⁻¹|!|%|°|E|nCr|nPr)/;

const FORMATS: Record<ResultFormat, string> = { norm: 'Dec', frac: 'Frac', sci: 'Sci', eng: 'Eng', dms: 'DMS' };

const context = (): CalcContext => ({ mode: state.mode, ans: state.ans, memory: state.memory });

/** Work out the line. Returns false, showing why, when it has no answer. */
function equals(): boolean {
  if (state.done) return true; // "=" twice must not apply "Ans+1" a second time.
  if (!state.expr) return false;
  try {
    const { value, pair } = calculateLine(state.expr, context());
    set({ before: state.ans, ans: value, pair: pair ?? null, done: true, error: null, history: [...state.history, { expr: state.expr, value, pair }].slice(-30) });
    return true;
  } catch (e) {
    set({ error: (e as Error).message });
    return false;
  }
}

function Panel() {
  const s = useCalculator();
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const past = useRef<HTMLDivElement>(null);
  const cursor = useRef<number | null>(null);
  const [, redraw] = useState(0);

  useLayoutEffect(() => {
    const el = input.current;
    if (!el || cursor.current === null) return;
    el.focus({ preventScroll: true });
    el.setSelectionRange(cursor.current, cursor.current);
    if (cursor.current === el.value.length) el.scrollLeft = el.scrollWidth;
    cursor.current = null;
  });

  useEffect(() => {
    const el = past.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [s.history.length]);

  useEffect(() => {
    if (state.focusNext) input.current?.focus({ preventScroll: true });
    set({ focusNext: false });
    // On a phone the panel covers the bottom of the page, so make room to scroll above it, and put
    // it away when the student goes to type an answer.
    const phone = window.matchMedia('(max-width: 639px)');
    const before = document.body.style.paddingBottom;
    if (phone.matches && panel.current) document.body.style.paddingBottom = `${panel.current.offsetHeight}px`;
    const onFocus = (e: FocusEvent) => {
      const t = e.target as HTMLElement;
      if (phone.matches && t.matches('input, textarea, [contenteditable="true"]') && !panel.current?.contains(t)) set({ open: false });
    };
    document.addEventListener('focusin', onFocus);
    return () => {
      document.removeEventListener('focusin', onFocus);
      document.body.style.paddingBottom = before;
    };
  }, []);

  let shown = '';
  if (s.done) shown = s.pair ?? `= ${formatAs(s.ans, s.format)}`;
  // A random number would change at every redraw, so it waits for "=".
  else if (s.expr && !s.expr.includes('Ran')) {
    try {
      const line = calculateLine(s.expr, context());
      shown = line.pair ?? `= ${formatAs(line.value, s.format)}`;
    } catch {
      /* half typed: nothing to show until "=" */
    }
  }

  /** Put text at the cursor, replacing what is selected. */
  const type = (text: string) => {
    const el = input.current;
    let start = el?.selectionStart ?? state.expr.length;
    let end = el?.selectionEnd ?? start;
    let expr = state.expr;
    if (state.done) {
      expr = CONTINUES.test(text) ? 'Ans' : '';
      start = end = expr.length;
    }
    // One key writes the three marks of an angle in turn.
    if (text === DMS.label) text = /°\d+(\.\d*)?$/.test(expr.slice(0, start)) ? '′' : /′\d+(\.\d*)?$/.test(expr.slice(0, start)) ? '″' : '°';
    cursor.current = start + text.length;
    set({ expr: expr.slice(0, start) + text + expr.slice(end), done: false, error: null });
    redraw((n) => n + 1);
  };

  const press = (key: Key) => {
    switch (key.action) {
      case 'second':
        return set({ second: !state.second });
      case 'hyp':
        return set({ hyp: !state.hyp });
      case 'equals':
        equals();
        return;
      case 'clear':
        cursor.current = 0;
        set({ expr: '', done: false, pair: null, error: null });
        return redraw((n) => n + 1);
      case 'del': {
        const el = input.current;
        let start = el?.selectionStart ?? state.expr.length;
        const end = el?.selectionEnd ?? start;
        if (start === end) {
          const before = state.expr.slice(0, start);
          start -= WHOLE.find((t) => before.endsWith(t))?.length ?? (before ? 1 : 0);
        }
        cursor.current = start;
        set({ expr: state.expr.slice(0, start) + state.expr.slice(end), done: false, error: null });
        return redraw((n) => n + 1);
      }
      case 'memoryAdd':
      case 'memorySubtract': {
        if (!state.expr) set({ expr: 'Ans', done: false });
        if (equals()) set({ memory: state.memory + (key.action === 'memoryAdd' ? state.ans : -state.ans) });
        return;
      }
      case 'memoryClear':
        return set({ memory: 0 });
      default:
        type(key.types ?? key.label);
        // "2nd" and "hyp" last for one key, so a later "sin" is an ordinary sine again.
        if (state.second || state.hyp) set({ second: false, hyp: false });
    }
  };

  const button = (k: Key, className: string, pressed?: boolean) => (
    <button
      key={k.label}
      type="button"
      // Keep the cursor where it is in the display.
      onPointerDown={(e) => e.preventDefault()}
      onClick={() => press(k)}
      aria-label={k.name}
      aria-pressed={pressed}
      className={cn('flex min-w-0 items-center justify-center rounded-lg font-semibold transition active:scale-95', className)}
    >
      {k.action === 'del' ? <Delete className="h-5 w-5" /> : k.label}
    </button>
  );

  return (
    <div
      ref={panel}
      role="dialog"
      aria-label="Scientific calculator"
      onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => {
        e.stopPropagation();
        if (e.key === 'Escape') set({ open: false });
      }}
      className={cn('fixed inset-x-0 bottom-0 max-h-[calc(100dvh-3.5rem)] space-y-2 overflow-y-auto rounded-t-2xl border border-line bg-surface p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-pop sm:inset-x-auto sm:bottom-20 sm:right-4 sm:max-h-[calc(100dvh-5.5rem)] sm:w-[21rem] sm:rounded-2xl sm:pb-3', s.over ? 'z-[55]' : 'z-40')}
    >
      <div className="flex items-center gap-2">
        <div className="flex rounded-lg bg-surface-2 p-0.5 text-xs font-semibold" role="group" aria-label="Angle unit">
          {(['deg', 'rad', 'grad'] as const).map((m) => (
            <button key={m} type="button" aria-pressed={s.mode === m} // The same line in the new unit, with the Ans it was first worked out with.
              onClick={() => set({ mode: m, ans: state.done ? state.before : state.ans, done: false, error: null })} className={cn('rounded-md px-2.5 py-1 uppercase', s.mode === m ? 'bg-surface text-brand-800 shadow-sm' : 'text-ink-3')}>
              {m}
            </button>
          ))}
        </div>
        <button
          type="button"
          onPointerDown={(e) => e.preventDefault()}
          onClick={() => set({ format: (Object.keys(FORMATS) as ResultFormat[])[(Object.keys(FORMATS).indexOf(s.format) + 1) % 5] })}
          className="rounded-lg bg-surface-2 px-2.5 py-1.5 text-xs font-semibold text-ink-2 hover:bg-brand-100"
          aria-label={`Answer form: ${FORMATS[s.format]}. Press to change`}
        >
          Show: {FORMATS[s.format]}
        </button>
        <span className="flex-1 text-xs font-semibold text-brand-700">{s.memory !== 0 && 'M'}</span>
        <button type="button" onClick={() => set({ open: false })} className="rounded-lg p-1.5 text-ink-2 hover:bg-surface-2" aria-label="Close calculator">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="rounded-xl border border-line bg-surface-2/60 px-3 py-1.5 font-mono">
        <div ref={past} className="h-9 overflow-y-auto sm:h-[1.125rem] text-right text-xs leading-[1.125rem] text-ink-3" aria-label="Earlier calculations">
          {s.history.map((h, i) => (
            <button
              key={i}
              type="button"
              onPointerDown={(e) => e.preventDefault()}
              onClick={() => {
                cursor.current = h.expr.length;
                set({ expr: h.expr, done: false, error: null });
              }}
              className="block w-full truncate text-right hover:text-ink"
              title="Use this calculation again"
            >
              {h.expr} {h.pair ?? `= ${formatAs(h.value, s.format)}`}
            </button>
          ))}
        </div>
        <input
          ref={input}
          value={s.expr}
          inputMode="none"
          autoComplete="off"
          spellCheck={false}
          aria-label="Calculation"
          placeholder="0"
          onChange={(e) => set({ expr: e.target.value, done: false, error: null })}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === '=') {
              e.preventDefault();
              equals();
            } else if (state.done && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
              e.preventDefault();
              type(e.key);
            }
          }}
          className="w-full bg-transparent text-right text-base text-ink outline-none placeholder:text-ink-3"
        />
        <div className={cn('h-8 truncate text-right font-bold leading-8', s.error ? 'text-base text-bad-ink' : cn(shown.length > 18 ? 'text-base' : 'text-2xl', s.done ? 'text-ink' : 'text-ink-3'))} aria-live="polite" data-testid="calculator-result">
          {s.error ?? shown}
        </div>
      </div>

      <div className="grid grid-cols-6 gap-1">
        {FUNCTION_KEYS.map(([first, other]) => {
          const base = s.second && other ? other : first;
          const k = s.hyp ? hyperbolic(base) : base;
          const toggle = k.action === 'second' ? s.second : k.action === 'hyp' ? s.hyp : undefined;
          return button(k, cn('h-8 text-[0.8125rem] sm:h-7', toggle ? 'bg-brand text-white' : 'bg-surface-2 text-ink-2 hover:bg-brand-100'), toggle);
        })}
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {NUMBER_KEYS.map((k) =>
          button(
            k,
            cn(
              'h-10 sm:h-8',
              k.label === '×10ˣ' ? 'text-[0.8125rem]' : 'text-base',
              k.action === 'equals' ? 'bg-brand text-white hover:opacity-90' : /^[0-9.]$/.test(k.label) ? 'border border-line bg-surface text-ink hover:bg-surface-2' : 'bg-surface-2 text-ink hover:bg-brand-100',
            ),
          ),
        )}
      </div>
    </div>
  );
}
