/**
 * The elements of the paper style (`style: 'paper'`): a headline that types itself on, cards that
 * pop in one after another, bars that grow, the numbered step at the top of a scene, and simple
 * drawings that slide in. Everything is drawn in ink on the page, with the tones as accents.
 */
import type { ReactElement } from 'react';
import type { ArtEl, BarsEl, Card, CardsEl, HeadlineEl, StepEl, Tone } from '../script.ts';
import { ownPart, partShown, type ElState } from '../timeline.ts';
import { P, TONES } from './tex.ts';

const SERIF = "'Fraunces Variable', Georgia, serif";
const SANS = "'Inter Variable', system-ui, sans-serif";
const CARD = '#FFFDF8';
const SHADOW = '0 6px 0 rgb(28 26 36 / 0.12), 0 14px 28px rgb(28 26 36 / 0.08)';

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
/** The timeline eases a reveal with a cubic ease-out; this gives back the share of the reveal time gone. */
const linear = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - Math.cbrt(1 - k));
/** Overshoots a little and settles, so a card lands with a small bounce. */
const backOut = (x: number) => {
  const v = clamp01(x);
  const c1 = 1.70158;
  return 1 + (c1 + 1) * (v - 1) ** 3 + c1 * (v - 1) ** 2;
};
/** How far along item i is, when items start `stagger` seconds apart and each takes `dur` seconds. */
const staggered = (k: number, reveal: number, i: number, stagger: number, dur: number) => clamp01((linear(k) * reveal - i * stagger) / dur);

export function HeadlineView({ el, st }: { el: HeadlineEl; st?: ElState }) {
  const p = st?.p ?? 0;
  const whole = st?.whole ? p : partShown(st, 'text');
  const typed = Math.round(clamp01(linear(whole) / 0.85) * el.md.length);
  const q = ownPart(st, 'question');
  const left = (el.align ?? 'left') === 'left';
  return (
    <div style={{ width: 1040, textAlign: left ? 'left' : 'center', alignSelf: left ? 'flex-start' : 'center', marginLeft: left ? 24 : 0 }}>
      {el.kicker && (
        <div style={{ font: `700 18px ${SANS}`, letterSpacing: '0.16em', textTransform: 'uppercase', color: P.ink3, marginBottom: 22, opacity: clamp01(whole * 3) }}>{el.kicker}</div>
      )}
      <div style={{ font: `600 78px/1.04 ${SERIF}`, color: P.ink, letterSpacing: '-0.01em' }}>
        <span>{el.md.slice(0, typed)}</span>
        <span style={{ opacity: 0 }}>{el.md.slice(typed)}</span>
      </div>
      {el.question && (
        <div style={{ font: `italic 400 48px/1.2 ${SERIF}`, color: TONES.brand, marginTop: 30, opacity: q, transform: `translateY(${(1 - q) * 14}px)` }}>{el.question}</div>
      )}
    </div>
  );
}

const OPERATORS = new Set(['×', '=', '+', '−', '÷', '→', '≠', '>', '<']);

function CardBox({ card, k, big }: { card: Card; k: number; big: boolean }) {
  const c = typeof card === 'string' ? { text: card } : card;
  const size = big ? 46 : 36;
  const scale = 0.55 + 0.45 * backOut(k);
  const style = { opacity: clamp01(k * 2.5), transform: `translateY(${(1 - clamp01(k)) * 16}px) scale(${scale})` };
  if (OPERATORS.has(c.text)) {
    return <span style={{ ...style, font: `300 ${size * 1.25}px ${SERIF}`, color: P.ink3, padding: '0 4px' }}>{c.text}</span>;
  }
  const tone = c.tone ? TONES[c.tone] : TONES.brand;
  const on = 'on' in c && c.on;
  return (
    <span
      style={{
        ...style,
        display: 'inline-flex',
        alignItems: 'center',
        border: `3px solid ${P.ink}`,
        borderRadius: 14,
        padding: big ? '6px 20px 8px' : '4px 16px 6px',
        background: on ? tone : CARD,
        color: on ? '#fff' : c.tone ? tone : P.ink,
        font: `500 ${size}px ${SERIF}`,
        boxShadow: SHADOW,
        whiteSpace: 'nowrap',
      }}
    >
      {c.text}
    </span>
  );
}

export function CardsView({ el, st }: { el: CardsEl; st?: ElState }) {
  const big = (el.size ?? 'lg') === 'lg';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: big ? 34 : 24, alignItems: 'center' }}>
      {el.rows.map((row, r) => {
        const k = partShown(st, String(r));
        return (
          <div key={r} style={{ display: 'flex', gap: big ? 22 : 16, alignItems: 'center', justifyContent: 'center', minHeight: big ? 72 : 58 }}>
            {row.map((card, i) => (
              // The stagger shrinks for a long row, so every card has landed by the end of the reveal.
              <CardBox key={i} card={card} big={big} k={k >= 1 ? 1 : staggered(k, 1.6, i, Math.min(0.17, 1.1 / Math.max(1, row.length - 1)), 0.5)} />
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function BarsView({ el, st }: { el: BarsEl; st?: ElState }) {
  // All zeros (or no items) would divide by zero; a bar of nothing still draws as a sliver.
  const max = el.max || Math.max(0, ...el.items.map((b) => Math.abs(b.value))) || 1;
  const FULL = 960;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26, width: FULL + 120 }}>
      {el.items.map((b, i) => {
        const k = partShown(st, String(i));
        const grow = clamp01(linear(k) / 0.85);
        const ease = 1 - (1 - grow) ** 3;
        const w = Math.max(6, (Math.abs(b.value) / max) * FULL * ease);
        const tone = TONES[b.tone ?? (i === 0 ? 'brand' : 'adj')];
        return (
          <div key={i} style={{ opacity: clamp01(k * 3) }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, font: `500 28px ${SERIF}`, color: P.ink, marginBottom: 8 }}>
              <span>{b.label}</span>
              {b.note && <span style={{ font: `italic 400 24px ${SERIF}`, color: P.ink3, opacity: clamp01((grow - 0.7) / 0.3) }}>{b.note}</span>}
            </div>
            <div style={{ height: 44, width: w, background: tone, border: `3px solid ${P.ink}`, borderRadius: 10, boxShadow: SHADOW }} />
          </div>
        );
      })}
    </div>
  );
}

export function StepView({ el, st }: { el: StepEl; st?: ElState }) {
  const k = st?.p ?? 0;
  const t = linear(k);
  const badge = backOut(clamp01(t / 0.6));
  const label = clamp01((t - 0.25) / 0.6);
  return (
    <div style={{ position: 'absolute', top: -64, left: -34, display: 'flex', alignItems: 'center', gap: 20 }}>
      <div
        style={{
          width: 62,
          height: 62,
          borderRadius: '50%',
          background: TONES.brand,
          border: `3px solid ${P.ink}`,
          color: '#fff',
          font: `600 34px ${SERIF}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${badge})`,
          opacity: clamp01(t * 4),
        }}
      >
        {el.n}
      </div>
      <div style={{ font: `italic 400 50px ${SERIF}`, color: TONES.brand, opacity: label, transform: `translateX(${(1 - label) * -18}px)`, whiteSpace: 'nowrap' }}>{el.label}</div>
    </div>
  );
}

type Draw = ArtEl['items'][number]['draw'];

/** A drawing in a 220 × 160 box, standing on its bottom edge. */
function drawing(draw: Draw, tone: string): ReactElement {
  const ink = { stroke: P.ink, strokeWidth: 4, strokeLinejoin: 'round' as const };
  switch (draw) {
    case 'truck':
      return (
        <g>
          <rect x={6} y={30} width={128} height={92} rx={10} fill={CARD} {...ink} />
          <path d="M134 58 h40 l30 34 v30 h-70z" fill={CARD} {...ink} />
          <path d="M144 66 h26 l20 24 h-46z" fill={`${tone}33`} {...ink} strokeWidth={3} />
          {[44, 168].map((x) => (
            <g key={x}>
              <circle cx={x} cy={130} r={22} fill={CARD} {...ink} />
              <circle cx={x} cy={130} r={7} fill={P.ink} />
            </g>
          ))}
        </g>
      );
    case 'ball':
      return (
        <g>
          <circle cx={110} cy={124} r={32} fill="#D8F06A" {...ink} />
          <path d="M84 106 q26 18 52 0 M84 142 q26 -18 52 0" fill="none" stroke={P.ink} strokeWidth={3} />
        </g>
      );
    case 'cart':
      return (
        <g>
          <rect x={40} y={78} width={140} height={54} rx={10} fill={CARD} {...ink} />
          <rect x={50} y={86} width={120} height={10} rx={5} fill={tone} opacity={0.85} />
          {[72, 148].map((x) => (
            <g key={x}>
              <circle cx={x} cy={138} r={15} fill={CARD} {...ink} />
              <circle cx={x} cy={138} r={4} fill={P.ink} />
            </g>
          ))}
        </g>
      );
    case 'clay':
      return <path d="M70 152 q-10 -40 20 -50 q22 -22 44 -2 q32 4 22 34 q4 18 -10 18z" fill={tone} {...ink} />;
    case 'wall':
      return (
        <g>
          <rect x={86} y={10} width={48} height={146} rx={4} fill={CARD} {...ink} />
          {[30, 60, 90, 120].map((y) => (
            <line key={y} x1={86} y1={y} x2={134} y2={y} stroke={P.ink} strokeWidth={2.5} />
          ))}
        </g>
      );
    case 'apple':
      return (
        <g>
          <path d="M110 92 q-40 -14 -40 26 q0 40 40 36 q40 4 40 -36 q0 -40 -40 -26z" fill="#E0533D" {...ink} />
          <path d="M110 92 q2 -18 12 -24" fill="none" stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
          <path d="M118 74 q18 -10 24 4 q-14 8 -24 -4z" fill="#5BAE5B" {...ink} strokeWidth={3} />
        </g>
      );
  }
}

export function ArtView({ el, st }: { el: ArtEl; st?: ElState }) {
  const h = el.height ?? 260;
  return (
    <div style={{ display: 'flex', gap: 56, alignItems: 'flex-end', justifyContent: 'center', height: h }}>
      {el.items.map((it, i) => {
        const k = partShown(st, String(i));
        const t = linear(k);
        const slide = backOut(t);
        const size = it.size ?? 1;
        const tone = TONES[(it.tone ?? 'brand') as Tone];
        return (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: clamp01(t * 3), transform: `translateX(${(1 - slide) * -80}px)` }}>
            <svg width={220 * size} height={160 * size} viewBox="0 0 220 160" overflow="visible">
              {drawing(it.draw, tone)}
            </svg>
            {it.label && <div style={{ font: `500 28px ${SERIF}`, color: P.ink, marginTop: 10, whiteSpace: 'nowrap' }}>{it.label}</div>}
          </div>
        );
      })}
    </div>
  );
}
