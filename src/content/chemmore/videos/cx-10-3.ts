import type { Explainer } from '@/video/script.ts';
import { doubleA, hotAndCold } from './lib/cx-particles.ts';

const video: Explainer = {
  id: 'cx-10-3',
  lessonId: 'cx-10-3',
  title: 'Rate Equations and the Arrhenius Equation',
  style: 'paper',
  thumbnail: false,
  summary:
    'A rate equation, rate = k[A]^m[B]^n, is found by experiment: doubling a concentration leaves the rate unchanged (order 0), doubles it (order 1) or quadruples it (order 2). The units of k come from rearranging the rate equation. The rate equation contains the species in the rate-determining step, and the Arrhenius equation, k = Ae^(−Ea/RT), gives a straight line of ln k against 1/T with gradient −Ea/R.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Rate equations', md: 'Double a concentration.', question: 'Twice as fast, four times, or no faster?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['[A] × 2', '→', 'rate × 1', '·', '× 2', '·', '× 4', '?']] },
      ],
      lines: [
        { say: 'Double the concentration of one reactant, and a reaction might go twice as fast.', show: 'hook' },
        { say: 'It might go four times as fast, or no faster at all.', show: 'x' },
        { say: 'What does that tell you about the reaction?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will find orders, calculate k, and use the Arrhenius equation.' },
      ],
    },
    {
      chapter: 'Orders of reaction',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'orders of reaction' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{rate} = k[\\ce{A}]^m[\\ce{B}]^n'] },
        { kind: 'table', id: 't', head: ['Order', 'Double the concentration, and the rate…'], rows: [['0', 'stays the same'], ['1', 'doubles'], ['2', 'quadruples']] },
      ],
      lines: [
        { say: 'A rate equation is found by experiment. The powers m and n are the orders with respect to A and B, and k is the rate constant.', caption: 'A rate equation is found by experiment. The powers m and n are the orders with respect to A and B, and k is the rate constant.', show: ['step', 'm'] },
        { say: 'If doubling a concentration leaves the rate unchanged, the order is zero.', show: 't.0', focus: 't.0' },
        { say: 'If the rate doubles, it is first order, and if it quadruples, it is second order.', show: ['t.1', 't.2'], focus: ['t.1', 't.2'] },
      ],
    },
    {
      chapter: 'Doubling a concentration, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'doubling a concentration, up close' }, doubleA('da')],
      lines: [
        { say: 'Here is a simple one-step reaction up close: each A particle that hits a B particle hard enough makes a new molecule. The right-hand box has twice as much A, and the same amount of B.', show: ['step', 'da', 'da.labels', 'da.key', 'da.tally'], play: 'da.go' },
        { say: 'With twice as many A particles, an A meets a B about twice as often, so in the same time about twice as many new molecules form. The rate doubles when A doubles: first order with respect to A.' },
      ],
    },
    {
      chapter: 'Finding k',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'finding k' }, { kind: 'math', id: 'm', size: 'md', lines: ['k = \\dfrac{\\text{rate}}{[\\ce{A}]^2[\\ce{B}]} = \\dfrac{4.0 \\times 10^{-4}}{0.20^2 \\times 0.10} = 0.10', '\\text{units: mol}^{-2}\\text{ dm}^{6}\\text{ s}^{-1}'] }],
      lines: [
        { say: 'To find k, rearrange the rate equation. Here the rate is four times ten to the minus four, and the concentrations are zero point two and zero point one. So k is zero point one.', caption: 'To find k, rearrange the rate equation. Here the rate is 4.0 × 10⁻⁴, and the concentrations are 0.20 and 0.10. So k is 0.10.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'For the units, put the units into the same rearrangement. A third-order reaction gives mol to the minus two, d m cubed to the power six, per second.', caption: 'For the units, put the units into the same rearrangement. A third-order reaction gives mol⁻² dm⁶ s⁻¹.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'The Arrhenius equation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'the Arrhenius equation' }, { kind: 'math', id: 'm', size: 'md', lines: ['k = Ae^{-E_a/RT}', '\\ln k = \\ln A - \\dfrac{E_a}{RT}', '\\text{gradient of } \\ln k \\text{ against } 1/T = -\\dfrac{E_a}{R}'] }],
      lines: [
        { show: 'step', say: 'The rate-determining step is the slowest step, and the rate equation contains the species that take part in it.' },
        { say: 'The rate constant rises with temperature, as the Arrhenius equation shows.', show: 'm.0', focus: 'm.0' },
        { say: 'Taking natural logs gives a straight line. Plot natural log k against one over T, and the gradient is minus the activation energy over R.', caption: 'Taking natural logs gives a straight line. Plot ln k against 1/T, and the gradient is −Ea/R.', show: ['m.1', 'm.2'], focus: ['m.1', 'm.2'] },
      ],
    },
    {
      chapter: 'Temperature, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'temperature, up close' }, hotAndCold('tp')],
      lines: [
        { say: 'Here is why the rate constant rises with temperature. The same reaction runs in a cold box and a hot box, with the same amounts of A and B.', show: ['step', 'tp', 'tp.labels', 'tp.key', 'tp.tally', 'tp.thermo'], play: 'tp.go' },
        { say: 'In the hot box the particles move faster, so they collide more often, and far more of the collisions have at least the activation energy. That second effect is the bigger one, and it is the exponential term in the Arrhenius equation.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Kelvin and joules', md: 'Use $T$ in **kelvin** and $E_a$ in **J** mol⁻¹, then convert back to kJ at the end.' }],
      lines: [{ say: 'A common mistake is to use degrees Celsius, or kilojoules. In the Arrhenius equation, use kelvin, and joules per mole.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A graph of ln k against 1/T has a gradient of −6000 K. With R = 8.31 J K⁻¹ mol⁻¹, what is the activation energy?',
          choices: ['49.9 kJ mol⁻¹', '722 kJ mol⁻¹', '6.0 kJ mol⁻¹', '0.72 kJ mol⁻¹'],
          answer: 0,
          working: '$E_a = 6000 \\times 8.31 = 49\\,860$ J mol⁻¹, which is 49.9 kJ mol⁻¹.',
        },
      ],
      lines: [
        { say: 'Your turn. A graph of natural log k against one over T has a gradient of minus six thousand kelvin. Using R equals eight point three one, what is the activation energy? Pause the video and try it.', caption: 'Your turn. A graph of ln k against 1/T has a gradient of −6000 K. Using R = 8.31, what is the activation energy? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is choice A. Six thousand times eight point three one is about forty-nine thousand, nine hundred joules, which is forty-nine point nine kilojoules per mole.', caption: 'The answer is choice A. 6000 × 8.31 is about 49 860 J, which is 49.9 kJ mol⁻¹.', show: 'q.answer' },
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
            ['orders', '←', 'experiment', '·', 'not the equation'],
            ['× 2', '→', 'order 0 · 1 · 2', '→', '× 1 · 2 · 4'],
            ['rate equation', '→', 'slow step'],
            ['ln k vs 1/T', '→', { text: '−Ea/R', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Orders of reaction come from experiment, not from the balanced equation.', show: ['step', 'recap.0'] },
        { say: 'When a concentration doubles, order zero means no change, first order doubles the rate, and second order quadruples it.', show: 'recap.1' },
        { say: 'The rate equation shows which species are in the rate-determining step.', show: 'recap.2' },
        { say: 'And the gradient of natural log k against one over T is minus the activation energy over R.', caption: 'And the gradient of ln k against 1/T is −Ea/R.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the doubled reactant',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the doubled reactant', md: 'The order is the clue.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['rate × 4', '→', { text: 'second order', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the doubled reactant. If the rate quadruples, the reaction is second order in it.', show: ['end', 'ans.0'] },
        { say: 'That tells us two of its particles take part in the slowest step.' },
      ],
    },
  ],
};

export default video;
