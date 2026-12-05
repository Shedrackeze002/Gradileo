import type { AtomsEl, Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { enTable } from './lib/c20-1a-figures.ts';

// A tug-of-war (src/video/atoms.ts): two hydrogen atoms (top) share a pair evenly in the clip `hh`;
// a hydrogen and a chlorine atom (bottom) share a pair in `hcl`, and in `pull` chlorine draws the
// shared pair towards itself.
const tug: AtomsEl = {
  kind: 'atoms',
  id: 'tug',
  span: [10, 10.6],
  atoms: [
    { id: 'h1', symbol: 'H', protons: 1, at: [1.4, 2], tone: 'good', name: 'hydrogen' },
    { id: 'h2', symbol: 'H', protons: 1, at: [8.6, 2], tone: 'good' },
    { id: 'h3', symbol: 'H', protons: 1, at: [1.4, 7.4], tone: 'good', name: 'hydrogen' },
    { id: 'cl', symbol: 'Cl', protons: 17, at: [7.6, 7.4], tone: 'adj', name: 'chlorine' },
  ],
  clips: {
    hh: { phases: [{ dur: 1.6, move: { h1: [4.3, 2], h2: [5.7, 2] } }, { dur: 1.6, share: [{ a: 'h1', b: 'h2', n: 1 }] }] },
    hcl: { phases: [{ dur: 1.6, move: { h3: [3.6, 7.4], cl: [6.4, 7.4] } }, { dur: 1.6, share: [{ a: 'h3', b: 'cl', n: 1 }] }] },
    pull: { phases: [{ dur: 2.2, pull: [{ to: 'cl', from: 'h3', by: 0.6 }] }, { dur: 0.4 }] },
  },
  poster: 'pull',
  height: 520,
};

// The course's electronegativity values, with a few cells ringed.
const values = figure('en', [enTable({ highlights: [{ id: 'key', cells: ['H', 'C', 'N', 'O', 'Cl'], tone: 'theta' }] })], 600);

// The same table with the trends: most electronegative at the top right, least at the bottom left.
const trends = figure(
  'en',
  [
    enTable({
      highlights: [
        { id: 'top', cells: ['F', 'O', 'N', 'Cl'], tone: 'good' },
        { id: 'low', cells: ['Cs'], tone: 'opp' },
      ],
    }),
  ],
  580,
);

const video: Explainer = {
  id: 'c20-1-4',
  lessonId: 'c20-1-4',
  title: 'Electronegativity and Bond Types, Part 1: Electronegativity',
  style: 'paper',
  thumbnailTitle: 'Electronegativity',
  thumbnail: 'en',
  summary:
    'Electronegativity is how strongly an atom in a bond attracts the shared electrons; on the Pauling scale fluorine is highest, at 4.0. It increases across a period, because the nucleus gains protons while the valence electrons stay in the same level, and decreases down a group, because the valence electrons are farther away and more shielded. So chlorine (3.2) is more electronegative than sulfur (2.6), and oxygen (3.4) more than sulfur.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Electronegativity', md: 'H₂ shares evenly. In HCl, chlorine pulls harder.', question: 'Which atoms pull hardest on shared electrons?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['H—H', '→', 'even', '·', 'H—Cl', '→', 'uneven']] },
      ],
      lines: [
        { say: 'In a molecule of hydrogen, two identical atoms share a pair of electrons perfectly evenly.', show: 'hook' },
        { say: 'In hydrogen chloride, the chlorine atom pulls the shared pair closer to itself.', show: 'x' },
        { say: 'So which atoms pull hardest on shared electrons, and where are they in the periodic table?', show: 'hook.question' },
        { say: 'By the end of this part, you will know what electronegativity is, and how it changes across the table.' },
      ],
    },
    {
      chapter: 'A tug-of-war',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'a tug-of-war' }, tug],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Electronegativity', md: 'How strongly an atom in a bond attracts the **shared electrons**. It has no units. On the **Pauling scale**, fluorine is highest, at $4.0$.' }],
      lines: [
        { say: 'Picture a bond as a tug-of-war over the shared electrons. Two hydrogen atoms pull equally, so the pair sits in the middle.', show: ['step', 'tug', 'tug.labels'], play: 'tug.hh' },
        { say: 'A hydrogen atom and a chlorine atom share a pair too, but here chlorine pulls harder.', play: 'tug.hcl' },
        { say: 'So the shared pair slides away from the middle and sits closer to the chlorine atom.', play: 'tug.pull' },
        { say: 'How hard an atom pulls is its electronegativity: how strongly an atom in a bond attracts the shared electrons. It is a number with no units.', show: 'def' },
        { say: 'Most books use the Pauling scale, on which fluorine has the highest value, four point zero.' },
      ],
    },
    {
      chapter: 'The values',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'the values' }, values],
      lines: [
        { say: 'This course uses these Pauling values, rounded to one decimal place. The deeper the colour, the higher the value.', show: ['step', 'en.table'] },
        { say: 'Hydrogen is two point two, carbon two point six, nitrogen three point zero, oxygen three point four, and chlorine three point two.', show: 'en.key', focus: 'en.key' },
        { say: 'Other tables may round a few values differently: carbon is sometimes listed as two point five. So always use the values a question gives you.', hide: 'en.key' },
      ],
    },
    {
      chapter: 'Trends in the table',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'trends in the table' }, trends],
      lines: [
        { say: 'Across a period, from left to right, electronegativity increases. Each step adds a proton to the nucleus, while the valence electrons stay in the same level, so the pull on shared electrons is stronger.', show: ['step', 'en.table', 'en.across'], focus: 'en.across' },
        { say: 'Down a group, it decreases. Each step adds an energy level, so the valence electrons are farther from the nucleus, and shielded by more inner electrons.', show: 'en.down', focus: 'en.down' },
        { say: 'So the most electronegative elements are non-metals at the top right: fluorine, oxygen, nitrogen and chlorine. The least electronegative are metals at the bottom left, such as caesium.', show: ['en.top', 'en.low'], focus: ['en.top', 'en.low'] },
        { say: 'Noble gases are usually not given values. They already have full valence shells and rarely form bonds, so there is little to measure.' },
      ],
    },
    {
      chapter: 'Using the trends',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'using the trends' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Without the table: which is more electronegative, sulfur or chlorine? Oxygen or sulfur?' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{S, Cl: same period, Cl further right} \\;\\Rightarrow\\; \\text{Cl}', '\\text{O, S: same group, O higher up} \\;\\Rightarrow\\; \\text{O}', '\\text{Cl } 3.2 > \\text{S } 2.6 \\qquad \\text{O } 3.4 > \\text{S } 2.6'] },
      ],
      lines: [
        { say: 'Without the table, which is more electronegative: sulfur or chlorine? And oxygen or sulfur?', show: ['step', 'q'] },
        { say: 'Sulfur and chlorine are in the same period, and chlorine is further right, so chlorine is more electronegative.', show: 'm.0', focus: 'm.0' },
        { say: 'Oxygen and sulfur are in the same group, and oxygen is higher up, so oxygen is more electronegative.', show: 'm.1', focus: 'm.1' },
        { say: 'The table agrees: chlorine is three point two and oxygen three point four, against two point six for sulfur.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Using only the trends in the periodic table, which list puts fluorine, chlorine and bromine (all in group 17) in order of **increasing** electronegativity?',
          choices: ['F, Cl, Br', 'Cl, F, Br', 'Cl, Br, F', 'Br, Cl, F'],
          answer: 3,
          working: 'Electronegativity decreases down a group, so it increases going up: Br (3.0), then Cl (3.2), then F (4.0).',
        },
      ],
      lines: [
        { say: 'Your turn. Using only the trends, which list puts fluorine, chlorine and bromine, all in group seventeen, in order of increasing electronegativity? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D: bromine, chlorine, then fluorine. Electronegativity decreases down a group, so it increases going up. Choice A is the order backwards.', show: 'q.answer' },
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
            ['electronegativity', '→', 'pull on shared electrons', '·', 'F highest'],
            ['across', '↑', '·', 'down', '↓'],
            ['top right', '→', 'most', '·', 'bottom left', '→', 'least'],
            ['use the values', '→', { text: 'a question gives', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Electronegativity is how strongly an atom in a bond attracts the shared electrons, and fluorine is the highest.', show: ['step', 'recap.0'] },
        { say: 'It increases across a period and decreases down a group.', show: 'recap.1' },
        { say: 'So the most electronegative elements are at the top right, and the least at the bottom left.', show: 'recap.2' },
        { say: 'And always use the values a question gives you.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the tug-of-war',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the tug-of-war', md: 'Fluorine wins every tug-of-war.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['F 4.0', '>', 'O 3.4', '>', 'Cl 3.2', '>', { text: 'H 2.2', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the tug-of-war. Electronegativity rises across a period and falls down a group, so the strongest pullers sit at the top right.', show: ['end', 'ans.0'] },
        { say: 'Fluorine pulls hardest of all, then oxygen, then chlorine and nitrogen. In hydrogen chloride, chlorine’s pull beats hydrogen’s. In part two, you will use electronegativity to classify bonds. See you there!' },
      ],
    },
  ],
};

export default video;
