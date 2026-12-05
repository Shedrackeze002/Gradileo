import type { Explainer } from '@/video/script.ts';
import { periodTwo } from '../../chem10/videos/lib/c10-atoms.ts';

// The atoms here are drawn by src/video/atoms.ts. Period two, lithium to neon, starts with no
// electrons; the clip fills each atom in turn, so each has one more proton and one more electron
// than the one before it, and the atomic number steps up by one along the period.
const period2 = periodTwo('p2');

const video: Explainer = {
  id: 'c8-2-1',
  lessonId: 'c8-2-1',
  title: 'Organizing the Elements',
  style: 'paper',
  thumbnail: 'periods',
  summary:
    'The periodic table lists the elements in order of atomic number. Periods are rows and groups are columns, and elements in the same group have similar properties. In 1869 Mendeleev grouped similar elements, left gaps for elements not yet found, and predicted their properties; germanium matched his predictions.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The periodic table', md: 'In 1869, gallium had never been seen.', question: 'How did Mendeleev predict its properties?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['1869', '→', 'a gap in the table', '→', '?']] },
      ],
      lines: [
        { say: 'With one hundred and eighteen elements to keep track of, chemists need a way to organize them.', show: 'hook' },
        { say: 'When Dmitri Mendeleev built his table in eighteen sixty-nine, some elements had never been found, gallium among them.', show: 'x' },
        { say: 'Yet he described gallium before anyone had seen it. How did he do it?', show: 'hook.question' },
        { say: 'By the end of this video, you will know how the periodic table is laid out, and how it was first built.' },
      ],
    },
    {
      chapter: 'Groups and periods',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'groups and periods' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Periodic table', md: 'The elements in order of **atomic number**. A **period** is a row; a **group** is a column. Elements in a group have **similar properties**.' },
        {
          kind: 'table',
          id: 'periods',
          head: ['Period', 'Atomic numbers', 'Elements'],
          rows: [
            ['1', '1 to 2', 'hydrogen, helium'],
            ['2', '3 to 10', 'lithium to neon'],
            ['3', '11 to 18', 'sodium to argon'],
          ],
        },
      ],
      lines: [
        { say: 'The periodic table lists the elements in order of their atomic number, the number of protons in each atom, starting with hydrogen at number one.', show: ['step', 'def'] },
        { say: 'A horizontal row is called a period. A vertical column is called a group, and the groups are numbered one to eighteen from left to right. Elements in the same group have similar chemical properties.' },
        { say: 'Period one holds just hydrogen and helium. Period two runs from lithium, number three, to neon, number ten, and period three from sodium, number eleven, to argon, number eighteen.', show: 'periods' },
        { say: 'In periods two and three there are only eight elements, in groups one and two, then thirteen to eighteen. The gap in between fills up from period four, with metals such as iron and copper.' },
      ],
    },
    {
      chapter: 'Period two, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'period two, up close' }, period2],
      lines: [
        { say: 'Here is period two, up close: eight atoms, from lithium to neon. Each nucleus has a few more protons than the last.', show: ['step', 'p2', 'p2.labels'] },
        { say: 'Watch the electrons arrive. Lithium has three, beryllium four, boron five, and so on along the row, until neon has ten.', play: 'p2.fill' },
        { say: 'So each element has exactly one more proton than the one before it. Its atomic number goes up by one at every step along a period.', show: 'p2.arrangement' },
      ],
    },
    {
      chapter: 'Mendeleev’s table',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'Mendeleev’s table' },
        { kind: 'callout', id: 'men', tone: 'key', title: 'Dmitri Mendeleev, 1869', md: 'Put similar elements in the same column, left **gaps** for elements not yet found, and **predicted** their properties.' },
      ],
      lines: [
        { say: 'In eighteen sixty-nine, the Russian chemist Dmitri Mendeleev arranged the sixty-three elements then known, so that elements with similar properties sat in the same column.', show: ['step', 'men'] },
        { say: 'Where no known element fitted, he left a gap, and predicted that a new element would be found to fill it. He even predicted its properties.' },
        { say: 'He predicted an element below silicon. In eighteen eighty-six, germanium was discovered, and its properties matched his predictions closely. Correct predictions like this convinced scientists that his pattern was real.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'In which period and group is the element with atomic number 12?',
          choices: ['period 3, group 2', 'period 2, group 3', 'period 3, group 12', 'period 2, group 12'],
          answer: 0,
          working: '12 is between 11 and 18, so it is in period 3. Period 3 starts at 11 in group 1, so 12 is in group 2. It is magnesium.',
        },
      ],
      lines: [
        { say: 'Your turn. In which period and group is the element with atomic number twelve? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. Twelve is between eleven and eighteen, so it is in period three. Period three starts at eleven in group one, so twelve is in group two. It is magnesium.', show: 'q.answer' },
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
            ['periods', '→', 'rows', '·', 'groups', '→', 'columns'],
            ['same group', '→', 'similar properties'],
            ['gaps', '→', { text: 'correct predictions', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The periodic table lists the elements in order of atomic number.', show: ['step', 'recap.0'] },
        { say: 'Periods are rows, and groups are columns.', show: 'recap.1' },
        { say: 'Elements in the same group have similar properties.', show: 'recap.2' },
        { say: 'And Mendeleev left gaps for undiscovered elements, then correctly predicted their properties.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the gap',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the gap', md: 'Elements in a group are alike.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['gap below aluminium', '→', 'like aluminium', '→', { text: 'gallium', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the gap. Mendeleev left a space in his table where an element should be, below aluminium.', show: ['end', 'ans.0'] },
        { say: 'Because elements in a group are alike, he predicted the missing one would behave like aluminium, and he estimated its density. When gallium was found a few years later, it matched. Next, you will meet metals and non-metals.' },
      ],
    },
  ],
};

export default video;
