import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { acidBox, frame, legend } from './lib/c20-3b-figures.ts';
import { strongAndWeak } from './lib/c20-particles.ts';

// A strong acid fully ionised (hydronium ions and anions only) beside a weak acid that is mostly whole molecules.
const boxes = figure(
  'f',
  [
    acidBox({ name: 's', at: [0, 0], size: 5.4, ions: 6, molecules: 0, seed: 5, label: '\\ce{HCl(aq)}' }),
    acidBox({ name: 'w', at: [6.2, 0], size: 5.4, ions: 1, molecules: 8, seed: 8, label: '\\ce{CH3COOH(aq)}' }),
    legend({
      name: 'key',
      at: [12.3, 4.0],
      gap: 1.2,
      entries: [
        { id: 'h3o', tones: ['bad'], tex: '\\ce{H3O+}' },
        { id: 'anion', tones: ['good'], tex: '\\text{anion}' },
        { id: 'acid', tones: ['muted', 'good'], tex: '\\text{whole molecule}' },
      ],
    }),
    frame('room', [-0.2, -1.2], [16.6, 5.6]),
  ],
  440,
);

const video: Explainer = {
  id: 'c20-3-8',
  lessonId: 'c20-3-8',
  title: 'Strong and Weak Acids and Bases, Part 1: Strong and Weak Acids',
  style: 'paper',
  thumbnailTitle: 'Strong and Weak Acids',
  thumbnail: 'sw',
  summary:
    'A strong acid ionises completely in water, so no acid molecules are left; a weak acid ionises only partly, and most of its molecules stay whole. The six common strong acids are HCl, HBr, HI, HNO₃, H₂SO₄ and HClO₄; most other acids, including HF, HNO₂ and CH₃COOH, are weak.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Strong and weak acids', md: 'Magnesium in 0.10 mol/L HCl fizzes hard. In acetic acid, it barely bubbles.', question: 'Why, at the same concentration?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['HCl', '→', 'fizzes', '·', 'CH₃COOH', '→', 'a few bubbles']] },
      ],
      lines: [
        { say: 'Drop magnesium ribbon into nought point one nought moles per litre hydrochloric acid, and it fizzes hard.', show: 'hook' },
        { say: 'In acetic acid of the same concentration, only a few bubbles rise.', show: 'x' },
        { say: 'Both are acids, at the same concentration. So why such a difference?', show: 'hook.question' },
        { say: 'By the end of this part, you will see why some acids are strong and others weak, and know the six strong acids.' },
      ],
    },
    {
      chapter: 'How far an acid ionises',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'how far an acid ionises' },
        { kind: 'callout', id: 'strong', tone: 'definition', title: 'Strong acid', md: 'An acid that **ionises completely** in water: every molecule gives its hydrogen ion to water, so no acid molecules are left.' },
        { kind: 'callout', id: 'weak', tone: 'definition', title: 'Weak acid', md: 'An acid that **ionises only partly**: only a small fraction of its molecules ionise, and most stay whole.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{HCl(aq) + H2O(l) -> H3O+(aq) + Cl-(aq)}', '\\ce{CH3COOH(aq) + H2O(l) <=> H3O+(aq) + CH3COO-(aq)}'] },
      ],
      lines: [
        { show: 'step', say: 'In lesson three point six, an acid gave a hydrogen ion to water, forming the hydronium ion. This reaction is ionisation: molecules of the acid become ions. Acids differ in how far it goes.', caption: 'In lesson 3.6, an acid gave a hydrogen ion to water, forming the hydronium ion. This reaction is ionisation: molecules of the acid become ions. Acids differ in how far it goes.' },
        { say: 'A strong acid ionises completely. Every molecule gives its hydrogen ion to water, so no acid molecules are left. Hydrochloric acid is strong.', show: ['strong', 'm.0'], focus: 'm.0' },
        { say: 'A weak acid ionises only partly: only a small fraction of its molecules ionise, and most stay whole. Acetic acid is weak. The double arrow shows that its reaction goes both ways.', show: ['weak', 'm.1'], focus: 'm.1' },
      ],
    },
    {
      chapter: 'Watching them ionise',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'watching them ionise' }, strongAndWeak('sw')],
      lines: [
        { say: 'Here are seven molecules of hydrochloric acid in water on the left, and seven of acetic acid on the right.', show: ['step', 'sw', 'sw.labels', 'sw.key'] },
        { say: 'Watch what happens when an acid molecule meets a water molecule. Every hydrogen chloride molecule hands over its hydrogen, so all seven become hydronium ions and chloride ions.', play: 'sw.go', focus: 'sw.s', show: 'sw.tally' },
        { say: 'Acetic acid holds on to its hydrogen much more tightly. Only now and then does a molecule ionise, and when a hydronium ion meets an acetate ion, the hydrogen goes back. So at any moment, only about one of its molecules is ionised.', focus: 'sw.w' },
      ],
    },
    {
      chapter: 'Inside the two solutions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'inside the two solutions' }, boxes],
      lines: [
        { say: 'Picture one hundred molecules of each acid, dropped into water at zero point one zero moles per litre.', caption: 'Picture 100 molecules of each acid, dropped into water at 0.10 mol/L.', show: ['step', 'f.s-box', 'f.s-label', 'f.w-box', 'f.w-label'] },
        { say: 'The hydrochloric acid ionises completely. Every molecule becomes a hydronium ion, in red, and a chloride ion, in green. No whole molecules are left.', show: ['f.s-h3o', 'f.s-anion', 'f.key-h3o', 'f.key-anion'], focus: ['f.s-h3o', 'f.s-anion'] },
        { say: 'Only about one molecule in one hundred of acetic acid ionises. So nearly all the particles are whole molecules, and there are very few ions.', show: ['f.w-acid', 'f.w-h3o', 'f.w-anion', 'f.key-acid'], focus: 'f.w-acid' },
      ],
    },
    {
      chapter: 'Counting the particles',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'counting the particles' },
        {
          kind: 'table',
          id: 't',
          head: ['From 100 molecules', 'Hydrochloric acid, $\\ce{HCl}$', 'Acetic acid, $\\ce{CH3COOH}$'],
          rows: [
            ['acid molecules still whole', '0', 'about 99'],
            ['hydronium ions, $\\ce{H3O+}$', '100', 'about 1'],
            ['anions', '100 $\\ce{Cl-}$', 'about 1 $\\ce{CH3COO-}$'],
          ],
        },
      ],
      lines: [
        { say: 'Count the particles from one hundred molecules. Hydrochloric acid leaves no whole molecules, but one hundred hydronium ions and one hundred chloride ions.', show: ['step', 't'], focus: 't' },
        { say: 'Acetic acid leaves about ninety-nine whole molecules, with only about one hydronium ion and one acetate ion.' },
      ],
    },
    {
      chapter: 'The six strong acids',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'the six strong acids' },
        {
          kind: 'table',
          id: 't',
          head: ['Strong acid', 'Formula', 'Weak acid', 'Formula'],
          rows: [
            ['hydrochloric acid', '$\\ce{HCl}$', 'hydrofluoric acid', '$\\ce{HF}$'],
            ['hydrobromic acid', '$\\ce{HBr}$', 'nitrous acid', '$\\ce{HNO2}$'],
            ['hydroiodic acid', '$\\ce{HI}$', 'sulfurous acid', '$\\ce{H2SO3}$'],
            ['nitric acid', '$\\ce{HNO3}$', 'phosphoric acid', '$\\ce{H3PO4}$'],
            ['sulfuric acid', '$\\ce{H2SO4}$', 'carbonic acid', '$\\ce{H2CO3}$'],
            ['perchloric acid', '$\\ce{HClO4}$', 'acetic acid', '$\\ce{CH3COOH}$'],
          ],
        },
      ],
      lines: [
        { say: 'Only a handful of common acids are strong, so it pays to learn them: hydrochloric, hydrobromic, hydroiodic, nitric, sulfuric and perchloric acid.', show: ['step', 't'] },
        { say: 'Most other acids are weak, including hydrofluoric, nitrous, sulfurous, phosphoric, carbonic and acetic acid.' },
        { say: 'Watch the look-alikes. Hydrofluoric acid looks like hydrochloric, hydrobromic and hydroiodic acid, but it is weak.', focus: ['t.0', 't.1', 't.2'] },
        { say: 'And nitrous and sulfurous acid are weak, even though nitric and sulfuric acid are strong. Check the list, rather than the look of the formula.', focus: ['t.1', 't.2', 't.3', 't.4'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which of these is a strong acid?',
          choices: ['hydrobromic acid, $\\ce{HBr(aq)}$', 'hydrofluoric acid, $\\ce{HF(aq)}$', 'nitrous acid, $\\ce{HNO2(aq)}$', 'acetic acid, $\\ce{CH3COOH(aq)}$'],
          answer: 0,
          working: 'Hydrobromic acid is one of the six common strong acids: it ionises completely in water. The other three are weak.',
        },
      ],
      lines: [
        { say: 'Your turn. Which of these is a strong acid? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, hydrobromic acid, one of the six strong acids. Choice B, hydrofluoric acid, looks like it, but it is weak. Nitrous and acetic acid are weak too.', show: 'q.answer' },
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
            ['strong', '→', 'ionises completely', '·', 'weak', '→', 'partly'],
            ['HCl', '·', 'HBr', '·', 'HI', '·', 'HNO₃', '·', 'H₂SO₄', '·', 'HClO₄'],
            ['HF', '·', 'HNO₂', '·', 'acetic', '→', { text: 'weak', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A strong acid ionises completely in water. A weak acid ionises only partly, and most of its molecules stay whole.', show: ['step', 'recap.0'] },
        { say: 'The six common strong acids are hydrochloric, hydrobromic, hydroiodic, nitric, sulfuric and perchloric acid.', show: 'recap.1' },
        { say: 'Most other acids, including hydrofluoric, nitrous and acetic acid, are weak.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the magnesium',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the magnesium', md: 'Far fewer hydronium ions in acetic acid.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['HCl', '→', 'all ionised', '·', 'acetic', '→', { text: 'about 1% ionised', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the magnesium. Hydrochloric acid is strong, so every molecule ionises, and the solution is full of hydronium ions.', show: ['end', 'ans.0'] },
        { say: 'Acetic acid is weak. At this concentration only about one molecule in a hundred ionises, so there are far fewer hydronium ions to react with the magnesium. In part two, you will see why strong is not the same as concentrated. See you there!' },
      ],
    },
  ],
};

export default video;
