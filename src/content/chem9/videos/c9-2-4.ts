import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';

const video: Explainer = {
  id: 'c9-2-4',
  lessonId: 'c9-2-4',
  title: 'Relative Formula Mass',
  style: 'paper',
  thumbnail: 'mr',
  summary:
    'The relative formula mass of a compound is the sum of the relative atomic masses of every atom in its formula; a number after a bracket multiplies everything inside. The percentage by mass of an element is its share of the formula mass, times 100.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Relative formula mass', md: 'Water is H₂O.', question: 'What share of its mass is oxygen?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['H', '·', 'H', '·', 'O']] },
      ],
      lines: [
        { say: 'Atoms are far too small to weigh one at a time, but chemists can still compare their masses.', show: 'hook' },
        { say: 'A water molecule has two hydrogen atoms and one oxygen atom, so most of its atoms are hydrogen.', show: 'x' },
        { say: 'But does that mean most of its mass is hydrogen? What share of water’s mass is oxygen?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to work out the relative formula mass of a compound, and the percentage of its mass that comes from each element.' },
      ],
    },
    {
      chapter: 'Adding up the masses',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'adding up the masses' }, reaction('ma', { from: [{ t: 'C', label: 'C = 12' }, { t: 'O', n: 2, label: 'O = 16 each' }], to: [{ t: 'CO2', label: 'CO₂' }], foot: { after: 'Mr = 12 + 16 + 16 = 44' } })],
      lines: [
        { say: 'Here is a carbon atom, with a relative atomic mass of twelve, and two oxygen atoms, sixteen each.', show: ['step', 'ma'] },
        { say: 'Watch them join into one molecule of carbon dioxide. No atom is lost, so the molecule has all their mass: twelve plus sixteen plus sixteen, which is forty-four.', play: 'ma.go' },
        { say: 'That total is the relative formula mass: add up the relative atomic masses of every atom in the formula.' },
      ],
    },
    {
      chapter: 'Relative formula mass',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'relative formula mass' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Relative formula mass', md: 'The **sum** of the relative atomic masses, $A_r$, of **all the atoms** in the formula.' },
        {
          kind: 'math',
          id: 'mr',
          size: 'md',
          lines: [
            '\\ce{H2O}: \\; 2 \\times 1 + 16 = 18',
            '\\ce{CO2}: \\; 12 + 2 \\times 16 = 44',
            '\\ce{Ca(OH)2}: \\; 40 + 2 \\times 16 + 2 \\times 1 = 74',
          ],
        },
      ],
      lines: [
        { say: 'The relative atomic mass compares the mass of an element’s atoms. Carbon is twelve and hydrogen is one, so a carbon atom is about twelve times as heavy as a hydrogen atom.', show: ['step', 'def'] },
        { say: 'The relative formula mass of a compound is the sum of the relative atomic masses of all the atoms in its formula.' },
        { say: 'Water, H two O, has two hydrogen atoms at one each, and one oxygen at sixteen. Two plus sixteen is eighteen.', show: 'mr.0' },
        { say: 'Carbon dioxide has one carbon at twelve and two oxygens at sixteen each. Twelve plus thirty-two is forty-four. Be careful to count the oxygen twice.', show: 'mr.1' },
        { say: 'A number after a bracket multiplies everything inside. Calcium hydroxide has one calcium at forty, two oxygens and two hydrogens: forty plus thirty-two plus two is seventy-four.', show: 'mr.2' },
      ],
    },
    {
      chapter: 'Percentage by mass',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'percentage by mass' },
        { kind: 'math', id: 'pc', size: 'md', lines: ['\\%\\text{ by mass} = \\dfrac{A_r \\times \\text{number of atoms}}{M_r} \\times 100'] },
        { kind: 'math', id: 'o', size: 'md', lines: ['\\text{O in } \\ce{CO2}: \\; \\dfrac{32}{44} \\times 100 = 72.7\\%'] },
      ],
      lines: [
        { say: 'To find what percentage of a compound’s mass comes from one element, take the mass of that element in the formula, divide by the relative formula mass, and multiply by one hundred.', show: ['step', 'pc'] },
        { say: 'In carbon dioxide, the oxygen contributes thirty-two out of forty-four. Thirty-two divided by forty-four, times one hundred, is about seventy-two point seven percent.', show: 'o' },
        { say: 'This matters in real life. A farmer comparing fertilizers wants the one with the highest percentage of nitrogen.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Find $M_r$ of magnesium oxide, MgO. ($A_r$: Mg = 24, O = 16.)',
          choices: ['24', '16', '40', '56'],
          answer: 2,
          working: '$M_r = 24 + 16 = 40$.',
        },
      ],
      lines: [
        { say: 'Your turn. Magnesium is twenty-four and oxygen is sixteen. What is the relative formula mass of magnesium oxide, M g O? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. One magnesium and one oxygen: twenty-four plus sixteen is forty.', show: 'q.answer' },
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
            ['formula mass', '=', 'sum of every atom'],
            ['(…)₂', '→', 'multiplies inside'],
            ['% by mass', '=', { text: 'share × 100', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The relative formula mass is the sum of the relative atomic masses of every atom in the formula.', show: ['step', 'recap.0'] },
        { say: 'A number after a bracket multiplies everything inside it.', show: 'recap.1' },
        { say: 'And the percentage by mass is the element’s share of the formula mass, times one hundred.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to water',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to water', md: 'Oxygen is sixteen times heavier than hydrogen.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['2 × 1', '+', '16', '=', '18'], ['16 ÷ 18 × 100', '≈', { text: '89%', on: true }]] },
      ],
      lines: [
        { say: 'Now back to water. Each hydrogen has a relative atomic mass of one and oxygen has sixteen, so the formula mass is two plus sixteen, which is eighteen.', show: ['end', 'ans.0'] },
        { say: 'Oxygen’s share is sixteen out of eighteen, which is about eighty-nine percent. So although most of the atoms are hydrogen, almost all of the mass is oxygen. Next, you will see why mass is never lost in a reaction.', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
