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

const OPERATORS = new Set(['×', '=', '+', '−', '÷', '→', '≠', '>', '<', '·', '←', '≈', '↑', '↓']);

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
function drawing(draw: Draw, tone: string, text?: string): ReactElement {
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
    case 'car':
      return (
        <g>
          <path d="M14 120 v-26 q0 -10 10 -12 l34 -6 l26 -30 q6 -6 16 -6 h56 q10 0 16 8 l22 28 l18 4 q10 2 10 12 v28z" fill={tone} {...ink} />
          <path d="M92 52 h24 v28 h-46z M128 52 h22 l20 28 h-42z" fill={CARD} {...ink} strokeWidth={3} />
          {[58, 166].map((x) => (
            <g key={x}>
              <circle cx={x} cy={130} r={20} fill={CARD} {...ink} />
              <circle cx={x} cy={130} r={6} fill={P.ink} />
            </g>
          ))}
        </g>
      );
    case 'stopwatch':
      return (
        <g>
          <rect x={98} y={4} width={24} height={14} rx={3} fill={CARD} {...ink} />
          <line x1={150} y1={30} x2={162} y2={20} stroke={P.ink} strokeWidth={5} strokeLinecap="round" />
          <circle cx={110} cy={92} r={66} fill={CARD} {...ink} />
          <circle cx={110} cy={92} r={56} fill="none" stroke={tone} strokeWidth={4} opacity={0.5} />
          {text ? (
            <text x={110} y={104} textAnchor="middle" fill={P.ink} style={{ font: `600 34px ${SERIF}` }}>
              {text}
            </text>
          ) : (
            <line x1={110} y1={92} x2={110} y2={46} stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
          )}
        </g>
      );
    case 'sign':
      return (
        <g>
          <line x1={110} y1={96} x2={110} y2={158} stroke={P.ink} strokeWidth={8} />
          <rect x={22} y={10} width={176} height={92} rx={12} fill={tone} {...ink} />
          <rect x={32} y={20} width={156} height={72} rx={8} fill="none" stroke={CARD} strokeWidth={3} />
          <text x={110} y={72} textAnchor="middle" fill={CARD} style={{ font: `700 44px ${SANS}` }}>
            {text ?? ''}
          </text>
        </g>
      );
    case 'track':
      return (
        <g>
          <rect x={6} y={30} width={208} height={124} rx={62} fill={tone} opacity={0.9} {...ink} />
          <rect x={36} y={58} width={148} height={68} rx={34} fill="#5BAE5B" {...ink} strokeWidth={3} />
          <rect x={21} y={44} width={178} height={96} rx={48} fill="none" stroke={CARD} strokeWidth={2} strokeDasharray="8 7" />
          <line x1={110} y1={126} x2={110} y2={154} stroke={CARD} strokeWidth={5} />
        </g>
      );
    case 'graph':
      return (
        <g>
          <rect x={16} y={4} width={196} height={152} rx={10} fill={CARD} {...ink} strokeWidth={3} />
          <path d="M40 136 h156 M40 136 v-112" fill="none" stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
          <path d="M40 136 L92 100 L130 100 L182 34" fill="none" stroke={tone} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case 'rope':
      return (
        <g>
          <path d="M4 112 q53 -10 106 0 t106 0" fill="none" stroke="#B98A4E" strokeWidth={9} strokeLinecap="round" />
          <path d="M4 112 q53 -10 106 0 t106 0" fill="none" stroke={P.ink} strokeWidth={2} strokeDasharray="6 8" opacity={0.5} />
          <path d="M110 112 v-46 l34 14 l-34 14" fill={tone} {...ink} strokeWidth={3} />
          <line x1={110} y1={60} x2={110} y2={124} stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'book':
      return (
        <g>
          <path d="M30 154 l18 -40 h150 l-18 40z" fill={CARD} {...ink} />
          <path d="M30 154 v-14 l18 -40 v14" fill={tone} {...ink} strokeWidth={3} />
          <path d="M48 100 h150 v14 h-150z" fill={tone} {...ink} strokeWidth={3} />
          <path d="M62 134 h96 M70 122 h96" stroke={P.ink3} strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    case 'moon':
      return (
        <g>
          <circle cx={110} cy={90} r={66} fill="#D9D4C7" {...ink} />
          <circle cx={84} cy={70} r={14} fill="#C2BCAD" stroke={P.ink} strokeWidth={2.5} />
          <circle cx={134} cy={108} r={18} fill="#C2BCAD" stroke={P.ink} strokeWidth={2.5} />
          <circle cx={96} cy={122} r={8} fill="#C2BCAD" stroke={P.ink} strokeWidth={2.5} />
          <circle cx={140} cy={60} r={7} fill="#C2BCAD" stroke={P.ink} strokeWidth={2.5} />
        </g>
      );
    case 'earth':
      return (
        <g>
          <circle cx={110} cy={90} r={66} fill="#5B8FE0" {...ink} />
          <path d="M66 52 q20 -8 30 6 q-4 18 14 22 q6 18 -12 26 q-20 -2 -26 -20 q-14 -8 -6 -34z" fill="#5BAE5B" stroke={P.ink} strokeWidth={2.5} />
          <path d="M128 40 q20 4 30 22 q-12 6 -22 0 q-12 -6 -8 -22z M132 104 q18 -8 30 4 q-2 22 -22 30 q-10 -14 -8 -34z" fill="#5BAE5B" stroke={P.ink} strokeWidth={2.5} />
        </g>
      );
    case 'parachute':
      return (
        <g>
          <path d="M30 60 q80 -90 160 0 q-20 -14 -40 0 q-20 -14 -40 0 q-20 -14 -40 0 q-20 -14 -40 0z" fill={tone} {...ink} />
          <path d="M30 60 L104 124 M70 60 L106 124 M110 60 L110 124 M150 60 L114 124 M190 60 L116 124" stroke={P.ink} strokeWidth={2} />
          <circle cx={110} cy={124} r={9} fill={CARD} {...ink} strokeWidth={3} />
          <path d="M110 133 v14 M110 140 l-12 8 M110 140 l12 8 M110 147 l-8 10 M110 147 l8 10" stroke={P.ink} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    case 'skateboard':
      return (
        <g>
          <path d="M20 126 q0 -10 12 -10 h156 q12 0 12 10" fill={tone} {...ink} />
          {[58, 162].map((x) => (
            <circle key={x} cx={x} cy={142} r={13} fill={CARD} {...ink} />
          ))}
        </g>
      );
    case 'rocket':
      return (
        <g>
          <path d="M110 4 q34 30 30 110 h-60 q-4 -80 30 -110z" fill={CARD} {...ink} />
          <circle cx={110} cy={58} r={13} fill={`${tone}55`} {...ink} strokeWidth={3} />
          <path d="M80 86 l-24 34 v12 l26 -18z M140 86 l24 34 v12 l-26 -18z" fill={tone} {...ink} strokeWidth={3} />
          <path d="M92 114 q18 54 36 0z" fill="#F2A33A" stroke={P.ink} strokeWidth={3} />
        </g>
      );
    case 'box':
      return (
        <g>
          <rect x={46} y={40} width={128} height={116} rx={6} fill="#D9A866" {...ink} />
          <path d="M46 70 h128 M46 126 h128 M76 40 v116 M144 40 v116" stroke={P.ink} strokeWidth={2.5} opacity={0.55} />
          <path d="M46 40 l128 116 M174 40 l-128 116" stroke={P.ink} strokeWidth={2.5} opacity={0.35} />
        </g>
      );
    case 'bucket':
      return (
        <g>
          <path d="M62 54 q48 -60 96 0" fill="none" stroke={P.ink} strokeWidth={4} />
          <path d="M56 58 h108 l-14 98 h-80z" fill={tone} {...ink} />
          <ellipse cx={110} cy={58} rx={54} ry={10} fill="#7FB2F0" {...ink} strokeWidth={3} />
        </g>
      );
    case 'bulb':
      return (
        <g>
          <path d="M110 10 a52 52 0 0 1 30 94 q-6 6 -6 18 h-48 q0 -12 -6 -18 a52 52 0 0 1 30 -94z" fill="#FFE58A" {...ink} />
          <path d="M96 106 l7 -40 l7 14 l7 -14 l7 40" fill="none" stroke={P.ink} strokeWidth={3} strokeLinejoin="round" />
          <rect x={86} y={122} width={48} height={30} rx={5} fill={CARD} {...ink} />
          <path d="M86 132 h48 M86 142 h48" stroke={P.ink} strokeWidth={2.5} />
        </g>
      );
    case 'battery':
      return (
        <g>
          <rect x={20} y={58} width={170} height={84} rx={12} fill={CARD} {...ink} />
          <rect x={190} y={84} width={14} height={32} rx={3} fill={P.ink} />
          <rect x={20} y={58} width={64} height={84} rx={12} fill={tone} {...ink} />
          <text x={150} y={112} textAnchor="middle" fill={P.ink} style={{ font: `700 30px ${SANS}` }}>
            {text ?? '+'}
          </text>
        </g>
      );
    case 'ripples':
      return (
        <g>
          {[18, 42, 68, 96].map((r, i) => (
            <ellipse key={r} cx={110} cy={110} rx={r} ry={r * 0.36} fill="none" stroke={tone} strokeWidth={5 - i} opacity={1 - i * 0.2} />
          ))}
          <circle cx={110} cy={110} r={6} fill={P.ink} />
        </g>
      );
    case 'glass':
      return (
        <g>
          <path d="M60 30 l12 126 h76 l12 -126z" fill={CARD} {...ink} />
          <path d="M66 74 l6 82 h76 l6 -82z" fill="#7FB2F0" opacity={0.7} stroke="none" />
          <line x1={64} y1={74} x2={156} y2={74} stroke={P.ink} strokeWidth={3} />
          <path d="M150 4 L110 74" stroke={tone} strokeWidth={10} strokeLinecap="round" />
          <path d="M118 74 L92 140" stroke={tone} strokeWidth={10} strokeLinecap="round" />
        </g>
      );
    case 'lights':
      return (
        <g>
          <path d="M4 40 q54 40 108 0 t104 0" fill="none" stroke={P.ink} strokeWidth={3} />
          {[[30, 56, '#FFE58A'], [70, 66, '#FFE58A'], [112, 42, '#C9C4B8'], [150, 62, '#FFE58A'], [190, 56, '#FFE58A']].map(([x, y, c]) => (
            <g key={x as number}>
              <rect x={(x as number) - 6} y={(y as number) - 4} width={12} height={10} fill={P.ink} />
              <path d={`M${x} ${(y as number) + 6} q-16 20 0 40 q16 -20 0 -40z`} fill={c as string} {...ink} strokeWidth={3} />
            </g>
          ))}
        </g>
      );
    case 'kettle':
      return (
        <g>
          <path d="M56 152 l10 -96 q44 -16 88 0 l10 96z" fill={tone} {...ink} />
          <path d="M164 70 q34 10 22 50 q-6 10 -18 14" fill="none" stroke={P.ink} strokeWidth={6} />
          <path d="M60 84 q-34 -6 -46 -40" fill="none" stroke={P.ink} strokeWidth={8} strokeLinecap="round" />
          <rect x={90} y={36} width={40} height={12} rx={6} fill={CARD} {...ink} strokeWidth={3} />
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
              {drawing(it.draw, tone, it.text)}
            </svg>
            {it.label && <div style={{ font: `500 28px ${SERIF}`, color: P.ink, marginTop: 10, whiteSpace: 'nowrap' }}>{it.label}</div>}
          </div>
        );
      })}
    </div>
  );
}
