import type { AtomsEl, Explainer } from '@/video/script.ts';
import { periodicTable } from '@/video/chem.ts';
import { figure } from '@/video/solids.ts';

// Lithium, sodium and potassium (src/video/atoms.ts): their electrons arrive in the clip `fill`,
// one more shell each time, and each ends with one outer electron.
const group1: AtomsEl = {
  kind: 'atoms',
  id: 'g1',
  span: [22, 8],
  atoms: [
    { id: 'li', symbol: 'Li', protons: 3, electrons: 0, at: [3, 4], tone: 'opp', name: 'lithium' },
    { id: 'na', symbol: 'Na', protons: 11, electrons: 0, at: [10, 4], tone: 'opp', name: 'sodium' },
    { id: 'k', symbol: 'K', protons: 19, electrons: 0, at: [18, 4], tone: 'opp', name: 'potassium' },
  ],
  clips: { fill: { phases: [{ dur: 0.3 }, { dur: 6.5, fill: { li: 3, na: 11, k: 19 } }, { dur: 0.5 }] } },
  poster: 'fill',
  height: 440,
};

const table = figure(
  'pt',
  [
    periodicTable({
      highlights: [
        { id: 'g1', cells: ['Li', 'Na', 'K'], tone: 'opp' },
        { id: 'p3', cells: ['Na', 'Mg', 'Al', 'Si', 'P', 'S', 'Cl', 'Ar'], tone: 'adj' },
      ],
    }),
  ],
  380,
);

const video: Explainer = {
  id: 'c10-2-3-c',
  lessonId: 'c10-2-3',
  title: 'Electron Shells, Part 3: Outer Electrons, Groups and Periods',
  style: 'paper',
  thumbnailTitle: 'Outer Electrons',
  thumbnail: 'g1',
  summary:
    'The outer (valence) electrons are those in the outermost shell, the last number of the electron arrangement. The number of occupied shells is the period; the number of outer electrons gives the group (the same number for groups 1 and 2, and 10 more for groups 13 to 18). Sulfur, 2,8,6, is in group 16, period 3.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Outer electrons', md: 'Lithium, sodium and potassium all fizz in water.', question: 'Why do they react the same way?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Li', '·', 'Na', '·', 'K', '→', 'fizz']] },
      ],
      lines: [
        { say: 'Lithium, sodium and potassium all react with water in the same way, fizzing and giving off hydrogen.', show: 'hook' },
        { say: 'Their atoms have very different numbers of electrons: three, eleven and nineteen.', show: 'x' },
        { say: 'So why do they react the same way?', show: 'hook.question' },
        { say: 'By the end of this part, you will know what outer electrons are, and how an electron arrangement tells you an element’s group and period.' },
      ],
    },
    {
      chapter: 'Outer electrons',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'outer electrons' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Outer electrons', md: 'The electrons in the outermost occupied shell, also called **valence electrons**: the last number in the electron arrangement.' },
        group1,
      ],
      lines: [
        { say: 'The outer electrons, also called valence electrons, are the electrons in the outermost occupied shell: the last number in the arrangement. They are the ones that meet other atoms when atoms react.', show: ['step', 'def'] },
        { say: 'Lithium is two, one. Sodium is two, eight, one. Potassium is two, eight, eight, one. Watch their electrons fill the shells.', show: ['g1', 'g1.labels', 'g1.arrangement'], play: 'g1.fill' },
        { say: 'Each one has one outer electron. Elements in the same group have the same number of outer electrons, and that is why they behave alike.', focus: 'g1' },
      ],
    },
    {
      chapter: 'Groups and periods',
      layout: 'split',
      leftWidth: 640,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'groups and periods' },
        table,
        {
          kind: 'table',
          id: 't',
          head: ['Group', '1', '2', '13', '14', '15', '16', '17', '18'],
          rows: [['Outer electrons', '1', '2', '3', '4', '5', '6', '7', '8']],
        },
      ],
      right: [{ kind: 'bullets', id: 'b', items: ['**period** = number of occupied shells', 'groups **1** and **2**: group = outer electrons', 'groups **13** to **18**: group = outer electrons **+ 10**'] }],
      lines: [
        { say: 'Down a group, every element has the same number of outer electrons.', show: ['step', 'pt.table', 'pt.g1'] },
        { say: 'Across a period, every element has the same number of occupied shells: all the elements in period three have three shells.', show: 'pt.p3' },
        { say: 'So the period number is the number of occupied shells.', show: 'b.0', focus: 'b.0' },
        { say: 'In groups one and two, the group number is the number of outer electrons.', show: 'b.1', focus: 'b.1' },
        { say: 'In groups thirteen to eighteen, it is the number of outer electrons plus ten.', show: ['b.2', 't'], focus: 'b.2' },
        { say: 'Helium, with two outer electrons, sits in group eighteen with the other elements whose outer shells are full.', focus: 't' },
      ],
    },
    {
      chapter: 'Sulfur and fluorine',
      layout: 'split',
      leftWidth: 544,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'sulfur and fluorine' },
        { kind: 'text', id: 'q1', size: 'md', md: '**Sulfur**, atomic number $16$. Which group and period?' },
        { kind: 'math', id: 'a', size: 'md', align: 'left', lines: ['16 \\text{ electrons: } \\text{2,8,6}', '3 \\text{ shells: period } 3', '\\text{group } 6 + 10 = 16'] },
      ],
      right: [
        { kind: 'text', id: 'q2', size: 'md', md: 'Group $17$, period $2$. Which element?' },
        { kind: 'math', id: 'b', size: 'md', align: 'left', lines: ['17 - 10 = 7 \\text{ outer electrons}', '2 \\text{ shells: } \\text{2,7}', '2 + 7 = 9 \\text{ electrons: fluorine}'] },
      ],
      lines: [
        { say: 'Sulfur has atomic number sixteen. In which group and period is it? Its sixteen electrons are arranged two, eight, six.', show: ['step', 'q1', 'a.0'], focus: 'a.0' },
        { say: 'Three occupied shells puts it in period three. Six outer electrons puts it in group six plus ten: group sixteen.', show: ['a.1', 'a.2'], focus: ['a.1', 'a.2'] },
        { say: 'Now backwards. One of the first twenty elements is in group seventeen and period two. Group seventeen means seventeen minus ten: seven outer electrons.', show: ['q2', 'b.0'], focus: 'b.0' },
        { say: 'Period two means two shells, with the inner one full. So the arrangement is two, seven: nine electrons. Atomic number nine is fluorine.', show: ['b.1', 'b.2'], focus: ['b.1', 'b.2'] },
      ],
    },
    {
      chapter: 'The last number, not the total',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'the last number, not the total' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Outer electrons are the last number', md: 'Aluminium, 2,8,3, has $13$ electrons in all but only **3** outer electrons. It has **3** shells: one for each number in the arrangement.' },
      ],
      lines: [
        { say: 'Watch out. Aluminium, two, eight, three, has thirteen electrons in all, but only three outer electrons.', show: ['step', 'oops'] },
        { say: 'And the number of shells is how many numbers the arrangement has, three for aluminium, not the largest number in it.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'An atom has the electron arrangement 2,6. In which group and which period of the periodic table is it? (Groups are numbered $1$ to $18$.)',
          choices: ['Group $6$, period $2$', 'Group $16$, period $6$', 'Group $2$, period $16$', 'Group $16$, period $2$'],
          answer: 3,
          working: 'Two shells: period $2$. Six outer electrons: group $6 + 10 = 16$.',
        },
      ],
      lines: [
        { say: 'Your turn. An atom has the electron arrangement two, six. In which group and which period is it? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D: group sixteen, period two. Two numbers means two shells, so period two. Six outer electrons gives group six plus ten, which is sixteen. Choice A forgets to add ten.', show: 'q.answer' },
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
            ['outer electrons', '=', 'last number'],
            ['shells', '=', 'period'],
            ['outer electrons', '→', 'group', '·', '+10 for 13–18'],
            ['same group', '→', { text: 'behave alike', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The outer electrons are the last number of the arrangement.', show: ['step', 'recap.0'] },
        { say: 'The number of occupied shells is the period.', show: 'recap.1' },
        { say: 'The outer electrons give the group: the same number for groups one and two, and ten more for groups thirteen to eighteen.', show: 'recap.2' },
        { say: 'And elements in the same group have the same number of outer electrons, so they behave alike.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the three metals',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the three metals', md: 'Each has one outer electron.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['2,1', '·', '2,8,1', '·', '2,8,8,1', '→', { text: 'one outer electron', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the three metals. Lithium is two, one; sodium is two, eight, one; and potassium is two, eight, eight, one.', show: ['end', 'ans.0'] },
        { say: 'The last number is one every time. Each has a single outer electron, so they are all in group one, and they behave alike. That completes this lesson. Next, you will explore the whole periodic table.' },
      ],
    },
  ],
};

export default video;
