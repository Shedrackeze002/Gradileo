import type { Explainer } from '@/video/script.ts';
import { toLineFormula } from './lib/c30-organic.ts';
import { figure } from '@/video/solids.ts';
import { chainBonds, grouped, rowStructure, skeleton, step, zigzag } from './lib/c30-3a-figures.ts';

// Butane as a structural formula: every atom and every bond.
const butane = figure('b', [
  grouped(
    rowStructure({ name: 'bu', atoms: [{ symbol: 'C', up: 'H', down: 'H' }, { symbol: 'C', up: 'H', down: 'H' }, { symbol: 'C', up: 'H', down: 'H' }, { symbol: 'C', up: 'H', down: 'H' }], left: 'H', right: 'H' }),
    'butane',
  ),
]);

// Pentane as a line formula, with a dot on each carbon.
const pentane = figure('p', [skeleton({ name: 'pe', carbons: zigzag('c', 5), bonds: chainBonds('c', 5, { group: 'chain' }), dots: true })], 360);

// 4-methylpent-2-ene as a line formula, with the hydrogens of each carbon written beside it.
const chain = zigzag('c', 5);
const H = (id: string, at: string, tex: string, place: 'above' | 'below' | 'above left', group: string) => ({ id, at, tex: `\\ce{${tex}}`, place, tone: 'theta' as const, group });
const alkene = figure('a', [
  skeleton({
    carbons: { ...chain, b: step(chain.c4, 90) },
    bonds: [...chainBonds('c', 5, { multiple: { 2: 2 }, group: 'chain' }), { from: 'c4', to: 'b', group: 'chain' }],
    labels: [
      H('h1', 'c1', 'CH3', 'below', 'ends'),
      H('h5', 'c5', 'CH3', 'below', 'ends'),
      H('hb', 'b', 'CH3', 'above', 'ends'),
      H('h2', 'c2', 'CH', 'above', 'mid'),
      H('h3', 'c3', 'CH', 'below', 'mid'),
      H('h4', 'c4', 'CH', 'above left', 'fork'),
    ],
  }),
]);

const video: Explainer = {
  id: 'c30-3-1-c',
  lessonId: 'c30-3-1',
  title: 'Organic Compounds and How They Are Drawn, Part 3: Four Ways to Show a Molecule',
  style: 'paper',
  thumbnailTitle: 'Four Ways to Show a Molecule',
  thumbnail: 'a',
  summary:
    'A molecule can be shown by its molecular formula (butane is C4H10), a structural formula with every atom and bond, a condensed formula such as CH3–CH2–CH2–CH3, or a line formula, in which each end and corner of a zigzag is a carbon with enough hydrogens to make four bonds.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Four ways to show a molecule', md: 'Butane in a gas lighter.', question: 'Which drawing is quickest?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['C₄H₁₀', '·', 'structural', '·', 'condensed', '·', 'line']] },
      ],
      lines: [
        { say: 'Butane, the fuel in a gas lighter, can be written or drawn in four ways.', show: 'hook' },
        { say: 'Each one shows a little more, or a little less, than the others.', show: 'x' },
        { say: 'Which one is the quickest to draw and read?', show: 'hook.question' },
        { say: 'By the end of this part, you will meet all four, and read a line formula.' },
      ],
    },
    {
      chapter: 'Molecular and structural formulas',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'molecular and structural formulas' }, butane],
      right: [
        { kind: 'callout', id: 'mf', tone: 'definition', title: 'Molecular formula', md: 'The number of atoms of each element in one molecule: butane is $\\ce{C4H10}$.' },
        { kind: 'callout', id: 'sf', tone: 'definition', title: 'Structural formula', md: 'Every atom and every bond, each bond as a line.' },
      ],
      lines: [
        { say: 'A molecular formula gives the number of atoms of each element in one molecule. Butane is C four H ten. But it says nothing about how the atoms are joined.', caption: 'A molecular formula gives the number of atoms of each element in one molecule. Butane is C₄H₁₀. But it says nothing about how the atoms are joined.', show: ['step', 'mf'] },
        { say: 'A structural formula shows every atom and every bond, each bond as a line. Each carbon has four bonds, and each hydrogen has one.', show: ['sf', 'b.butane'] },
        { say: 'It is drawn flat, but the molecule is not. The four bonds of each carbon point to the corners of a tetrahedron, so the chain is really a zigzag.' },
      ],
    },
    {
      chapter: 'Condensed formulas',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'condensed formulas' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Condensed formula', md: 'Each carbon with the hydrogens bonded to it, and only the bonds between carbons.' },
        { kind: 'math', id: 'm', lines: ['\\ce{CH3-CH2-CH2-CH3} \\quad \\text{or} \\quad \\ce{CH3CH2CH2CH3}', '\\text{a branch: } \\ce{CH3-CH(CH3)-CH3}', '\\text{multiple bonds: } \\ce{CH2=CH-CH3} \\quad \\ce{CH#C-CH3}'] },
      ],
      lines: [
        { say: 'A condensed formula writes each carbon with the hydrogens bonded to it, and shows only the bonds between carbons.', show: ['step', 'def'] },
        { say: 'Butane is C H three, C H two, C H two, C H three. The bonds between carbons are sometimes left out too.', caption: 'Butane is CH₃–CH₂–CH₂–CH₃. The bonds between carbons are sometimes left out too.', show: 'm.0', focus: 'm.0' },
        { say: 'A branch goes in brackets, after the carbon it is joined to.', show: 'm.1', focus: 'm.1' },
        { say: 'And a double or triple bond is a double or triple line, as in propene and pro-pine.', caption: 'And a double or triple bond is a double or triple line, as in propene and propyne.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'From structural to line formula, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'from structural to line formula, up close' }, toLineFormula('lf')],
      lines: [
        { say: 'Here is butane with every atom drawn, the way a structural formula shows it.', show: ['step', 'lf'] },
        { say: 'A line formula leaves out the hydrogen atoms, and the letters for carbon, and draws the chain as a zigzag. Each corner and each end is a carbon atom.', play: 'lf.line' },
      ],
    },
    {
      chapter: 'Line formulas',
      layout: 'split',
      left: [{ kind: 'step', id: 'step', n: 4, label: 'line formulas' }, pentane],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Line formula', md: 'Only the carbon skeleton, as a zigzag. Each **end** and each **corner** is a carbon atom.' },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'Hydrogens in a line formula', md: 'Count the lines at a carbon. One line: 3 H. Two lines: 2 H. Three lines: 1 H. Four lines: none. A double line counts as two.' },
      ],
      lines: [
        { say: 'A line formula, also called a skeletal formula, shows only the carbon skeleton, as a zigzag line. Here is pentane.', show: ['step', 'def', 'p.pe-chain'] },
        { say: 'Each end and each corner of the line is a carbon atom: five carbons here.', show: 'p.pe-carbons', focus: 'p.pe-carbons' },
        { say: 'The hydrogens are not drawn. Each carbon has as many as it needs to make four bonds. So count the lines at each carbon. An end has one line, so three hydrogens. A corner has two lines and two hydrogens. Where three lines meet, one hydrogen, and where four meet, none.', show: 'tip' },
      ],
    },
    {
      chapter: 'From a line formula',
      layout: 'split',
      leftWidth: 470,
      left: [{ kind: 'step', id: 'step', n: 5, label: 'from a line formula' }, alkene],
      right: [
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          align: 'left',
          lines: ['\\text{C: } 5 + 1 = 6', '\\text{H: } 3 + 1 + 1 + 1 + 3 + 3 = 12', '\\ce{CH3-CH=CH-CH(CH3)-CH3}', '\\ce{C6H12}'],
        },
      ],
      lines: [
        { say: 'What are the condensed and molecular formulas of this compound?', show: ['step', 'a.chain'] },
        { say: 'Count along the zigzag: five carbons in the chain, a double bond between the second and third, and a one-carbon branch on the fourth. Six carbons.', show: 'm.0', focus: 'm.0' },
        { say: 'The two end carbons and the branch have one line each, so three hydrogens each.', show: 'a.ends', focus: 'a.ends' },
        { say: 'The second and third carbons have three bonds drawn, as the double bond counts two: one hydrogen each. The fourth carbon has three lines: one hydrogen.', show: ['a.mid', 'a.fork'], focus: ['a.mid', 'a.fork'] },
        { say: 'Twelve hydrogens in all. Writing each carbon with its hydrogens gives the condensed formula, and the molecular formula is C six H twelve.', caption: 'Twelve hydrogens in all. Writing each carbon with its hydrogens gives the condensed formula, and the molecular formula is C₆H₁₂.', show: ['m.1', 'm.2', 'm.3'], focus: ['m.2', 'm.3'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What is the molecular formula of $\\ce{CH3-C(CH3)=CH-CH3}$?',
          choices: ['$\\ce{C5H10}$', '$\\ce{C5H12}$', '$\\ce{C4H8}$', '$\\ce{C5H8}$'],
          answer: 0,
          working: 'Carbons: $4$ in the chain and $1$ in the branch, $5$ in all. Hydrogens: $3 + 0 + 1 + 3 + 3 = 10$. The molecular formula is $\\ce{C5H10}$.',
        },
      ],
      lines: [
        { say: 'Your turn. What is the molecular formula of the compound on the screen? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, C five H ten. Five carbons, counting the branch, and three, plus none, plus one, plus three, plus three, which is ten hydrogens. Choice C forgets the branch.', caption: 'The answer is A, C₅H₁₀. Five carbons, counting the branch, and 3 + 0 + 1 + 3 + 3 = 10 hydrogens. Choice C forgets the branch.', show: 'q.answer' },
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
            ['molecular', '→', 'counts atoms'],
            ['structural', '→', 'every bond'],
            ['condensed', '→', 'CH₃CH₂CH₂CH₃'],
            ['line', '→', 'corners are C', '·', { text: 'H implied', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A molecular formula counts the atoms in one molecule.', show: ['step', 'recap.0'] },
        { say: 'A structural formula shows every atom and every bond.', show: 'recap.1' },
        { say: 'A condensed formula writes each carbon with its hydrogens.', show: 'recap.2' },
        { say: 'And in a line formula, each end and corner is a carbon, with enough hydrogens to make four bonds.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to butane',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to butane', md: 'A zigzag of three lines.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['butane', '→', { text: 'zigzag, 4 corners and ends', on: true }]] },
      ],
      lines: [
        { say: 'Now back to butane. Its line formula is a zigzag of three lines, with a carbon at each end and each corner.', show: ['end', 'ans.0'] },
        { say: 'The hydrogens are not drawn, but each carbon has enough to make four bonds. In part four, you will count hydrogens with general formulas. See you there!' },
      ],
    },
  ],
};

export default video;
