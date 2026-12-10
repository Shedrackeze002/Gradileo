import type { Explainer } from '@/video/script.ts';
import { periodicTable } from '@/video/chem.ts';
import { figure } from '@/video/solids.ts';
import { periodTwo } from './lib/c10-atoms.ts';

// The main groups of periods 1 to 4, with their atomic numbers.
const table = () =>
  figure(
    'pt',
    [
      periodicTable({
        upTo: 36,
        numbers: true,
        highlights: [
          { id: 'g17', cells: ['F', 'Cl', 'Br'], tone: 'opp' },
          { id: 'p4', cells: ['K', 'Ca', 'Ga', 'Ge', 'As', 'Se', 'Br', 'Kr'], tone: 'adj' },
          { id: 'br', cells: ['Br'], tone: 'opp' },
          { id: 'p', cells: ['P'], tone: 'good' },
          { id: 'ca', cells: ['Ca'], tone: 'adj' },
        ],
      }),
    ],
    500,
  );

const video: Explainer = {
  id: 'c10-2-4',
  lessonId: 'c10-2-4',
  title: 'The Periodic Table, Part 1: Groups and Periods',
  style: 'paper',
  thumbnailTitle: 'Groups and Periods',
  thumbnail: 'pt',
  summary:
    'The periodic table lists the elements in order of atomic number. A group is a column, numbered 1 to 18, and a period is a row, numbered 1 to 7: bromine is in group 17 and period 4, and phosphorus in group 15, period 3.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The periodic table', md: 'In 1869 Mendeleev left gaps in his table.', question: 'How did he know something was missing?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['1869', '·', 'cards', '·', 'gaps']] },
      ],
      lines: [
        { say: 'In eighteen sixty-nine, the chemist Dmitri Mendeleev wrote the known elements on cards, and laid them out in rows, with similar elements under one another.', show: 'hook' },
        { say: 'Where the pattern did not fit, he left gaps.', show: 'x' },
        { say: 'Years later, elements were found to fill them, among them germanium. So how did he know something was missing?', show: 'hook.question' },
        { say: 'By the end of this part, you will know how the periodic table is laid out, and how to read an element’s group and period.' },
      ],
    },
    {
      chapter: 'Groups and periods',
      layout: 'split',
      leftWidth: 640,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'groups and periods' }, table()],
      right: [
        { kind: 'callout', id: 'g', tone: 'definition', title: 'Group', md: 'A vertical **column**, numbered from $1$ on the left to $18$ on the right.' },
        { kind: 'callout', id: 'p', tone: 'definition', title: 'Period', md: 'A horizontal **row**, numbered from $1$ at the top to $7$ at the bottom.' },
      ],
      lines: [
        { say: 'The modern periodic table lists the elements in order of atomic number: hydrogen is one, helium is two, and so on.', show: ['step', 'pt.table'] },
        { say: 'The order runs across each row from left to right, then on to the start of the next row, like the words on a page.' },
        { say: 'A group is a vertical column. The groups are numbered from one on the left to eighteen on the right.', show: ['g', 'pt.g17'] },
        { say: 'A period is a horizontal row, numbered from one at the top to seven at the bottom. This table shows only the main groups of the first four periods.', show: ['p', 'pt.p4'] },
      ],
    },
    {
      chapter: 'Across a period, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'across a period, up close' }, periodTwo('p2')],
      lines: [
        { say: 'Here is period two, up close: eight atoms, from lithium, atomic number three, to neon, atomic number ten.', show: ['step', 'p2', 'p2.labels'] },
        { say: 'Watch their electrons arrive. Each atom along the row has one more proton, and so one more electron, than the one before it.', play: 'p2.fill', show: 'p2.arrangement' },
        { say: 'That is the order of the table: across a period, the atomic number goes up by one at every step.' },
      ],
    },
    {
      chapter: 'Reading the table',
      layout: 'split',
      leftWidth: 640,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'reading the table' }, table()],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['Bromine, $\\ce{Br}$: group $17$, period $4$', 'Phosphorus, $\\ce{P}$: group $15$, period $3$', 'Group $2$, period $4$: calcium, $\\ce{Ca}$'],
        },
      ],
      lines: [
        { say: 'To find an element’s group, read the number at the top of its column. To find its period, read the number at the start of its row.', show: ['step', 'pt.table'] },
        { say: 'Bromine is in group seventeen and period four.', show: ['pt.br', 'b.0'], focus: 'b.0' },
        { say: 'Phosphorus is in the column headed fifteen, and the row for period three: group fifteen, period three.', show: ['pt.p', 'b.1'], focus: 'b.1' },
        { say: 'Which element is in group two, period four? Go down the column for group two to the row for period four: calcium.', show: ['pt.ca', 'b.2'], focus: 'b.2' },
      ],
    },
    {
      chapter: 'Groups go down, periods go across',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'groups go down, periods go across' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Groups go down, periods go across', md: 'A **period** runs across like a line of writing; a **group** goes down like a column. Sodium is in group $1$, period $3$: the first column and the third row.' },
      ],
      lines: [
        { say: 'It is easy to mix the two up. A period runs across the page like a line of writing, while a group goes down like a column.', show: ['step', 'oops'] },
        { say: 'Sodium is in group one and period three: the first column and the third row. Swap the numbers and you would look in group three, period one, where there is no element at all.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'An element is in the same period as sodium (group $1$, period $3$) and in the same group as fluorine (group $17$, period $2$). Which element is it?',
          choices: ['Chlorine', 'Lithium', 'Argon', 'Sulfur'],
          answer: 0,
          working: 'The same period as sodium is period $3$, and the same group as fluorine is group $17$. Group $17$, period $3$ is chlorine.',
        },
      ],
      lines: [
        { say: 'Your turn. An element is in the same period as sodium, and in the same group as fluorine. The screen shows where those two are. Which element is it? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, chlorine. The same period as sodium is period three, and the same group as fluorine is group seventeen. Group seventeen, period three is chlorine. Choice B, lithium, takes the group and the period the wrong way round.', show: 'q.answer' },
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
            ['order', '→', 'atomic number'],
            ['group', '→', 'column 1–18', '·', 'period', '→', 'row 1–7'],
            ['group', '→', 'top', '·', 'period', '→', { text: 'start of the row', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The periodic table lists the elements in order of atomic number.', show: ['step', 'recap.0'] },
        { say: 'A group is a column, numbered one to eighteen, and a period is a row, numbered one to seven.', show: 'recap.1' },
        { say: 'Read the group at the top of the column, and the period at the start of the row.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the gaps',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the gaps', md: 'The pattern of properties had holes in it.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['gap', '→', 'predicted', '→', { text: 'germanium, 1886', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the gaps. Mendeleev trusted the pattern. When the next known element did not match the column below, he left a space for one that had not been found.', show: ['end', 'ans.0'] },
        { say: 'He even predicted the missing element’s properties, and when germanium was discovered in eighteen eighty-six, it matched them closely. In part two, you will see why elements in a group are alike. See you there!' },
      ],
    },
  ],
};

export default video;
