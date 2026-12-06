import type { Explainer } from '@/video/script.ts';
import { periodicTable } from '@/video/chem.ts';
import { figure } from '@/video/solids.ts';
import { balls } from './lib/c10-3-figures.ts';
import { twoShare } from './lib/c10-atoms.ts';

// Two chlorine atoms slide together and share one pair of electrons, one from each atom.
const chlorine = twoShare('cl2', { symbol: 'Cl', protons: 17, name: 'chlorine', tone: 'good' }, { symbol: 'Cl', protons: 17, name: 'chlorine', tone: 'adj' }, 3.7, 1, 400);

// The first 20 elements: metals (orange) on the left, non-metals (blue) on the right.
const table = figure('pt', [
  periodicTable({
    upTo: 20,
    highlights: [
      { id: 'metals', cells: ['Li', 'Be', 'Na', 'Mg', 'Al', 'K', 'Ca'], tone: 'opp' },
      { id: 'nonmetals', cells: ['H', 'He', 'C', 'N', 'O', 'F', 'Ne', 'P', 'S', 'Cl', 'Ar'], tone: 'adj' },
    ],
  }),
]);

// Ammonium chloride: the NH₄⁺ ion (covalent bonds inside) and a chloride ion.
const ammonium = figure(
  'nh4',
  [
    balls({
      name: 'am',
      atoms: [
        { id: 'n', symbol: 'N', at: [0, 0], r: 0.6, tone: 'adj' },
        { id: 'h1', symbol: 'H', at: [0, 1.3], r: 0.4, tone: 'muted' },
        { id: 'h2', symbol: 'H', at: [1.3, 0], r: 0.4, tone: 'muted' },
        { id: 'h3', symbol: 'H', at: [0, -1.3], r: 0.4, tone: 'muted' },
        { id: 'h4', symbol: 'H', at: [-1.3, 0], r: 0.4, tone: 'muted' },
      ],
      bonds: [['n', 'h1'], ['n', 'h2'], ['n', 'h3'], ['n', 'h4']],
      charge: '+',
      half: [2.0, 2.0],
    }),
    balls({ name: 'cl', atoms: [{ id: 'cl', symbol: 'Cl', at: [4.6, 0], r: 0.75, tone: 'hyp' }], charge: '-', half: [1.1, 1.1] }),
  ],
  400,
);

const video: Explainer = {
  id: 'c10-3-3',
  lessonId: 'c10-3-3',
  title: 'Covalent Bonds and Molecular Names, Part 1: Ionic, Covalent or Metallic?',
  style: 'paper',
  thumbnailTitle: 'Ionic, Covalent or Metallic?',
  thumbnail: 'cl2',
  summary:
    'Non-metal atoms hold their electrons tightly, so they share pairs of electrons: a covalent bond. The kind of bonding depends on the elements: a metal with a non-metal is ionic (CaO), non-metals only are covalent (CH4), and a metal on its own is metallic (Zn). Ammonium compounds are ionic, because NH4+ takes the place of a metal ion.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Covalent bonding', md: 'Water, carbon dioxide and methane have no metal atoms.', question: 'How do their atoms hold together?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['H₂O', '·', 'CO₂', '·', 'CH₄']] },
      ],
      lines: [
        { say: 'Water, the carbon dioxide you breathe out, and the methane burned on a gas stove contain no metal at all.', show: 'hook' },
        { say: 'Every atom in them is a non-metal, and non-metals all want to gain electrons.', show: 'x' },
        { say: 'If no atom will give electrons away, how do they hold together?', show: 'hook.question' },
        { say: 'By the end of this part, you will see how non-metal atoms share electrons, and how to decide which kind of bonding a substance has.' },
      ],
    },
    {
      chapter: 'Sharing electrons',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'sharing electrons' }, chlorine],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Covalent bond', md: 'A pair of electrons shared between two atoms. Each atom counts the shared electrons as its own, which helps both fill their outer shells.' }],
      lines: [
        { say: 'Non-metal atoms all hold on to their electrons tightly, so none of them can pull an electron right off another. Each chlorine atom here has seven outer electrons, and needs one more.', show: ['step', 'cl2', 'cl2.labels', 'cl2.arrangement'] },
        { say: 'So instead, they share. The atoms move together until their outer shells overlap, and each puts one electron into the overlap.', play: 'cl2.share' },
        { say: 'A covalent bond is a pair of electrons shared between two atoms. Each atom counts the shared electrons as its own, which helps both fill their outer shells.', show: 'def' },
        { say: 'Here, two chlorine atoms share one pair, so each one counts eight outer electrons. Covalent bonds can join atoms of the same element: chlorine gas is made of these molecules.' },
      ],
    },
    {
      chapter: 'Three kinds of bonding',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'three kinds of bonding' },
        {
          kind: 'table',
          id: 't',
          head: ['The elements', 'What happens to the electrons', 'Bonding', 'Examples'],
          rows: [
            ['a metal and a non-metal', 'the metal atoms transfer electrons to the non-metal atoms', 'ionic', '$\\ce{NaCl}$, $\\ce{MgO}$, $\\ce{CaCl2}$'],
            ['non-metals only', 'the atoms share pairs of electrons', 'covalent', '$\\ce{H2O}$, $\\ce{CO2}$, $\\ce{Cl2}$'],
            ['a metal on its own', 'the atoms share a “sea” of electrons that move freely', 'metallic', '$\\ce{Cu}$, $\\ce{Fe}$, $\\ce{Al}$'],
          ],
        },
      ],
      lines: [
        { show: 'step', say: 'The kind of bonding in a substance depends on what its elements are.' },
        { say: 'A metal and a non-metal: the metal atoms transfer electrons to the non-metal atoms, and the bonding is ionic, as in sodium chloride.', show: 't.0', focus: 't.0' },
        { say: 'Non-metals only: the atoms share pairs of electrons, and the bonding is covalent, as in water and carbon dioxide.', show: 't.1', focus: 't.1' },
        { say: 'A metal on its own: the atoms share a sea of electrons that move freely, and the bonding is metallic, as in copper and iron. You will look closely at metallic bonding in the next lesson.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'Which kind of bonding?',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'which kind of bonding?' }, table],
      right: [{ kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\ce{CaO}\\text{: metal + non-metal}', '\\Rightarrow\\ \\text{ionic}', '\\ce{CH4}\\text{: non-metals only}', '\\Rightarrow\\ \\text{covalent}', '\\ce{Zn}\\text{: a metal on its own}', '\\Rightarrow\\ \\text{metallic}'] }],
      lines: [
        { say: 'To decide, look at the periodic table. Metals are on the left and in the middle. Non-metals are on the right, with hydrogen, a non-metal, at the top.', show: ['step', 'pt.table', 'pt.metals', 'pt.nonmetals'] },
        { say: 'What kind of bonding is in calcium oxide? Calcium is a metal, and oxygen a non-metal, so it is ionic.', show: ['m.0', 'm.1'], focus: ['m.0', 'm.1'] },
        { say: 'Methane, C H four? Carbon and hydrogen are both non-metals, so it is covalent.', caption: 'Methane, CH₄? Carbon and hydrogen are both non-metals, so it is covalent.', show: ['m.2', 'm.3'], focus: ['m.2', 'm.3'] },
        { say: 'And zinc is a metal on its own, so it is metallic.', show: ['m.4', 'm.5'], focus: ['m.4', 'm.5'] },
      ],
    },
    {
      chapter: 'Ammonium compounds',
      layout: 'split',
      left: [{ kind: 'step', id: 'step', n: 4, label: 'ammonium compounds' }, ammonium],
      right: [{ kind: 'callout', id: 'note', tone: 'tip', title: 'Ammonium compounds', md: '$\\ce{NH4Cl}$ contains only non-metals, yet it is **ionic**: the $\\ce{NH4+}$ ion plays the part of a metal ion. Inside the ammonium ion, the atoms are held by covalent bonds.' }],
      lines: [
        { say: 'One exception. Ammonium chloride contains only non-metals, yet it is ionic.', show: ['step', 'note'] },
        { say: 'The ammonium ion, N H four plus, plays the part of a metal ion, and a chloride ion balances it.', caption: 'The ammonium ion, NH₄⁺, plays the part of a metal ion, and a chloride ion balances it.', show: ['nh4.am-model', 'nh4.am-bracket', 'nh4.cl-model', 'nh4.cl-bracket'] },
        { say: 'Inside the ammonium ion, the nitrogen and hydrogen atoms are held together by covalent bonds.', focus: 'nh4.am-model' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which of these substances is held together by covalent bonds?',
          choices: ['$\\ce{KBr}$ (potassium bromide)', '$\\ce{Cu}$ (copper)', '$\\ce{SO2}$ (sulfur dioxide)', '$\\ce{MgO}$ (magnesium oxide)'],
          answer: 2,
          working: 'Sulfur and oxygen are both non-metals, so they share electrons. $\\ce{KBr}$ and $\\ce{MgO}$ are ionic, and copper is metallic.',
        },
      ],
      lines: [
        { say: 'Your turn. Which of these substances is held together by covalent bonds? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, sulfur dioxide. Sulfur and oxygen are both non-metals, so they share electrons. Potassium bromide and magnesium oxide are a metal with a non-metal, so they are ionic, and copper on its own is metallic.', show: 'q.answer' },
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
            ['covalent bond', '→', 'a shared pair'],
            ['metal + non-metal', '→', 'ionic', '·', 'non-metals', '→', 'covalent'],
            ['same element', '→', 'Cl₂'],
            ['ammonium compounds', '→', { text: 'ionic', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A covalent bond is a pair of electrons shared between two atoms.', show: ['step', 'recap.0'] },
        { say: 'A metal with a non-metal is ionic, non-metals only are covalent, and a metal on its own is metallic.', show: 'recap.1' },
        { say: 'Covalent bonds can join atoms of the same element, as in chlorine gas.', show: 'recap.2' },
        { say: 'And ammonium compounds are ionic.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the molecules',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the molecules', md: 'Non-metal atoms share pairs of electrons.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['shared pair', '→', 'both atoms count it', '→', { text: 'full shells', on: true }]] },
      ],
      lines: [
        { say: 'Now back to water, carbon dioxide and methane. Their atoms share pairs of electrons, and each shared pair counts towards the outer shell of both atoms.', show: ['end', 'ans.0'] },
        { say: 'That way every atom reaches a full shell without anyone giving electrons away. These shared pairs are covalent bonds. In part two, you will see how atoms share electrons in some simple molecules. See you there!' },
      ],
    },
  ],
};

export default video;
