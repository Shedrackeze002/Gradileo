import type { Explainer } from '@/video/script.ts';
import { diffusion } from '../../chem10/videos/lib/c10-particles.ts';

const video: Explainer = {
  id: 'cx-10-2',
  lessonId: 'cx-10-2',
  title: 'Entropy and Gibbs Free Energy',
  style: 'paper',
  thumbnail: false,
  summary:
    'Entropy measures the number of ways particles and their energy can be arranged; gases have far more than solids. The entropy change is the total for the products minus the total for the reactants. A reaction is feasible when the Gibbs free-energy change, ΔG = ΔH − TΔS, is zero or negative, with ΔS in kJ, and it becomes feasible at the temperature T = ΔH ÷ ΔS.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Entropy and feasibility', md: 'Ice melts on a warm day.', question: 'Why, if melting takes in energy?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['ice', '→', 'water', '·', 'ΔH > 0', '?']] },
      ],
      lines: [
        { say: 'Ice melts on a warm day, even though melting takes in energy.', show: 'hook' },
        { say: 'Enthalpy alone cannot explain it.', show: 'x' },
        { say: 'What else decides whether a change happens?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will calculate entropy changes, and combine them with enthalpy.' },
      ],
    },
    {
      chapter: 'Spreading out by itself',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'spreading out by itself' }, diffusion('df', 420)],
      lines: [
        { say: 'Here are two gases and two liquids, each pair kept apart by a wall.', show: ['step', 'df', 'df.labels'] },
        { say: 'Watch the walls lift. Nobody stirs them, but the particles spread out and mix by themselves, and they never unmix.', play: 'df.lift' },
        { say: 'There are far more ways for the particles to be arranged when they are mixed than when they are separated. That number of ways is what entropy measures, and it tends to increase.' },
      ],
    },
    {
      chapter: 'Entropy',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'entropy' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Entropy, S', md: 'A measure of the number of ways that particles and their energy can be arranged. Units: J K⁻¹ mol⁻¹.' },
        { kind: 'bullets', id: 'b', items: ['Gas > liquid > solid', 'Entropy rises when more moles of gas form'] },
      ],
      lines: [
        { say: 'Entropy measures the number of ways that particles and their energy can be arranged.', show: ['step', 'def'] },
        { say: 'Gases have far more entropy than liquids, and liquids more than solids.', show: 'b.0' },
        { say: 'So entropy rises when a solid melts, when a liquid boils, or when a reaction makes more moles of gas than it uses.', show: 'b.1' },
      ],
    },
    {
      chapter: 'Calculating ΔS',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'calculating ΔS' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\Delta S = \\Sigma S(\\text{products}) - \\Sigma S(\\text{reactants})', '\\ce{N2 + 3H2 -> 2NH3}', '\\Delta S = 2(193) - [192 + 3(131)] = -199\\ \\text{J K}^{-1}\\text{ mol}^{-1}'] }],
      lines: [
        { say: 'The entropy change is the total entropy of the products, minus the total for the reactants.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'In the Haber process, four moles of gas become two.', show: 'm.1', focus: 'm.1' },
        { say: 'Two times one hundred ninety-three, minus the reactants’ five hundred eighty-five, gives minus one hundred ninety-nine. Negative, as we expected.', caption: '2 × 193, minus the reactants’ 585, gives −199 J K⁻¹ mol⁻¹. Negative, as we expected.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Feasibility',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'feasibility' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\Delta G = \\Delta H - T\\Delta S', '\\text{feasible when } \\Delta G \\le 0', 'T = \\dfrac{\\Delta H}{\\Delta S} = \\dfrac{178}{0.161} = 1105.6\\ \\text{K}'] }],
      lines: [
        { say: 'Enthalpy and entropy are combined in the Gibbs free-energy change. Delta G equals delta H, minus T times delta S.', caption: 'Enthalpy and entropy are combined in the Gibbs free-energy change: ΔG = ΔH − TΔS.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'A reaction is feasible when delta G is zero or negative.', caption: 'A reaction is feasible when ΔG is zero or negative.', show: 'm.1', focus: 'm.1' },
        { say: 'Calcium carbonate decomposes with delta H of plus one hundred seventy-eight and delta S of plus one hundred sixty-one joules. Divide, with delta S in kilojoules, and it becomes feasible above about eleven hundred six kelvin.', caption: 'Calcium carbonate decomposes with ΔH = +178 kJ mol⁻¹ and ΔS = +161 J K⁻¹ mol⁻¹. Divide, with ΔS in kJ, and it becomes feasible above about 1106 K.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Convert the entropy units', md: 'Divide $\\Delta S$ by 1000 to get kJ K⁻¹ mol⁻¹ before using it with $\\Delta H$ in kJ mol⁻¹.' }],
      lines: [{ say: 'A common mistake is to forget to convert delta S into kilojoules. Divide it by one thousand, or your answer is a thousand times too big. And remember, feasible does not mean fast.', caption: 'A common mistake is to forget to convert ΔS into kilojoules. Divide it by 1000, or your answer is a thousand times too big. And remember, feasible does not mean fast.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A reaction has $\\Delta H = -50$ kJ mol⁻¹ and $\\Delta S = -100$ J K⁻¹ mol⁻¹. What is $\\Delta G$ at 300 K?',
          choices: ['+29 950 kJ mol⁻¹', '−80 kJ mol⁻¹', '+50 kJ mol⁻¹', '−20 kJ mol⁻¹'],
          answer: 3,
          working: '$\\Delta G = -50 - 300 \\times (-0.100) = -50 + 30 = -20$ kJ mol⁻¹, so it is feasible.',
        },
      ],
      lines: [
        { say: 'Your turn. A reaction has delta H of minus fifty kilojoules per mole, and delta S of minus one hundred joules per kelvin per mole. What is delta G at three hundred kelvin? Pause the video and try it.', caption: 'Your turn. A reaction has ΔH = −50 kJ mol⁻¹ and ΔS = −100 J K⁻¹ mol⁻¹. What is ΔG at 300 K? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, minus twenty. Delta S is minus zero point one kilojoules, so T delta S is minus thirty, and minus fifty minus minus thirty is minus twenty.', caption: 'The answer is D, −20. ΔS is −0.100 kJ, so TΔS is −30, and −50 − (−30) = −20 kJ mol⁻¹.', show: 'q.answer' },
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
            ['entropy', '=', 'ways to arrange'],
            ['ΔS', '=', 'products − reactants'],
            ['ΔG', '=', 'ΔH − TΔS', '·', 'feasible if ≤ 0'],
            ['ΔG = 0', '→', { text: 'T = ΔH ÷ ΔS', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Entropy measures the number of ways to arrange particles and their energy.', show: ['step', 'recap.0'] },
        { say: 'The entropy change is the products minus the reactants.', show: 'recap.1' },
        { say: 'Delta G equals delta H minus T delta S, and a reaction is feasible when delta G is zero or less.', caption: 'ΔG = ΔH − TΔS, and a reaction is feasible when ΔG is zero or less.', show: 'recap.2' },
        { say: 'And delta G is zero at the temperature delta H divided by delta S.', caption: 'And ΔG is zero at T = ΔH ÷ ΔS.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the ice',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the ice', md: 'Entropy wins when it is warm.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['T large', '→', 'TΔS > ΔH', '→', { text: 'melts', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the ice. Melting takes in energy, but water’s molecules have far more ways to arrange themselves.', show: ['end', 'ans.0'] },
        { say: 'Above zero degrees, T delta S outweighs delta H, so delta G is negative and the ice melts.' },
      ],
    },
  ],
};

export default video;
