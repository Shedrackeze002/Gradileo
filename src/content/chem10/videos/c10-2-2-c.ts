import type { Explainer } from '@/video/script.ts';
import { isotopeMix } from './lib/c10-equations.ts';

const video: Explainer = {
  id: 'c10-2-2-c',
  lessonId: 'c10-2-2',
  title: 'Isotopes and Relative Atomic Mass, Part 3: Measured Masses and Abundances',
  style: 'paper',
  thumbnailTitle: 'Finding an Abundance',
  thumbnail: false,
  summary:
    'Precise calculations use the measured mass of each isotope: copper (69.2% at 62.93 and 30.8% at 64.93) has a relative atomic mass of 63.55. The percentages add up to 100. To work back from a relative atomic mass to an abundance, let x be one percentage and 100 − x the other, and solve: boron with a relative atomic mass of 10.8 is 20% boron-10.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Finding an abundance', md: 'Boron is 10.81, from boron-10 and boron-11.', question: 'What percentage is boron-10?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['B', '=', '10.81', '·', '¹⁰B', '·', '¹¹B']] },
      ],
      lines: [
        { say: 'The periodic table gives copper a relative atomic mass of sixty-three point five five, and that number comes from its isotopes, measured very precisely.', show: 'hook' },
        { say: 'Boron is ten point eight one, and it is made of boron-ten and boron-eleven.', show: 'x' },
        { say: 'This time we know the average and must work backwards. What percentage of boron atoms are boron-ten?', show: 'hook.question' },
        { say: 'By the end of this part, you will use measured masses, and work backwards from a relative atomic mass to an abundance.' },
      ],
    },
    {
      chapter: 'A sample of boron',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'a sample of boron' }, isotopeMix('bm', { name: 'boron-10', n: 5 }, { name: 'boron-11', n: 20 }, 'a sample of boron atoms')],
      lines: [
        { say: 'Here is a sample of boron atoms. Boron has two isotopes, boron ten and boron eleven.', caption: 'Here is a sample of boron atoms. Boron has two isotopes, boron-10 and boron-11.', show: ['step', 'bm', 'bm.labels', 'bm.key'] },
        { say: 'Only about one atom in five is boron ten. The rest are boron eleven.', caption: 'Only about one atom in five is boron-10. The rest are boron-11.' },
        { say: 'A mass spectrometer measures these proportions, and with the mass of each isotope they give boron a relative atomic mass of about ten point eight.', caption: 'A mass spectrometer measures these proportions, and with the mass of each isotope they give boron a relative atomic mass of about 10.8.' },
      ],
    },
    {
      chapter: 'Measured masses',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'measured masses' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Copper: $69.2\\%$ copper-63, relative mass $62.93$, and $30.8\\%$ copper-65, relative mass $64.93$. Find $A_r$ to the nearest hundredth.' },
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          lines: ['62.93 \\times 69.2 = 4354.756', '64.93 \\times 30.8 = 1999.844', 'A_r = \\dfrac{4354.756 + 1999.844}{100} = \\dfrac{6354.6}{100} = 63.546', 'A_r = 63.55'],
        },
      ],
      lines: [
        { show: 'step', say: 'More precise calculations use the measured mass of each isotope, which is very close to its mass number, but not exactly equal to it.' },
        { say: 'Copper is sixty-nine point two percent copper-63, with a mass of 62.93, and thirty point eight percent copper-65, with a mass of 64.93. Find its relative atomic mass to the nearest hundredth.', show: 'q' },
        { say: 'Multiply each mass by its percentage: 62.93 times 69.2 is 4,354.756, and 64.93 times 30.8 is 1,999.844.', show: ['m.0', 'm.1'], focus: ['m.0', 'm.1'] },
        { say: 'Add them and divide by one hundred: 63.546, which is 63.55 to the nearest hundredth. That is the value in the periodic table.', show: ['m.2', 'm.3'], focus: ['m.2', 'm.3'] },
      ],
    },
    {
      chapter: 'The percentages add up to 100',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the percentages add up to 100' },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'The percentages add up to 100', md: 'If a question gives one abundance and says "the rest" are the other isotope, subtract from $100$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{copper-65: } 100 - 69.2 = 30.8\\%'] },
      ],
      lines: [
        { say: 'If a question gives only one abundance, and says the rest are the other isotope, subtract from one hundred.', show: ['step', 'tip'] },
        { say: 'If 69.2 percent of copper atoms are copper-63, then one hundred minus 69.2, or 30.8 percent, are copper-65.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Finding an abundance',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'finding an abundance' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Boron has two isotopes, boron-10 and boron-11. A sample has $A_r = 10.8$. Taking each mass to be its mass number, find the percentage of boron-10 atoms.' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['\\text{boron-10: } x\\% \\qquad \\text{boron-11: } (100 - x)\\%', '\\dfrac{10x + 11(100 - x)}{100} = 10.8', '10x + 1100 - 11x = 1080', '1100 - x = 1080, \\quad \\text{so } x = 20'],
        },
      ],
      lines: [
        { show: 'step', say: 'You can also work backwards, from a relative atomic mass to the abundances.' },
        { say: 'Boron has two isotopes, boron-10 and boron-11. A sample has a relative atomic mass of 10.8. What percentage of the atoms are boron-10?', show: 'q' },
        { say: 'Use x for the percentage of boron-10. The rest, one hundred minus x percent, are boron-11.', show: 'm.0', focus: 'm.0' },
        { say: 'Write the weighted mean with x, and set it equal to 10.8.', show: 'm.1', focus: 'm.1' },
        { say: 'Multiply both sides by one hundred and expand: ten x, plus 1,100, minus eleven x, equals 1,080.', show: 'm.2', focus: 'm.2' },
        { say: 'That simplifies to 1,100 minus x equals 1,080, so x is twenty. Twenty percent of the atoms are boron-10, and eighty percent are boron-11.', show: 'm.3', focus: 'm.3' },
      ],
    },
    {
      chapter: 'Check with an estimate',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'check with an estimate' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\dfrac{10 \\times 20 + 11 \\times 80}{100} = \\dfrac{1080}{100} = 10.8 \\ \\good{\\checkmark}'] },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'Estimate first', md: '$10.8$ is much closer to $11$ than to $10$, so boron-11 must be the more common isotope.' },
      ],
      lines: [
        { say: 'Check: ten times twenty, plus eleven times eighty, is 1,080, and over one hundred that is 10.8.', show: ['step', 'm'] },
        { say: 'A quick estimate helps too. 10.8 is much closer to eleven than to ten, so boron-11 must be the more common isotope.', show: 'tip' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Gallium has two isotopes, gallium-69 and gallium-71. Take the mass of each isotope to be its mass number. A sample of gallium has a relative atomic mass of $69.8$. What percentage of the atoms are gallium-69?',
          choices: ['$40\\%$', '$60\\%$', '$80\\%$', '$20\\%$'],
          answer: 1,
          working: '$\\dfrac{69x + 71(100 - x)}{100} = 69.8$. Multiply by $100$: $69x + 7100 - 71x = 6980$, so $7100 - 2x = 6980$ and $x = 60$. Check: $\\dfrac{69 \\times 60 + 71 \\times 40}{100} = \\dfrac{6980}{100} = 69.8$.',
        },
      ],
      lines: [
        { say: 'Your turn. Gallium has two isotopes, gallium-69 and gallium-71. A sample has a relative atomic mass of 69.8. Taking each mass to be its mass number, what percentage of the atoms are gallium-69? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, sixty percent. Using x for the percentage of gallium-69, the equation simplifies to 7,100 minus two x equals 6,980, so x is sixty. Choice A, forty percent, is the share of gallium-71.', show: 'q.answer' },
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
            ['measured masses', '→', 'precise answers'],
            ['percentages', '=', '100', '→', 'subtract'],
            ['x', '·', '100 − x', '→', { text: 'solve', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Precise calculations use each isotope’s measured mass, which gives copper a relative atomic mass of 63.55.', show: ['step', 'recap.0'] },
        { say: 'The percentages add up to one hundred, so subtract to find a missing one.', show: 'recap.1' },
        { say: 'And to find an abundance, use x for one percentage and one hundred minus x for the other, and solve.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to boron',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to boron', md: 'Let x be the percentage of boron-10.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['10x + 11(100 − x)', '=', '1081'], ['x', '=', { text: '19%', on: true }]] },
      ],
      lines: [
        { say: 'Now back to boron. Let x be the percentage of boron-ten, so boron-eleven is one hundred minus x. Then ten x plus eleven times one hundred minus x equals one thousand and eighty-one.', show: ['end', 'ans.0'] },
        { say: 'That gives eleven hundred minus x equals one thousand and eighty-one, so x is nineteen. About nineteen percent of boron atoms are boron-ten, and the average sits close to eleven, as it should. That completes this lesson. Next, you will see how electrons are arranged in shells.', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
