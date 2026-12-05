import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { polarShare, twoShare } from '../../chem10/videos/lib/c10-atoms.ts';
import { model, tag } from './lib/c20-1b-figures.ts';

// Hydrogen chloride: chlorine pulls the shared pair towards itself (the arrow under the bond), so
// it is δ− and hydrogen δ+.
const hcl = figure(
  'm',
  [
    model({
      atoms: [
        { id: 'H', symbol: 'H', at: [-1, 0] },
        { id: 'Cl', symbol: 'Cl', at: [1, 0] },
      ],
      bonds: [{ from: 'H', to: 'Cl' }],
      charges: [
        { atom: 'H', sign: '+', place: 'above' },
        { atom: 'Cl', sign: '-', place: 'above' },
      ],
      pulls: [{ from: 'H', to: 'Cl', side: 'right' }],
      group: 'shape',
    }),
  ],
  360,
);

// Chlorine (two identical atoms, no partial charges) above hydrogen chloride (a polar bond).
const pairs = figure('m', [
  model({
    name: 'a',
    atoms: [
      { id: 'X', symbol: 'Cl', at: [-1, 1.8] },
      { id: 'Y', symbol: 'Cl', at: [1, 1.8] },
    ],
    bonds: [{ from: 'X', to: 'Y' }],
    group: 'shape',
  }),
  tag({ id: 'a-name', at: [0, 0.9], tex: '\\text{non-polar}', tone: 'theta' }),
  model({
    name: 'b',
    atoms: [
      { id: 'H', symbol: 'H', at: [-1, -1.2] },
      { id: 'Cl', symbol: 'Cl', at: [1, -1.2] },
    ],
    bonds: [{ from: 'H', to: 'Cl' }],
    charges: [
      { atom: 'H', sign: '+', place: 'above' },
      { atom: 'Cl', sign: '-', place: 'above' },
    ],
    pulls: [{ from: 'H', to: 'Cl', side: 'right' }],
    group: 'shape',
  }),
  tag({ id: 'b-name', at: [0, -2.6], tex: '\\text{polar}', tone: 'theta' }),
]);

const video: Explainer = {
  id: 'c20-1-7',
  lessonId: 'c20-1-7',
  title: 'Polar and Non-polar Molecules, Part 1: Polar Bonds and Dipoles',
  style: 'paper',
  thumbnailTitle: 'Polar Bonds and Dipoles',
  thumbnail: 'm',
  summary:
    'In a polar bond the more electronegative atom pulls the shared electrons closer and becomes δ−, leaving the other atom δ+: a dipole. A polar molecule has a δ− side and a δ+ side; a molecule of two identical atoms, such as Cl2, is non-polar, and one of two different atoms, such as HCl, is polar.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Polar molecules', md: 'A charged rod bends a stream of water.', question: 'What about water is attracted to charge?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['charged rod', '→', 'water stream bends']] },
      ],
      lines: [
        { say: 'Hold a charged plastic rod near a thin stream of water, and the stream bends towards the rod.', show: 'hook' },
        { say: 'Water molecules have no overall charge.', show: 'x' },
        { say: 'So what about water is attracted to the rod?', show: 'hook.question' },
        { say: 'By the end of this part, you will know what dipoles and polar molecules are, starting with molecules of two atoms.' },
      ],
    },
    {
      chapter: 'Polar bonds',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'polar bonds' }, hcl],
      right: [
        { kind: 'text', id: 'en', size: 'md', md: 'Electronegativity: Cl $3.2$, H $2.2$. The shared pair sits closer to chlorine.' },
        { kind: 'math', id: 'q', size: 'xl', lines: ['\\overset{\\delta+}{\\ce{H}}\\ce{-}\\overset{\\delta-}{\\ce{Cl}}'] },
      ],
      lines: [
        { say: 'Earlier in this unit, you met polar bonds. When two atoms with different electronegativities share electrons, the more electronegative atom pulls the shared pair closer.', show: ['step', 'm.shape'] },
        { say: 'In hydrogen chloride, chlorine, at three point two, is more electronegative than hydrogen, at two point two. So the shared pair sits closer to the chlorine atom.', show: ['en', 'm.pulls'], focus: 'm.pulls' },
        { say: 'Chlorine gains a small negative charge, delta minus, and hydrogen is left with a small positive charge, delta plus.', caption: 'Chlorine gains a small negative charge, δ−, and hydrogen is left with a small positive charge, δ+.', show: ['m.charges', 'q'], focus: ['m.charges', 'q'] },
      ],
    },
    {
      chapter: 'Dipoles and polar molecules',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'dipoles and polar molecules' },
        { kind: 'callout', id: 'dipole', tone: 'definition', title: 'Dipole', md: 'A pair of equal and opposite partial charges, $\\delta+$ and $\\delta-$, a small distance apart. A polar bond is a dipole, and so is a polar molecule.' },
        { kind: 'callout', id: 'polar', tone: 'definition', title: 'Polar molecule', md: 'A **polar molecule** has an uneven spread of charge: one side is partly negative ($\\delta-$), the opposite side partly positive ($\\delta+$). A **non-polar molecule** has its charge spread evenly.' },
      ],
      lines: [
        { show: 'step', say: 'Anything with a positive end and a negative end like this is called a dipole, which means two poles.' },
        { say: 'A dipole is a pair of equal and opposite partial charges, delta plus and delta minus, a small distance apart. A polar bond is a dipole, and so is a polar molecule.', caption: 'A dipole is a pair of equal and opposite partial charges, δ+ and δ−, a small distance apart. A polar bond is a dipole, and so is a polar molecule.', show: 'dipole' },
        { say: 'A polar molecule has an uneven spread of charge: one side is partly negative, and the opposite side partly positive. A non-polar molecule has its charge spread evenly, with no negative or positive side.', show: 'polar' },
      ],
    },
    {
      chapter: 'Two atoms, up close',
      layout: 'split',
      left: [{ kind: 'step', id: 'step', n: 3, label: 'two atoms, up close' }, twoShare('cc', { symbol: 'Cl', protons: 17, name: 'chlorine', tone: 'good' }, { symbol: 'Cl', protons: 17, name: 'chlorine', tone: 'adj' }, 3.7, 1, 400)],
      right: [polarShare('hc', { symbol: 'H', protons: 1, name: 'hydrogen', tone: 'good' }, { symbol: 'Cl', protons: 17, name: 'chlorine', tone: 'adj' }, 2.8, 0.6, 400)],
      lines: [
        { say: 'Here it is up close. Two chlorine atoms share a pair of electrons. They pull equally, so the pair stays in the middle, and neither end is charged.', show: ['step', 'cc'], play: 'cc.share' },
        { say: 'A hydrogen atom and a chlorine atom share a pair too, but chlorine pulls it closer. So chlorine becomes delta minus, and hydrogen delta plus.', caption: 'A hydrogen atom and a chlorine atom share a pair too, but chlorine pulls it closer. So chlorine becomes δ−, and hydrogen δ+.', show: ['hc', 'hc.charges'], play: 'hc.go' },
      ],
    },
    {
      chapter: 'Molecules of two atoms',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'molecules of two atoms' }, pairs],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['Two **identical** atoms, such as $\\ce{N2}$ or $\\ce{Cl2}$: a non-polar bond, so a **non-polar** molecule.', 'Two **different** atoms, such as $\\ce{HCl}$ or $\\ce{HBr}$: one polar bond, with nothing to cancel it, so a **polar** molecule.'],
        },
      ],
      lines: [
        { show: 'step', say: 'For a molecule of just two atoms, the single bond decides everything.' },
        { say: 'Two identical atoms, as in nitrogen or chlorine, pull equally on the shared electrons. The bond is non-polar, so the molecule is non-polar.', show: ['m.a-shape', 'm.a-name', 'b.0'], focus: ['m.a-shape', 'b.0'] },
        { say: 'Two different atoms, as in hydrogen chloride or hydrogen bromide, form a polar bond. With only one bond, there is nothing to cancel it, so the molecule is polar.', show: ['m.b-shape', 'm.b-charges', 'm.b-pulls', 'm.b-name', 'b.1'], focus: ['m.b-shape', 'b.1'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which of these molecules is polar? (Electronegativities: H $2.2$, Br $3.0$, O $3.4$.)',
          choices: ['$\\ce{Br2}$', '$\\ce{O2}$', '$\\ce{HBr}$', '$\\ce{H2}$'],
          answer: 2,
          working: '$\\ce{HBr}$ is made of two different atoms, so its one bond is polar ($3.0 - 2.2 = 0.8$), and there is no other bond to cancel it. The other three are made of identical atoms, so they are non-polar.',
        },
      ],
      lines: [
        { say: 'Your turn. Which of these molecules is polar? The electronegativities are on the screen. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, hydrogen bromide. Its two atoms are different, bromine at three point zero and hydrogen at two point two, so its one bond is polar, and nothing cancels it. The other three are made of identical atoms, so they are non-polar.', show: 'q.answer' },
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
            ['more electronegative', '→', 'δ−', '·', 'other', '→', 'δ+'],
            ['dipole', '→', 'δ− side', '·', 'δ+ side'],
            ['identical atoms', '→', 'non-polar', '·', 'different', '→', { text: 'polar', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a polar bond, the more electronegative atom is delta minus, and the other is delta plus.', caption: 'So, to recap. In a polar bond, the more electronegative atom is δ−, and the other is δ+.', show: ['step', 'recap.0'] },
        { say: 'A dipole is a pair of equal and opposite partial charges. A polar molecule has a delta minus side and a delta plus side.', caption: 'A dipole is a pair of equal and opposite partial charges. A polar molecule has a δ− side and a δ+ side.', show: 'recap.1' },
        { say: 'Two identical atoms make a non-polar molecule, and two different atoms make a polar one.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the stream',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the stream', md: 'Water has a slightly negative side.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['water', '→', 'δ− O side', '·', 'δ+ H side', '→', { text: 'turns to the rod', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the stream. Each water molecule is polar: its oxygen side is slightly negative and its hydrogen side slightly positive.', show: ['end', 'ans.0'] },
        { say: 'Near the rod, the molecules turn their oppositely charged side towards it, and that attraction pulls the stream sideways. In part two, you will see how a molecule’s shape decides whether its polar bonds cancel. See you there!' },
      ],
    },
  ],
};

export default video;
