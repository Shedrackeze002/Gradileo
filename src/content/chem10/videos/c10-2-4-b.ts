import type { Explainer } from '@/video/script.ts';
import { periodicTable } from '@/video/chem.ts';
import { figure } from '@/video/solids.ts';
import { alkaliInWater } from './lib/c10-particles.ts';

const table = figure(
  'pt',
  [
    periodicTable({
      upTo: 36,
      numbers: true,
      highlights: [
        { id: 'g1', cells: ['Li', 'Na', 'K'], tone: 'opp' },
        { id: 'g17', cells: ['F', 'Cl', 'Br'], tone: 'good' },
        { id: 'pair', cells: ['Na', 'Mg'], tone: 'adj' },
      ],
    }),
  ],
  500,
);

const P4 = ['K', 'Ca', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'];

const video: Explainer = {
  id: 'c10-2-4-b',
  lessonId: 'c10-2-4',
  title: 'The Periodic Table, Part 2: Why the Table Works',
  style: 'paper',
  thumbnailTitle: 'Why the Table Works',
  thumbnail: 'pt',
  summary:
    'Elements in the same group have the same number of outer electrons, so they have similar chemical properties: lithium, sodium and potassium all react with water. From period 4 onwards the transition metals, groups 3 to 12, fit between groups 2 and 13; to find a group in a long period, count on from group 1, so iron (26) is 7 places after potassium (19), in group 8.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Groups and outer electrons', md: 'Mendeleev knew nothing of protons or electrons.', question: 'Why did his columns still work?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Mendeleev', '→', 'similar properties', '→', 'one column']] },
      ],
      lines: [
        { say: 'Mendeleev put elements with similar properties in the same column.', show: 'hook' },
        { say: 'He did this long before anyone knew about protons or electrons.', show: 'x' },
        { say: 'So why did his columns work so well?', show: 'hook.question' },
        { say: 'By the end of this part, you will see the reason, and meet the longer periods with the transition metals.' },
      ],
    },
    {
      chapter: 'Same group, same outer electrons',
      layout: 'split',
      leftWidth: 640,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'same group, same outer electrons' }, table],
      right: [
        { kind: 'callout', id: 'key', tone: 'key', title: 'Why groups are alike', md: 'The same group means the same number of **outer electrons**, so similar chemical properties.' },
        { kind: 'bullets', id: 'b', items: ['Group 1: $1$ outer electron; all react with water.', 'Group 17: $7$ outer electrons; all react with sodium.'] },
      ],
      lines: [
        { say: 'Lesson two point three showed the reason. The elements in a period have the same number of occupied shells, and the elements in a group have the same number of outer electrons.', show: ['step', 'pt.table'] },
        { say: 'The outer electrons decide how an atom reacts. So elements in the same group have similar chemical properties.', show: 'key' },
        { say: 'Lithium, sodium and potassium, in group one, each have one outer electron, and all three react with water to give off hydrogen.', show: ['pt.g1', 'b.0'], focus: 'b.0' },
        { say: 'Fluorine, chlorine and bromine, in group seventeen, each have seven outer electrons, and all three react with sodium to make a white salt.', show: ['pt.g17', 'b.1'], focus: 'b.1' },
        { say: 'Neighbours across a period, such as sodium and magnesium, are much less alike.', show: 'pt.pair', focus: 'pt.pair' },
      ],
    },
    {
      chapter: 'Group one, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'group one, up close' }, alkaliInWater('g1')],
      lines: [
        { say: 'Let’s watch group one up close: small pieces of lithium, sodium and potassium, each in water.', show: ['step', 'g1', 'g1.labels', 'g1.thermo'] },
        { say: 'All three do the same thing. Where water meets the metal, hydrogen is set loose and bubbles away, and the metal dissolves.', play: 'g1.drop' },
        { say: 'Each has one outer electron, so each reacts in the same way. Only the speed changes down the group.' },
      ],
    },
    {
      chapter: 'Potassium and sodium',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'potassium and sodium' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Potassium has atomic number $19$. Which group and period? Which period 3 element behaves most like it?' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['19 \\text{ electrons: } \\text{2,8,8,1}', '4 \\text{ shells: period } 4 \\qquad 1 \\text{ outer electron: group } 1', '\\text{group 1, period 3: sodium, } \\text{2,8,1}'] },
      ],
      lines: [
        { say: 'Potassium has atomic number nineteen. In which group and period is it, and which element in period three behaves most like it?', show: ['step', 'q'] },
        { say: 'Its nineteen electrons are arranged two, eight, eight, one. Four shells puts it in period four, and one outer electron puts it in group one.', show: ['m.0', 'm.1'], focus: ['m.0', 'm.1'] },
        { say: 'The period three element in group one is sodium, two, eight, one, which also has one outer electron. So sodium behaves most like potassium.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'The long periods',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'the long periods' },
        { kind: 'text', id: 'lead', size: 'md', align: 'center', md: '**Period 4**, group by group, with the [[theta:transition metals]] in groups 3 to 12:' },
        {
          kind: 'table',
          id: 't',
          head: P4.map((_, i) => String(i + 1)),
          rows: [P4.map((s, i) => (i >= 2 && i <= 11 ? `[[theta:${s}]]` : s))],
        },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{iron: } 26 - 19 = 7 \\text{ places after potassium}', '\\text{group } 1 + 7 = 8'] },
      ],
      lines: [
        { say: 'From period four onwards, ten more groups, groups three to twelve, fit between group two and group thirteen. These are the transition metals, such as iron, copper and zinc.', show: ['step', 'lead', 't'] },
        { say: 'Period four begins with potassium, atomic number nineteen, in group one, and has one element in each of the eighteen groups.' },
        { say: 'Iron has atomic number twenty-six. In which group is it? Iron is twenty-six minus nineteen: seven places after potassium.', show: 'm.0', focus: 'm.0' },
        { say: 'So it is in group one plus seven: group eight, a transition metal.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Period $4$ begins with potassium, atomic number $19$, in group $1$, and has one element in each group from $1$ to $18$, in order of atomic number. In which group is zinc, atomic number $30$?',
          choices: ['Group $11$', 'Group $12$', 'Group $30$', 'Group $2$'],
          answer: 1,
          working: 'Zinc is $30 - 19 = 11$ places after potassium, so it is in group $1 + 11 = 12$, a transition metal.',
        },
      ],
      lines: [
        { say: 'Your turn. Period four begins with potassium, atomic number nineteen, in group one. In which group is zinc, atomic number thirty? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, group twelve. Zinc is thirty minus nineteen: eleven places after potassium, so it is in group one plus eleven, which is twelve. Choice A forgets that potassium itself is in group one.', show: 'q.answer' },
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
            ['same group', '→', 'same outer electrons', '→', 'similar'],
            ['transition metals', '→', 'groups 3–12'],
            ['long period', '→', { text: 'count on from group 1', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Elements in the same group have the same number of outer electrons, so they have similar chemical properties.', show: ['step', 'recap.0'] },
        { say: 'From period four onwards, the transition metals, groups three to twelve, fit between groups two and thirteen.', show: 'recap.1' },
        { say: 'To find a group in a long period, count on from group one at the start of the period.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to Mendeleev’s columns',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to Mendeleev’s columns', md: 'Each column shares an outer-shell pattern.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['similar properties', '←', { text: 'same outer electrons', on: true }]] },
      ],
      lines: [
        { say: 'Now back to Mendeleev’s columns. Chemical reactions happen at the outer shell, so elements with the same number of outer electrons react in similar ways.', show: ['end', 'ans.0'] },
        { say: 'By sorting elements by how they behaved, he had grouped them by outer electrons without knowing it. In part three, you will sort the elements into metals and non-metals. See you there!' },
      ],
    },
  ],
};

export default video;
