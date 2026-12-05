import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { ionEq } from './lib/c20-4a-figures.ts';
import { precipitate } from './lib/c20-particles.ts';

// The total ionic equation for silver nitrate and potassium bromide, with strokes through the
// spectator ions (the group "x").
const total = figure(
  'te',
  [
    ionEq({
      rows: [
        [{ id: 'ag', tex: '\\ce{Ag+(aq)}' }, '+', { id: 'no3', tex: '\\ce{NO3-(aq)}', strike: 'x' }, '+', { id: 'k', tex: '\\ce{K+(aq)}', strike: 'x' }, '+', { id: 'br', tex: '\\ce{Br-(aq)}' }],
        ['->', { id: 'agbr', tex: '\\ce{AgBr(s)}' }, '+', { id: 'k2', tex: '\\ce{K+(aq)}', strike: 'x' }, '+', { id: 'no32', tex: '\\ce{NO3-(aq)}', strike: 'x' }],
      ],
    }),
  ],
  190,
);

const video: Explainer = {
  id: 'c20-4-2',
  lessonId: 'c20-4-2',
  title: 'Net Ionic Equations, Part 1: Total and Net Ionic Equations',
  style: 'paper',
  thumbnailTitle: 'Total and Net Ionic Equations',
  thumbnail: 'ab',
  summary:
    'A total ionic equation writes every dissolved ionic compound as its separate ions, while solids and water stay whole. Spectator ions appear unchanged on both sides; crossing them out leaves the net ionic equation, such as Ag⁺(aq) + Br⁻(aq) → AgBr(s) for silver nitrate and potassium bromide.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Total and net ionic equations', md: 'KCl, NaCl or CaCl₂ with silver nitrate.', question: 'Why is the precipitate always the same?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['AgNO₃', '+', 'any chloride', '→', 'AgCl(s)']] },
      ],
      lines: [
        { say: 'In lesson three point two, mixing silver nitrate and sodium chloride solutions made a white precipitate of silver chloride.', show: 'hook' },
        { say: 'Use potassium chloride or calcium chloride instead, and exactly the same white solid forms.', show: 'x' },
        { say: 'Why is the precipitate always the same, whatever the chloride?', show: 'hook.question' },
        { say: 'By the end of this part, you will write total ionic and net ionic equations, and spot spectator ions.' },
      ],
    },
    {
      chapter: 'Three ways to write a reaction',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'three ways to write a reaction' },
        {
          kind: 'table',
          id: 't',
          head: ['Equation', 'What it shows'],
          rows: [
            ['Formula equation', 'Every substance as a whole formula.'],
            ['Total ionic equation', 'Every dissolved ionic compound, (aq), split into its ions. Solids and water stay whole.'],
            ['Net ionic equation', 'Only the particles that react: the spectator ions are left out.'],
          ],
        },
        { kind: 'callout', id: 'sp', tone: 'definition', title: 'Spectator ion', md: 'An ion that is in the solution before and after the reaction, **unchanged**. It appears in exactly the same form on both sides of the total ionic equation.' },
      ],
      lines: [
        { say: 'An equation with whole formulas, like those in lesson four point one, is a formula equation. It is easy to balance, but it hides what the solutions really hold.', show: ['step', 't.0'] },
        { say: 'An ionic compound dissociates when it dissolves. A solution of potassium bromide holds separate potassium ions and bromide ions, not potassium bromide units.' },
        { say: 'So a total ionic equation writes every dissolved ionic compound as its separate ions. Solids, such as a precipitate, and molecular substances, such as water, stay whole.', show: 't.1', focus: 't.1' },
        { say: 'A spectator ion is in the solution before and after the reaction, unchanged. It appears in exactly the same form on both sides of the total ionic equation.', show: 'sp' },
        { say: 'Cross out the spectators, and what is left is the net ionic equation: only the particles that react, with the smallest whole-number coefficients.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'Silver nitrate and potassium bromide',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'silver nitrate and potassium bromide' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Solutions of silver nitrate and potassium bromide are mixed: $\\ce{AgNO3(aq) + KBr(aq) -> AgBr(s) + KNO3(aq)}$. Write the total ionic and the net ionic equations.' },
        total,
        { kind: 'math', id: 'n', size: 'md', lines: ['\\ce{Ag+(aq) + Br-(aq) -> AgBr(s)}', '\\text{Charge: } (1+) + (1-) = 0 \\quad \\text{and the solid has none}'] },
      ],
      lines: [
        { say: 'Solutions of silver nitrate and potassium bromide are mixed. Step one is the balanced formula equation, with state symbols.', show: ['step', 'q'] },
        { say: 'Step two: split each dissolved ionic compound into its ions. The solid, silver bromide, stays whole. This is the total ionic equation.', show: ['te.row-0', 'te.row-1'] },
        { say: 'Step three: the potassium ions and the nitrate ions appear unchanged on both sides. They are spectators, so cross them out.', show: 'te.x', focus: ['te.k', 'te.no3', 'te.k2', 'te.no32'] },
        { say: 'Step four: write what is left. The silver ion plus the bromide ion gives solid silver bromide. That is the net ionic equation.', caption: 'Step four: write what is left. Ag⁺(aq) + Br⁻(aq) → AgBr(s). That is the net ionic equation.', show: 'n.0', focus: 'n.0' },
        { say: 'Check it: one silver and one bromine atom on each side. Plus one and minus one make zero charge on the left, and the solid has no charge.', show: 'n.1', focus: 'n.1' },
        { say: 'So whenever silver ions meet bromide ions in water, silver bromide precipitates, whichever compounds they came from.' },
      ],
    },
    {
      chapter: 'Watching silver bromide form',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'watching silver bromide form' },
        precipitate(
          'ab',
          {
            cation: { name: 'silver ion', tone: 'theta' },
            anion: { name: 'bromide ion', tone: 'bad', size: 1.15 },
            withCation: { name: 'nitrate ion', tone: 'opp', size: 1.1 },
            withAnion: { name: 'potassium ion', tone: 'hyp' },
          },
          { label: 'silver nitrate + potassium bromide', solid: 'silver bromide', seed: 3 },
        ),
      ],
      lines: [
        { say: 'Here are the two solutions just mixed: silver, nitrate, potassium and bromide ions among water molecules. Watch them.', show: ['step', 'ab', 'ab.labels', 'ab.key'], play: 'ab.mix' },
        { say: 'Each silver ion that meets a bromide ion locks on to it, and they sink together as solid silver bromide.', focus: 'ab.p', show: 'ab.tally' },
        { say: 'The potassium ions and the nitrate ions keep moving just as before. They are the spectators, and the net ionic equation leaves them out.', focus: 'ab.p' },
      ],
    },
    {
      chapter: 'Keep the solid whole',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'keep the solid whole' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Keep the solid whole', md: 'A precipitate is a solid, not dissolved ions, so it is never split. Split only the ionic substances marked (aq).' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{-> AgBr(s)} \\quad \\good{\\checkmark}', '\\ce{-> Ag+(aq) + Br-(aq)} \\quad \\bad{\\times}'] },
      ],
      lines: [
        { say: 'One warning. The precipitate is a solid, not dissolved ions, so it is never split. On the product side, write solid silver bromide, never its two ions.', show: ['step', 'oops', 'm'] },
        { say: 'Split only the substances that are ionic and marked aqueous.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Solutions of silver nitrate and sodium iodide are mixed: $\\ce{AgNO3(aq) + NaI(aq) -> AgI(s) + NaNO3(aq)}$. Which is the net ionic equation?',
          choices: ['$\\ce{Na+(aq) + I-(aq) -> NaI(s)}$', '$\\ce{Ag+(aq) + I-(aq) -> AgI(aq)}$', '$\\ce{Ag+(aq) + I-(aq) -> AgI(s)}$', '$\\ce{AgI(s) -> Ag+(aq) + I-(aq)}$'],
          answer: 2,
          working: 'Total ionic equation: $\\ce{Ag+(aq) + NO3-(aq) + Na+(aq) + I-(aq) -> AgI(s) + Na+(aq) + NO3-(aq)}$. The spectators are $\\ce{Na+}$ and $\\ce{NO3-}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Solutions of silver nitrate and sodium iodide are mixed, and silver iodide precipitates. Which is the net ionic equation? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. Silver iodide is the solid, so the silver ions and iodide ions react to form it, and the sodium and nitrate ions are spectators. Choice B marks the product aqueous, but it is a precipitate, and choice D splits the solid.', show: 'q.answer' },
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
            ['total ionic', '→', 'dissolved compounds split', '·', 'solids whole'],
            ['spectators', '→', 'same on both sides'],
            ['net ionic', '→', { text: 'leaves them out', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A total ionic equation splits every dissolved ionic compound into its ions, and solids stay whole.', show: ['step', 'recap.0'] },
        { say: 'Spectator ions appear unchanged on both sides.', show: 'recap.1' },
        { say: 'And the net ionic equation leaves them out.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the chlorides',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the chlorides', md: 'Only silver and chloride react.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Ag⁺(aq) + Cl⁻(aq)', '→', { text: 'AgCl(s)', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the chlorides. In every case, the reaction that actually happens is silver ions meeting chloride ions.', show: ['end', 'ans.0'] },
        { say: 'Sodium, potassium, calcium and nitrate ions are spectators. Leave them out, and the net ionic equation is the same every time. In part two, you will spot spectators quickly, and count the ions a compound releases. See you there!' },
      ],
    },
  ],
};

export default video;
