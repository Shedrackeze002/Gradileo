import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { bufferPair } from './lib/c30-4b-figures.ts';
import { bufferUsedUp, bufferVsWater } from './lib/c30-particles.ts';

// An acetic acid–acetate buffer: added hydronium ions are taken up by the acetate ions, which
// become acetic acid; added hydroxide ions are taken up by the acetic acid, which becomes acetate.
const pair = figure('bp', [bufferPair({ acid: '\\ce{CH3COOH}', base: '\\ce{CH3COO-}' })], 390);

const video: Explainer = {
  id: 'c30-4-8',
  lessonId: 'c30-4-8',
  title: 'Buffers and Titration Curves, Part 1: How a Buffer Works',
  style: 'paper',
  thumbnailTitle: 'How a Buffer Works',
  thumbnail: 'bp',
  summary:
    'A buffer keeps its pH nearly constant when a small amount of strong acid or base is added, because it holds a weak acid and its conjugate base in similar amounts: the base uses up added hydronium ions and the acid uses up added hydroxide ions, so only the ratio of the two changes, and only a little. A strong acid with its own salt is not a buffer, and a buffer has a limited capacity.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Buffers', md: 'Your blood during exercise.', question: 'Why does its pH hardly move?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['blood', '→', 'pH 7.35–7.45']] },
      ],
      lines: [
        { say: 'Your blood stays between a p H of about seven point three five and seven point four five.', show: 'hook' },
        { say: 'Your muscles pour acids into it whenever you exercise.', show: 'x' },
        { say: 'Why does its p H hardly move?', show: 'hook.question' },
        { say: 'By the end of this part, you will see what a buffer is and how it works.' },
      ],
    },
    {
      chapter: 'What a buffer is',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'what a buffer is' },
        {
          kind: 'callout',
          id: 'def',
          tone: 'definition',
          title: 'Buffer',
          md: 'A solution that keeps its pH nearly constant when a small amount of a strong acid or a strong base is added. It contains a **weak acid and its conjugate base**, in similar amounts.',
        },
        {
          kind: 'table',
          id: 't',
          head: ['Weak acid', 'Conjugate base', 'Made from'],
          rows: [
            ['$\\ce{CH3COOH}$', '$\\ce{CH3COO-}$', 'acetic acid and sodium acetate'],
            ['$\\ce{NH4+}$', '$\\ce{NH3}$', 'ammonium chloride and ammonia'],
            ['$\\ce{H2PO4-}$', '$\\ce{HPO4^2-}$', '$\\ce{NaH2PO4}$ and $\\ce{Na2HPO4}$'],
            ['$\\ce{H2CO3}$', '$\\ce{HCO3-}$', 'carbonic acid and $\\ce{NaHCO3}$ (in blood)'],
          ],
        },
      ],
      lines: [
        { say: 'A buffer is a solution that keeps its p H nearly constant when a small amount of a strong acid or a strong base is added.', caption: 'A buffer is a solution that keeps its pH nearly constant when a small amount of a strong acid or a strong base is added.', show: ['step', 'def'] },
        { say: 'Every buffer contains a weak acid and its conjugate base, in similar amounts: acetic acid with acetate ions, for example, or ammonium ions with ammonia.', show: 't' },
      ],
    },
    {
      chapter: 'Spotting a buffer',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'spotting a buffer' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Which of these, each with equal amounts of the two substances, is a buffer?' },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            'Nitric acid and potassium nitrate: $\\ce{HNO3}$ is strong, and $\\ce{NO3-}$ is far too weak a base. **Not a buffer.**',
            'Hydrofluoric acid and sodium fluoride: a weak acid and its conjugate base, $\\ce{F-}$. **A buffer.**',
            'Sodium hydroxide and sodium chloride: no weak acid at all. **Not a buffer.**',
          ],
        },
      ],
      lines: [
        { say: 'Which of these is a buffer? Nitric acid and potassium nitrate is not: nitric acid is strong, and the nitrate ion is far too weak a base to take a proton from added acid.', show: ['step', 'q', 'b.0'] },
        { say: 'Hydrofluoric acid and sodium fluoride is: a weak acid and its conjugate base, the fluoride ion.', show: 'b.1', focus: 'b.1' },
        { say: 'Sodium hydroxide and sodium chloride is not: there is no weak acid at all. And two weak acids together are not a buffer either, with no base to react with added acid.', show: 'b.2' },
      ],
    },
    {
      chapter: 'How it works',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'how it works' }, pair, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CH3COO-(aq) + H3O+(aq) -> CH3COOH(aq) + H2O(l)}', '\\ce{CH3COOH(aq) + OH-(aq) -> CH3COO-(aq) + H2O(l)}'] }],
      lines: [
        { say: 'Here is an acetic acid and acetate buffer. Each part of it deals with one kind of addition.', show: ['step', 'bp.pair'] },
        { say: 'Added acid, as hydronium ions, is used up by the base of the buffer: acetate ions take its protons and become acetic acid.', show: ['bp.add-acid', 'm.0'], focus: ['bp.add-acid', 'm.0'] },
        { say: 'Added base, as hydroxide ions, is used up by the acid of the buffer: acetic acid gives them protons and becomes acetate ions.', show: ['bp.add-base', 'm.1'], focus: ['bp.add-base', 'm.1'] },
        { say: 'Both reactions go almost to completion, so the added ion disappears. All that changes is the ratio of acid to conjugate base, and only a little, so the p H hardly changes.', caption: 'Both reactions go almost to completion, so the added ion disappears. All that changes is the ratio of acid to conjugate base, and only a little, so the pH hardly changes.', focus: 'bp.pair' },
      ],
    },
    {
      chapter: 'Base into a buffer, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'base into a buffer, up close' }, bufferVsWater('bw', { seed: 2 })],
      lines: [
        { say: 'Here is the same addition up close. Sodium hydroxide drips into pure water on the left, and into an acetic acid and acetate buffer on the right, the same drops into each. Each drop brings a sodium ion and a hydroxide ion. Watch the count of hydroxide ions in each box as the drops fall. In the water, nothing reacts with them, so every hydroxide ion that lands simply stays. In the buffer, each one wanders until it meets an acetic acid molecule.', show: ['step', 'bw', 'bw.labels', 'bw.key', 'bw.tally'], play: 'bw.drip' },
        { say: 'So in the water the count climbs and the p H shoots up. In the buffer, each hydroxide ion soon takes the hydrogen from an acetic acid molecule, making water and one more acetate ion, so hydroxide ions never build up.', caption: 'So in the water the count climbs and the pH shoots up. In the buffer, each hydroxide ion soon takes the hydrogen from an acetic acid molecule, making water and one more acetate ion, so hydroxide ions never build up.', focus: 'bw.tally' },
      ],
    },
    {
      chapter: 'Not a wall',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'not a wall' },
        {
          kind: 'callout',
          id: 'oops',
          tone: 'mistake',
          title: 'A buffer is not a wall',
          md: 'A buffer reduces a change in pH; it does not prevent it, and it can be used up. The amount of acid or base it can absorb is its **capacity**: more concentrated buffers have a larger capacity.',
        },
      ],
      lines: [
        { say: 'A buffer reduces a change in p H; it does not prevent it. And it can be used up: once nearly all its base has reacted with added acid, the next addition changes the p H sharply.', caption: 'A buffer reduces a change in pH; it does not prevent it. And it can be used up: once nearly all its base has reacted with added acid, the next addition changes the pH sharply.', show: ['step', 'oops'] },
        { say: 'The amount of acid or base a buffer can absorb is its capacity. More concentrated buffers have a larger capacity.' },
      ],
    },
    {
      chapter: 'Using up a buffer',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'using up a buffer' }, bufferUsedUp('bu', { seed: 3 })],
      lines: [
        { say: 'Now a small buffer with only six acetic acid molecules, and nine drops of sodium hydroxide, so there are more drops than acid molecules. For the first drops, each hydroxide ion soon finds an acid molecule and is used up, so the count stays low. Keep watching the count as the acid molecules run out.', show: ['step', 'bu', 'bu.labels', 'bu.key', 'bu.tally'], play: 'bu.drip' },
        { say: 'Once the six acid molecules have reacted, there is nothing left to take the next hydroxide ions, so they build up. The buffer has reached its capacity, and from here the p H rises sharply.', caption: 'Once the six acid molecules have reacted, there is nothing left to take the next hydroxide ions, so they build up. The buffer has reached its capacity, and from here the pH rises sharply.', focus: 'bu.tally' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Each solution contains equal amounts of the two substances. Which solution is a buffer?',
          choices: ['Hydrochloric acid and sodium chloride', 'Nitrous acid, $\\ce{HNO2}$, and sodium nitrite, $\\ce{NaNO2}$', 'Acetic acid and hydrofluoric acid', 'Sodium hydroxide and ammonia'],
          answer: 1,
          working: '$\\ce{HNO2}$ is a weak acid, and $\\ce{NO2-}$ is its conjugate base. The other mixtures lack a weak acid with its conjugate base.',
        },
      ],
      lines: [
        { say: 'Your turn. Each solution has equal amounts of two substances. Which one is a buffer? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Nitrous acid is a weak acid, and the nitrite ion is its conjugate base. Choice C has two weak acids, but no base to react with added acid.', show: 'q.answer' },
      ],
    },
    {
      chapter: 'Recap',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: '✓', label: 'recap' },
        {
          kind: 'cards',
          id: 'recap',
          size: 'md',
          rows: [
            ['buffer', '=', 'weak acid', '+', 'conjugate base'],
            ['base', '→', 'uses H₃O⁺', '·', 'acid', '→', 'uses OH⁻'],
            ['small change', '→', { text: 'until capacity', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A buffer is a weak acid and its conjugate base, in similar amounts.', show: ['step', 'recap.0'] },
        { say: 'Its base uses up added hydronium ions, and its acid uses up added hydroxide ions.', show: 'recap.1' },
        { say: 'So the p H changes only a little, until the buffer’s capacity is used up.', caption: 'So the pH changes only a little, until the buffer’s capacity is used up.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to your blood',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to your blood', md: 'A buffer soaks it up.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['H₂CO₃', '+', 'HCO₃⁻', '→', { text: 'steady pH', on: true }]] },
      ],
      lines: [
        { say: 'Now back to your blood. Hydrogen carbonate ions use up the acid from your muscles, and carbonic acid uses up any added base.', show: ['end', 'ans.0'] },
        { say: 'So the p H stays inside its narrow range while you run. In part two, you will calculate the p H of a buffer. See you there!' },
      ],
    },
  ],
};

export default video;
