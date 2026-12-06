import type { AtomsEl, Explainer } from '@/video/script.ts';
import { periodicTable } from '@/video/chem.ts';
import { figure } from '@/video/solids.ts';
import { columnRow, tag } from './lib/c20-1a-figures.ts';

// A sodium atom (src/video/atoms.ts): in the clip `fill` its eleven electrons arrive level by
// level, 2, then 8, then the single valence electron in the third level.
const sodium: AtomsEl = {
  kind: 'atoms',
  id: 'na',
  span: [8, 8],
  atoms: [{ id: 'na', symbol: 'Na', protons: 11, electrons: 0, at: [4, 4.2], tone: 'opp', name: 'sodium' }],
  clips: { fill: { phases: [{ dur: 0.3 }, { dur: 1.2, fill: { na: 2 } }, { dur: 3, fill: { na: 10 } }, { dur: 1, fill: { na: 11 } }, { dur: 0.4 }] } },
  poster: 'fill',
  height: 520,
};

// The first 20 elements, with the number of valence electrons under each main-group column.
const valenceTable = (families: boolean) =>
  figure('pt', [
    periodicTable({
      upTo: 20,
      highlights: families
        ? [
            { id: 'alkali', cells: ['Li', 'Na', 'K'], tone: 'opp' },
            { id: 'earth', cells: ['Be', 'Mg', 'Ca'], tone: 'theta' },
            { id: 'halogens', cells: ['F', 'Cl'], tone: 'good' },
            { id: 'noble', cells: ['He', 'Ne', 'Ar'], tone: 'adj' },
          ]
        : [],
    }),
    columnRow({
      cols: [
        [1, '1', 'brand'],
        [2, '2', 'brand'],
        [13, '3', 'brand'],
        [14, '4', 'brand'],
        [15, '5', 'brand'],
        [16, '6', 'brand'],
        [17, '7', 'brand'],
        [18, '8', 'brand'],
      ],
    }),
    tag('row-name', [4, -1.15], '\\text{valence electrons}', { tone: 'brand' }),
  ]);

const video: Explainer = {
  id: 'c20-1-1-b',
  lessonId: 'c20-1-1',
  title: 'Atoms, Ions and the Periodic Table, Part 2: Valence Electrons',
  style: 'paper',
  thumbnailTitle: 'Valence Electrons',
  thumbnail: 'pt',
  summary:
    'Valence electrons are the electrons in an atom’s outermost energy level, the ones that take part in bonding. For main-group elements, groups 1 and 2 have as many valence electrons as their group number, and groups 13 to 18 have the group number minus 10, so calcium has 2 and bromine 7; helium has 2. Elements in the same group have the same number of valence electrons, so they behave alike.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Valence electrons', md: 'Sodium and potassium both fizz in water.', question: 'Why do elements in a column behave alike?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Na', '·', 'K', '→', 'fizz', '·', 'F', '·', 'Cl', '→', 'attack metals']] },
      ],
      lines: [
        { say: 'Sodium and potassium both fizz when they touch water.', show: 'hook' },
        { say: 'Fluorine and chlorine both attack metals.', show: 'x' },
        { say: 'In each pair, the elements sit in the same column of the periodic table. Why do they behave alike?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to find an atom’s valence electrons from its group.' },
      ],
    },
    {
      chapter: 'Energy levels',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'energy levels' }, sodium],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Valence electron', md: 'An electron in the **outermost occupied energy level** of an atom. Valence electrons are the electrons that take part in chemical bonding.' }],
      lines: [
        { say: 'Electrons are arranged in energy levels, sometimes called shells, around the nucleus. A sodium atom has eleven electrons.', show: ['step', 'na', 'na.labels'] },
        { say: 'Two are in the first level, eight in the second, and one in the third.', show: 'na.arrangement', play: 'na.fill' },
        { say: 'The electrons in the outermost level are the ones an atom uses when it reacts.', focus: 'na' },
        { say: 'These are valence electrons: electrons in the outermost occupied energy level. They take part in chemical bonding, and sodium has one.', show: 'def' },
      ],
    },
    {
      chapter: 'Valence electrons from the group',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'valence electrons from the group' }, valenceTable(false)],
      right: [
        { kind: 'callout', id: 'g12', tone: 'key', title: 'Groups 1 and 2', md: 'Valence electrons $=$ the **group number**.' },
        { kind: 'callout', id: 'g13', tone: 'key', title: 'Groups 13 to 18', md: 'Valence electrons $=$ the **group number** $- 10$.' },
      ],
      lines: [
        { say: 'The columns of the periodic table are called groups, numbered one to eighteen. Groups one, two, and thirteen to eighteen hold the main-group elements.', show: ['step', 'pt.table'] },
        { say: 'For these, the group number gives the valence electrons. In groups one and two, they equal the group number.', show: ['g12', 'pt.c1', 'pt.c2', 'pt.row-name'], focus: ['pt.c1', 'pt.c2'] },
        { say: 'In groups thirteen to eighteen, take ten away: group thirteen has three, group fourteen four, and so on up to eight in group eighteen.', show: ['g13', 'pt.c13', 'pt.c14', 'pt.c15', 'pt.c16', 'pt.c17', 'pt.c18'], focus: ['pt.c13', 'pt.c14', 'pt.c15', 'pt.c16', 'pt.c17', 'pt.c18'] },
        { say: 'The transition metals in groups three to twelve, left out of this table, do not follow the rule.', focus: 'pt' },
      ],
    },
    {
      chapter: 'Families and helium',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'families and helium' }, valenceTable(true)],
      right: [
        { kind: 'callout', id: 'key', tone: 'key', title: 'Same group, same behaviour', md: 'The same number of valence electrons, so they behave alike.' },
        { kind: 'callout', id: 'he', tone: 'tip', title: 'Helium is the exception', md: 'Group 18, but only $2$ electrons in all: its one level is full with $2$, so **2** valence electrons.' },
      ],
      lines: [
        { say: 'Elements in the same group have the same number of valence electrons, which is why they behave alike.', show: ['step', 'pt.table', 'pt.row', 'pt.row-name', 'key'] },
        { say: 'Some groups have family names: the group one metals are the alkali metals, and group two the alkaline-earth metals.', show: ['pt.alkali', 'pt.earth'], focus: ['pt.alkali', 'pt.earth'] },
        { say: 'Group seventeen is the halogens, and group eighteen the noble gases.', show: ['pt.halogens', 'pt.noble'], focus: ['pt.halogens', 'pt.noble'] },
        { say: 'Helium is the exception. It is in group eighteen, but its single energy level is full with two electrons, so it has two valence electrons, not eight.', show: 'he', focus: 'pt.noble-He' },
      ],
    },
    {
      chapter: 'Two examples',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'two examples' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'How many valence electrons do calcium (group 2) and bromine (group 17) have?' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{calcium, group 2:} \\quad 2 \\text{ valence electrons}', '\\text{bromine, group 17:} \\quad 17 - 10 = 7 \\text{ valence electrons}'] },
      ],
      lines: [
        { say: 'How many valence electrons do calcium and bromine have?', show: ['step', 'q'] },
        { say: 'Calcium is in group two, so it has two.', show: 'm.0', focus: 'm.0' },
        { say: 'Bromine is in group seventeen, so it has seventeen minus ten, which is seven: the same as fluorine and chlorine above it.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Selenium is in group $16$ of the periodic table. How many valence electrons does an atom of selenium have?',
          choices: ['$16$', '$2$', '$8$', '$6$'],
          answer: 3,
          working: 'For groups 13 to 18, valence electrons $=$ group number $- 10 = 16 - 10 = 6$.',
        },
      ],
      lines: [
        { say: 'Your turn. Selenium is in group sixteen of the periodic table. How many valence electrons does an atom of selenium have? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, six. For groups thirteen to eighteen, the valence electrons are the group number minus ten, and sixteen minus ten is six. Choice A, sixteen, is the group number itself, not the number of valence electrons.', show: 'q.answer' },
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
            ['valence electrons', '→', 'outermost level', '→', 'bonding'],
            ['groups 1, 2', '→', 'group number'],
            ['groups 13–18', '→', 'group − 10', '·', 'He = 2'],
            ['same group', '→', { text: 'similar behaviour', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Valence electrons are the electrons in the outermost energy level, and they take part in bonding.', show: ['step', 'recap.0'] },
        { say: 'In groups one and two, the valence electrons equal the group number.', show: 'recap.1' },
        { say: 'In groups thirteen to eighteen, they are the group number minus ten. Helium has two.', show: 'recap.2' },
        { say: 'The same group means the same valence electrons, so similar behaviour.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the families',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the families', md: 'Same group, same valence electrons.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Na, K', '→', '1 valence e⁻', '·', 'F, Cl', '→', { text: '7 valence e⁻', on: true }]] },
      ],
      lines: [
        { say: 'Now back to our pairs. Sodium and potassium are in group one, so each has one valence electron to lose.', show: ['end', 'ans.0'] },
        { say: 'Fluorine and chlorine are in group seventeen, so each has seven and needs one more. The same valence electrons give the same behaviour. In part three, you will see how atoms gain or lose electrons to become ions. See you there!' },
      ],
    },
  ],
};

export default video;
