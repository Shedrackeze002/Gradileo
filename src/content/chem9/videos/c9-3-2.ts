import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';

const video: Explainer = {
  id: 'c9-3-2',
  lessonId: 'c9-3-2',
  title: 'Balancing Equations',
  style: 'paper',
  thumbnail: 'ch4',
  summary:
    'A symbol equation uses formulas, and coefficients count whole molecules. It is balanced when each kind of atom appears the same number of times on both sides, which shows conservation of mass. Balance by changing coefficients only, never the formulas.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Balancing equations', md: 'H₂ + O₂ → H₂O', question: 'Why is this equation not finished?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['H₂', '+', 'O₂', '→', 'H₂O']] },
      ],
      lines: [
        { say: 'A word equation names the substances in a reaction. A symbol equation goes further, with formulas and numbers.', show: 'hook' },
        { say: 'Here is hydrogen burning: H two plus O two gives H two O.', show: 'x' },
        { say: 'It has the right formulas, but a chemist would say it is not finished. Why?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to count atoms on both sides, and balance an equation.' },
      ],
    },
    {
      chapter: 'Hydrogen burning, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'hydrogen burning, up close' }, reaction('hb', { from: [{ t: 'H2', n: 2 }, { t: 'O2' }], to: [{ t: 'H2O', n: 2 }], counts: true })],
      lines: [
        { say: 'Here are two hydrogen molecules and one oxygen molecule, with the atoms counted underneath.', show: ['step', 'hb'] },
        { say: 'Watch the bonds break and the atoms join up as water. Every atom on the left ends up on the right.', play: 'hb.go' },
        { say: 'Four hydrogen atoms and two oxygen atoms before, and the same after. That is what a balanced equation shows: two H two plus O two gives two H two O.', caption: 'Four hydrogen atoms and two oxygen atoms before, and the same after. That is what a balanced equation shows: 2H₂ + O₂ → 2H₂O.' },
      ],
    },
    {
      chapter: 'Counting atoms',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'counting atoms' },
        { kind: 'math', id: 'h2', size: 'lg', lines: ['\\ce{2H2 + O2 -> 2H2O}'] },
        {
          kind: 'table',
          id: 'count',
          head: ['Atom', 'Left', 'Right'],
          rows: [
            ['H', '2 × 2 = 4', '2 × 2 = 4'],
            ['O', '2', '2 × 1 = 2'],
          ],
        },
      ],
      lines: [
        { say: 'Here is hydrogen burning in oxygen to make water. The big number in front of a formula is a coefficient. It counts whole molecules.', show: ['step', 'h2'] },
        { say: 'To count the atoms, multiply the coefficient by the small number after each symbol. Hydrogen: two times two is four on the left, and two times two is four on the right.', show: ['count', 'count.0'], focus: 'count.0' },
        { say: 'Oxygen: two on the left, and two times one is two on the right. Every count matches, so the equation is balanced.', show: 'count.1', focus: 'count.1' },
      ],
    },
    {
      chapter: 'Balancing',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'balancing' },
        {
          kind: 'math',
          id: 'ch4',
          size: 'md',
          lines: ['\\ce{CH4 + O2 -> CO2 + H2O}', '\\ce{CH4 + O2 -> CO2 + 2H2O}', '\\ce{CH4 + 2O2 -> CO2 + 2H2O}'],
        },
        { kind: 'callout', id: 'never', tone: 'mistake', title: 'Never change the formulas', md: 'Changing $\\ce{H2O}$ to $\\ce{H2O2}$ makes hydrogen peroxide, a different substance. Change only the **coefficients**.' },
      ],
      lines: [
        { say: 'Let’s balance methane burning. First, write the correct formulas, and count each kind of atom.', show: ['step', 'ch4.0'] },
        { say: 'Carbon is one on each side, so it is balanced. Hydrogen is four on the left but only two on the right, so put a two in front of the water.', show: 'ch4.1' },
        { say: 'Now count oxygen on the right: two in carbon dioxide, plus two in the water, makes four. So put a two in front of the oxygen on the left.', show: 'ch4.2' },
        { say: 'Check every element again. Carbon one and one, hydrogen four and four, oxygen four and four. It is balanced.' },
        { say: 'Never change the small numbers in a formula. Changing H two O into H two O two would balance the oxygen, but it would make a completely different substance.', show: 'never' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which is the balanced equation for magnesium burning: $\\ce{Mg + O2 -> MgO}$?',
          choices: ['$\\ce{Mg + O2 -> MgO2}$', '$\\ce{Mg + O2 -> 2MgO}$', '$\\ce{Mg + O -> MgO}$', '$\\ce{2Mg + O2 -> 2MgO}$'],
          answer: 3,
          working: 'Put 2 in front of MgO to balance oxygen, then 2 in front of Mg to balance magnesium.',
        },
      ],
      lines: [
        { say: 'Your turn. Which is the balanced equation for magnesium burning in oxygen? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. A two in front of M g O balances the oxygen, and then a two in front of M g balances the magnesium. The other options change the formulas, or leave it unbalanced.', show: 'q.answer' },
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
            ['coefficients', '→', 'whole molecules'],
            ['each atom', '→', 'same on both sides'],
            ['change coefficients', '·', { text: 'never formulas', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a symbol equation, coefficients count whole molecules.', show: ['step', 'recap.0'] },
        { say: 'An equation is balanced when each kind of atom appears the same number of times on both sides, which shows conservation of mass.', show: 'recap.1' },
        { say: 'And you balance by changing the coefficients only, never the formulas.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to hydrogen',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to hydrogen', md: 'Two oxygen atoms in, one out.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['2H₂', '+', 'O₂', '→', { text: '2H₂O', on: true }]] },
      ],
      lines: [
        { say: 'Now back to hydrogen. On the left there are two oxygen atoms, but on the right only one, and atoms can never vanish.', show: ['end', 'ans.0'] },
        { say: 'Put a two in front of the water to get both oxygens, then a two in front of the hydrogen to match its four hydrogen atoms. Two H two plus O two gives two H two O, and now it balances. Next, you will sort reactions into types.' },
      ],
    },
  ],
};

export default video;
