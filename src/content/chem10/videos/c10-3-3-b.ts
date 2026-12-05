import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { shared, shellAtom } from './lib/c10-3-figures.ts';
import { hydride, twoShare, waterShare } from './lib/c10-atoms.ts';

// Hydrogen, H₂: two shells overlap, with one dot and one cross shared.
const hydrogen = figure(
  'h2',
  [
    shellAtom({ name: 'a', at: [0, 0], symbol: 'H' }),
    shellAtom({ name: 'b', at: [1.7, 0], symbol: 'H' }),
    shared({ a: [0, 0], b: [1.7, 0], pairs: ['ox'] }),
  ],
  400,
);

// Hydrogen chloride, HCl: the atoms slide together and share one pair, one electron from each.
const hcl = twoShare('hcl', { symbol: 'Cl', protons: 17, name: 'chlorine', tone: 'good' }, { symbol: 'H', protons: 1, name: 'hydrogen', tone: 'adj' }, 2.8, 1, 380);

// Water, H2O: oxygen shares one pair with each hydrogen atom; the molecule is bent.
const water = waterShare('h2o', 360);

// Methane, CH4: carbon shares one pair with each of four hydrogen atoms.
const methane = hydride('ch4', { symbol: 'C', protons: 6, name: 'carbon', tone: 'brand' }, 4, 440);

const video: Explainer = {
  id: 'c10-3-3-b',
  lessonId: 'c10-3-3',
  title: 'Covalent Bonds and Molecular Names, Part 2: Sharing Electrons',
  style: 'paper',
  thumbnailTitle: 'Sharing Electrons',
  thumbnail: 'ch4',
  summary:
    'A molecule is a group of atoms held together by covalent bonds. In a dot-and-cross diagram the outer shells overlap and the shared pair sits in the overlap: H2 and HCl have one single bond, and water has two. An atom usually forms as many bonds as the electrons it needs: H 1, O 2, N 3, C 4, Cl 1, so ammonia is NH3 and methane CH4.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Simple molecules', md: 'Oxygen has 6 outer electrons. Hydrogen has 1.', question: 'Why does water have two hydrogens?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['O', '→', '6 outer', '·', 'H', '→', '1']] },
      ],
      lines: [
        { say: 'When two non-metal atoms meet, neither can take an electron from the other, so they share.', show: 'hook' },
        { say: 'Oxygen has six outer electrons, and hydrogen has one.', show: 'x' },
        { say: 'Water is H two O. So why does one oxygen atom bond to exactly two hydrogen atoms?', show: 'hook.question' },
        { say: 'By the end of this part, you will draw dot-and-cross diagrams for simple molecules, and predict how many bonds an atom forms.' },
      ],
    },
    {
      chapter: 'Hydrogen',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'hydrogen' }, hydrogen],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Molecule', md: 'A group of atoms held together by covalent bonds. A molecule of water, $\\ce{H2O}$, is one oxygen atom bonded to two hydrogen atoms.' }],
      lines: [
        { say: 'A molecule is a group of atoms held together by covalent bonds. A molecule of water is one oxygen atom bonded to two hydrogen atoms.', show: ['step', 'def'] },
        { say: 'A dot-and-cross diagram shows sharing too. Each outer shell is a circle, with one atom’s electrons as dots and the other’s as crosses. Where two atoms bond, their circles overlap.', show: ['h2.a-atom', 'h2.b-atom'] },
        { say: 'Each hydrogen atom has one electron, and needs two to fill its only shell. So the overlap holds one dot and one cross.', show: 'h2.bond', focus: 'h2.bond' },
        { say: 'That shared pair is a single covalent bond, and each atom now counts two electrons.' },
      ],
    },
    {
      chapter: 'Hydrogen chloride',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'hydrogen chloride' }, hcl],
      right: [{ kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\ce{Cl}\\text{: 7 outer electrons, needs 1}', '\\ce{H}\\text{: 1 electron, needs 1}', '\\text{one shared pair}', '\\ce{Cl}\\text{ counts 8, } \\ce{H}\\text{ counts 2}'] }],
      lines: [
        { say: 'In hydrogen chloride, chlorine has seven outer electrons and needs one more. Hydrogen needs one more as well.', show: ['step', 'hcl', 'hcl.labels', 'm.0', 'm.1'], focus: ['m.0', 'm.1'] },
        { say: 'Watch them meet. Their outer shells overlap, and each puts one electron into the overlap: one shared pair. In a dot-and-cross diagram, that is one dot from chlorine and one cross from hydrogen.', play: 'hcl.share', show: 'm.2', focus: 'm.2' },
        { say: 'Now the outer shell of chlorine holds eight electrons, and the shell of hydrogen holds two.', show: 'm.3', focus: 'm.3' },
      ],
    },
    {
      chapter: 'Water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'water' }, water, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{O}\\text{: 6 outer electrons, needs 2} \\;\\Rightarrow\\; \\text{two single bonds}'] }],
      lines: [
        { say: 'In water, oxygen has six outer electrons and needs two more.', show: ['step', 'h2o', 'h2o.labels', 'h2o.arrangement'] },
        { say: 'So it overlaps with two hydrogen atoms, sharing one pair with each: two single bonds.', play: 'h2o.share', show: 'm' },
        { say: 'Count the electrons in the outer shell of oxygen: four of its own, and two shared pairs. That is eight, a full outer shell. The molecule is bent, with oxygen’s other electrons on the far side.', focus: 'h2o.o' },
      ],
    },
    {
      chapter: 'How many bonds?',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'how many bonds?' }, methane],
      right: [
        {
          kind: 'table',
          id: 't',
          head: ['Atom', 'Outer', 'Needs', 'Bonds'],
          rows: [
            ['H', '1', '1', '1'],
            ['O', '6', '2', '2'],
            ['Cl', '7', '1', '1'],
            ['N', '5', '3', '3'],
            ['C', '4', '4', '4'],
          ],
        },
      ],
      lines: [
        { say: 'The number of bonds an atom usually forms is the number of electrons it needs to fill its outer shell.', show: ['step', 'ch4'] },
        { say: 'Hydrogen needs one, so it forms one bond. Oxygen needs two, so it forms two. Chlorine needs one.', show: ['t.0', 't.1', 't.2'], focus: ['t.0', 't.1', 't.2'] },
        { say: 'Nitrogen has five outer electrons and needs three, so it forms three bonds, as in ammonia, N H three.', caption: 'Nitrogen has five outer electrons and needs three, so it forms three bonds, as in ammonia, NH₃.', show: 't.3', focus: 't.3' },
        { say: 'And carbon has four and needs four, so it forms four bonds, as in methane, C H four.', caption: 'And carbon has four and needs four, so it forms four bonds, as in methane, CH₄.', show: 't.4', focus: ['t.4', 'ch4.c'], play: 'ch4.share' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How many shared pairs of electrons (covalent bonds) are in a molecule of ammonia, $\\ce{NH3}$?',
          choices: ['$3$', '$1$', '$5$', '$4$'],
          answer: 0,
          working: 'Nitrogen has $5$ outer electrons and needs $3$ more. It shares one pair with each of the three hydrogen atoms.',
        },
      ],
      lines: [
        { say: 'Your turn. How many shared pairs of electrons are in a molecule of ammonia, N H three? Pause the video and try it.', caption: 'Your turn. How many shared pairs of electrons are in a molecule of ammonia, NH₃? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, three. Nitrogen has five outer electrons and needs three more, so it shares one pair with each of the three hydrogen atoms. Choice C is the number of outer electrons, not the number of bonds.', show: 'q.answer' },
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
            ['molecule', '→', 'atoms held by covalent bonds'],
            ['shells overlap', '→', 'pair in the overlap'],
            ['H₂', '·', 'HCl', '→', 'one bond', '·', 'H₂O', '→', 'two'],
            ['bonds', '=', { text: 'electrons needed', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A molecule is a group of atoms held together by covalent bonds.', show: ['step', 'recap.0'] },
        { say: 'In a dot-and-cross diagram, the shells overlap, and the shared pair sits in the overlap.', show: 'recap.1' },
        { say: 'Hydrogen and hydrogen chloride have one single bond, and water has two.', show: 'recap.2' },
        { say: 'And an atom forms as many bonds as the electrons it needs.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to water',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to water', md: 'Oxygen needs two more electrons.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['O needs 2', '→', '2 bonds', '→', { text: 'H₂O', on: true }]] },
      ],
      lines: [
        { say: 'Now back to water. Oxygen has six outer electrons and needs eight, so it is two short, and it forms two bonds.', show: ['end', 'ans.0'] },
        { say: 'Each hydrogen needs just one more electron, so it forms one bond. One oxygen shares a pair with each of two hydrogens, and everyone has a full shell. In part three, atoms share two or three pairs at once. See you there!' },
      ],
    },
  ],
};

export default video;
