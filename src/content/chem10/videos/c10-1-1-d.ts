import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { heatingCurve } from './lib/c10-1-figures.ts';
import { threeTemperatures } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-1-d',
  lessonId: 'c10-1-1',
  title: 'States of Matter and the Particle Model, Part 4: Melting and Boiling Points',
  style: 'paper',
  thumbnailTitle: 'Melting and Boiling Points',
  thumbnail: 'hc',
  summary:
    'A heating curve shows the temperature of a pure substance staying the same while it melts and while it boils. Every pure substance has a fixed melting point and boiling point: below the melting point it is a solid, between the two a liquid, and above the boiling point a gas.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Heating curves', md: 'Ice at −20 °C is heated steadily.', question: 'Why does the thermometer stop rising at 0 °C?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['−20 °C', '→', '0 °C', '→', '0 °C', '→', '?']] },
      ],
      lines: [
        { say: 'Heat a pure solid steadily, and you would expect its temperature to rise steadily too.', show: 'hook' },
        { say: 'Start with ice at minus twenty degrees and heat it. The temperature climbs, then stops at zero.', show: 'x' },
        { say: 'It stays at zero for a long while, even though the heat is still on. Why?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to read a heating curve, and use melting and boiling points to find the state of a substance.' },
      ],
    },
    {
      chapter: 'A heating curve',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'a heating curve' }, figure('hc', [heatingCurve()])],
      right: [
        {
          kind: 'table',
          id: 't',
          head: ['', 'What happens'],
          rows: [
            ['A', 'the solid warms'],
            ['B', 'melting at $50^\\circ\\text{C}$'],
            ['C', 'the liquid warms'],
            ['D', 'boiling at $120^\\circ\\text{C}$'],
            ['E', 'the gas warms'],
          ],
        },
      ],
      lines: [
        { say: 'A graph of temperature against time is called a heating curve. This one is for a pure substance that melts at fifty degrees Celsius, and boils at one hundred twenty.', show: ['step', 'hc.grid', 'hc.axes'] },
        { say: 'In section A, the solid warms up.', show: ['hc.curve-0', 't.0'], focus: 't.0' },
        { say: 'In section B, it melts. Solid and liquid are there together, and the temperature stays at fifty degrees, though it is still being heated.', show: ['hc.curve-1', 'hc.mp', 't.1'], focus: ['hc.curve-1', 't.1'] },
        { say: 'The energy taken in goes into separating the particles, not into making them move faster.' },
        { say: 'In section C, the liquid warms up. In section D, it boils, with liquid and gas together at one hundred twenty degrees. And in section E, the gas warms up.', show: ['hc.curve-2', 'hc.curve-3', 'hc.curve-4', 'hc.bp', 't.2', 't.3', 't.4'], focus: ['hc.curve-3', 't.3'] },
      ],
    },
    {
      chapter: 'Melting and boiling points',
      layout: 'split',
      leftWidth: 440,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'melting and boiling points' }, threeTemperatures('tp', 460)],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Melting point and boiling point', md: 'The **melting point** is the temperature at which a substance melts; a liquid freezes at the same temperature. The **boiling point** is the temperature at which a liquid boils.' },
        { kind: 'bullets', id: 'rule', items: ['Below the melting point: **solid**.', 'Between the two: **liquid**.', 'Above the boiling point: **gas**.'] },
      ],
      lines: [
        { say: 'The melting point is the temperature at which a substance melts. A liquid freezes at that same temperature. The boiling point is the temperature at which a liquid boils.', show: ['step', 'def'] },
        { say: 'Each pure substance has its own fixed melting and boiling points, so you can tell its state at any temperature.' },
        { say: 'Below its melting point, it is a solid: here the thermometer is below the melting mark, and the particles vibrate in rows.', show: ['rule.0', 'tp', 'tp.thermo'] },
        { say: 'Warm it to between its melting and boiling points, and it is a liquid.', show: 'rule.1', play: 'tp.liquid' },
        { say: 'And above its boiling point, it is a gas.', show: 'rule.2', play: 'tp.gas' },
      ],
    },
    {
      chapter: 'The state at a temperature',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'the state at a temperature' },
        {
          kind: 'table',
          id: 'mp',
          head: ['Substance', 'Melts (°C)', 'Boils (°C)'],
          rows: [
            ['oxygen', '−218', '−183'],
            ['ethanol', '−114', '78'],
            ['mercury', '−39', '357'],
            ['water', '0', '100'],
            ['sulfur', '115', '445'],
          ],
        },
      ],
      right: [
        { kind: 'text', id: 'q', size: 'md', md: 'What is the state of ethanol at $-120^\\circ\\text{C}$, $20^\\circ\\text{C}$ and $90^\\circ\\text{C}$?' },
        {
          kind: 'bullets',
          id: 'steps',
          items: ['$-120^\\circ\\text{C}$ is below $-114^\\circ\\text{C}$: **solid**.', '$20^\\circ\\text{C}$ is between $-114^\\circ\\text{C}$ and $78^\\circ\\text{C}$: **liquid**.', '$90^\\circ\\text{C}$ is above $78^\\circ\\text{C}$: **gas**.'],
        },
      ],
      lines: [
        { say: 'Here are the melting and boiling points of five substances. What is the state of ethanol at minus one hundred twenty degrees Celsius, twenty degrees, and ninety degrees?', show: ['step', 'mp', 'q'], focus: 'mp.1' },
        { say: 'Minus one hundred twenty is below ethanol’s melting point of minus one hundred fourteen, so ethanol is a solid.', show: 'steps.0' },
        { say: 'Twenty degrees is between the melting point and the boiling point, seventy-eight degrees, so ethanol is a liquid.', show: 'steps.1' },
        { say: 'And ninety degrees is above the boiling point, so ethanol is a gas.', show: 'steps.2' },
        { say: 'Mercury heated from minus fifty degrees to four hundred starts as a solid and ends as a gas. So it melts at minus thirty-nine, then boils at three hundred fifty-seven.', focus: 'mp.2' },
      ],
    },
    {
      chapter: 'Negative temperatures',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'negative temperatures' }, { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Take care with negative temperatures', md: 'Further below zero is **colder**: $-120^\\circ\\text{C}$ is colder than $-114^\\circ\\text{C}$, so ethanol is still solid. Oxygen boils at $-183^\\circ\\text{C}$, so at $-150^\\circ\\text{C}$, which is **warmer**, oxygen is already a gas.' }],
      lines: [
        { say: 'Take care with negative temperatures: further below zero is colder. Minus one hundred twenty is colder than minus one hundred fourteen, so ethanol is still a solid.', show: ['step', 'oops'] },
        { say: 'Oxygen boils at minus one hundred eighty-three degrees, so at minus one hundred fifty, which is warmer, oxygen is already a gas.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Melting and boiling points: oxygen $-218^\\circ\\text{C}$ and $-183^\\circ\\text{C}$; ethanol $-114^\\circ\\text{C}$ and $78^\\circ\\text{C}$; mercury $-39^\\circ\\text{C}$ and $357^\\circ\\text{C}$; sulfur $115^\\circ\\text{C}$ and $445^\\circ\\text{C}$. Which substance is a liquid at $90^\\circ\\text{C}$?',
          choices: ['oxygen', 'ethanol', 'mercury', 'sulfur'],
          answer: 2,
          working: '$90^\\circ\\text{C}$ is between the melting point ($-39^\\circ\\text{C}$) and boiling point ($357^\\circ\\text{C}$) of mercury. Oxygen and ethanol are gases at $90^\\circ\\text{C}$, and sulfur is still a solid.',
        },
      ],
      lines: [
        { say: 'Your turn. Use the melting and boiling points on the screen. Which substance is a liquid at ninety degrees Celsius? Pause the video and try it.', show: 'q', wait: 8 },
        { say: 'The answer is C, mercury: ninety degrees is between its melting and boiling points. Ethanol is tempting, but ninety is above its boiling point of seventy-eight, so ethanol is a gas.', show: 'q.answer' },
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
            ['pure substance', '→', 'fixed melting and boiling points'],
            ['melting or boiling', '→', { text: 'flat part', on: true }],
            ['below', '→', 'solid', '·', 'between', '→', 'liquid', '·', 'above', '→', 'gas'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A pure substance melts and boils at fixed temperatures, its melting point and its boiling point.', show: ['step', 'recap.0'] },
        { say: 'While it melts or boils, its temperature stays the same. These are the flat parts of a heating curve.', show: 'recap.1' },
        { say: 'Below its melting point, a substance is a solid; between the two, a liquid; and above its boiling point, a gas.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the ice',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the ice', md: 'The energy is pulling particles apart.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['0 °C flat', '→', 'melting', '·', '100 °C flat', '→', { text: 'boiling', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the ice. At zero degrees the ice is melting, and all the energy goes into pulling the particles out of their fixed places, not into making them faster.', show: ['end', 'ans.0'] },
        { say: 'Only once every bit has melted does the temperature climb again, and it stops once more at a hundred degrees while the water boils. That completes this lesson on states of matter.' },
      ],
    },
  ],
};

export default video;
