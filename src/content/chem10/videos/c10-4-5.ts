import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { flaskOnBalance } from './lib/c10-4-figures.ts';
import { magnesiumInAcid } from './lib/c10-particles.ts';

// Marble chips fizzing in an open flask on a balance: the mass falls as carbon dioxide escapes.
const flask = figure('fl', [flaskOnBalance({ readings: [] })], 480);

const video: Explainer = {
  id: 'c10-4-5',
  lessonId: 'c10-4-5',
  title: 'Rates of Reaction, Part 1: Measuring the Rate',
  style: 'paper',
  thumbnailTitle: 'Measuring the Rate',
  thumbnail: 'fl',
  summary:
    'The rate of reaction is how quickly reactants are used up or products form. Measure a gas made, a mass lost or the time for a change, and find the mean rate as the amount divided by the time: 48 cm³ of hydrogen in 30 s is 1.6 cm³/s. Rearranged, time = amount ÷ mean rate.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Rate of reaction', md: 'A syringe collects 60 cm³ of gas in 30 s.', question: 'How fast is the reaction?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['60 cm³', '·', '30 s']] },
      ],
      lines: [
        { say: 'A firework explodes in a fraction of a second, while an iron gate takes years to rust.', show: 'hook' },
        { say: 'In a lab, a gas syringe collects sixty cubic centimetres of hydrogen in thirty seconds.', show: 'x' },
        { say: 'We want one number for how fast it is going. What is it?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will be able to measure the rate of a reaction, and find a mean rate.' },
      ],
    },
    {
      chapter: 'Rate of reaction',
      layout: 'split',
      leftWidth: 460,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'rate of reaction' }, flask],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Rate of reaction', md: 'How quickly the reactants are used up or the products are formed.' },
        {
          kind: 'bullets',
          id: 'b',
          items: ['**Collect a gas** in a gas syringe, and read its volume every 10 or 20 seconds.', '**Weigh an open flask** as a gas escapes: the mass lost is the mass of gas made.', '**Time a colour change** or a cloudiness.'],
        },
      ],
      lines: [
        { say: 'The rate of reaction is how quickly the reactants are used up, or the products are formed.', show: ['step', 'def'] },
        { say: 'To find a rate, measure how much of a product forms, or how much of a reactant is used up, over a measured time.' },
        { say: 'You can collect a gas in a gas syringe, or in an upside-down measuring cylinder full of water, and read its volume every ten or twenty seconds.', show: 'b.0' },
        { say: 'You can weigh an open flask on a balance as a gas escapes. The mass lost is the mass of gas made.', show: ['b.1', 'fl.balance', 'fl.flask', 'fl.acid', 'fl.chips', 'fl.bubbles', 'fl.gas'] },
        { say: 'Or you can time a colour change, or how long a mixture takes to turn so cloudy that a cross drawn under the flask disappears.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Mean rate',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'mean rate' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Mean rate of reaction', md: 'The amount made, or used up, divided by the time taken.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{mean rate} = \\dfrac{\\text{amount of product formed}}{\\text{time taken}}', '\\text{or} \\quad \\text{mean rate} = \\dfrac{\\text{amount of reactant used}}{\\text{time taken}}'] },
        { kind: 'text', id: 'u', size: 'md', align: 'center', md: '$\\text{cm}^3 \\div \\text{s}$ gives $\\text{cm}^3\\text{/s}$; $\\ \\text{g} \\div \\text{s}$ gives $\\text{g/s}$.' },
      ],
      lines: [
        { say: 'The mean rate over a period of time is the amount made, or used up, divided by the time taken.', show: ['step', 'def', 'm'], focus: 'm' },
        { say: 'The unit comes from the measurements. A volume in cubic centimetres divided by a time in seconds gives cubic centimetres per second. A mass in grams divided by seconds gives grams per second.', show: 'u' },
      ],
    },
    {
      chapter: 'Hydrogen in a gas syringe',
      layout: 'split',
      leftWidth: 440,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'hydrogen in a gas syringe' }, magnesiumInAcid('mg', 400)],
      right: [
        { kind: 'text', id: 'q', size: 'md', md: 'Magnesium ribbon reacts with dilute hydrochloric acid, and $48\\ \\text{cm}^3$ of hydrogen is collected in a gas syringe in the first $30\\ \\text{s}$. What is the mean rate?' },
        { kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\text{mean rate} = \\dfrac{48\\ \\text{cm}^3}{30\\ \\text{s}}', '= 1.6\\ \\text{cm}^3\\text{/s}'] },
      ],
      lines: [
        { say: 'Magnesium ribbon reacts with dilute hydrochloric acid. Acid particles pull magnesium atoms into the solution, and hydrogen gas bubbles off. In a gas syringe, 48 cubic centimetres of hydrogen is collected in the first 30 seconds.', show: ['step', 'q', 'mg', 'mg.labels'], play: 'mg.fizz' },
        { say: 'The mean rate is 48 cubic centimetres divided by 30 seconds, which is 1.6 cubic centimetres per second.', show: ['m.0', 'm.1'], focus: ['m.0', 'm.1'] },
      ],
    },
    {
      chapter: 'How long will it take?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'how long will it take?' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Oxygen is produced at a mean rate of $0.8\\ \\text{cm}^3\\text{/s}$. How long does it take to collect $60\\ \\text{cm}^3$?' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{time} = \\dfrac{\\text{amount}}{\\text{mean rate}}', '\\text{time} = \\dfrac{60\\ \\text{cm}^3}{0.8\\ \\text{cm}^3\\text{/s}} = 75\\ \\text{s}'] },
      ],
      lines: [
        { say: 'The same relationship, rearranged, finds a time: time equals amount divided by mean rate.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Oxygen is produced at a mean rate of 0.8 cubic centimetres per second. How long does it take to collect 60 cubic centimetres?', show: 'q' },
        { say: 'The time is 60 divided by 0.8, which is 75 seconds. If a rate is per second and a time is in minutes, change the minutes to seconds first.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Marble chips react with hydrochloric acid in an open flask on a balance. As carbon dioxide escapes, the mass reading falls by $0.90\\ \\text{g}$ in $60\\ \\text{s}$. What is the mean rate of reaction, as mass lost per second?',
          choices: ['$66.7\\ \\text{g/s}$', '$0.15\\ \\text{g/s}$', '$0.015\\ \\text{g/s}$', '$54\\ \\text{g/s}$'],
          answer: 2,
          working: 'Mean rate $= \\dfrac{0.90\\ \\text{g}}{60\\ \\text{s}} = 0.015\\ \\text{g/s}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Marble chips react with hydrochloric acid in an open flask on a balance. As carbon dioxide escapes, the mass reading falls by 0.90 grams in 60 seconds. What is the mean rate of reaction, as mass lost per second? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. The mean rate is 0.90 grams divided by 60 seconds, which is 0.015 grams per second. Choice A divides the time by the mass, the wrong way round.', show: 'q.answer' },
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
            ['rate', '→', 'how quickly reactants used or products form'],
            ['mean rate', '=', 'amount ÷ time'],
            ['time', '=', { text: 'amount ÷ mean rate', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The rate of reaction is how quickly the reactants are used up, or the products form.', show: ['step', 'recap.0'] },
        { say: 'The mean rate is the amount formed, or used, divided by the time, in units such as cubic centimetres per second, or grams per second.', show: 'recap.1' },
        { say: 'Rearranged, the time is the amount divided by the mean rate.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the syringe',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the syringe', md: 'Divide the volume by the time.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['60 ÷ 30', '=', { text: '2 cm³/s', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the syringe. The mean rate is the amount made divided by the time, so sixty divided by thirty.', show: ['end', 'ans.0'] },
        { say: 'That is two cubic centimetres per second, on average over the thirty seconds. In part two, you will see how the rate changes as a reaction goes on. See you there!' },
      ],
    },
  ],
};

export default video;
