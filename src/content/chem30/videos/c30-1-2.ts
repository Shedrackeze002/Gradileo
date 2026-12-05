import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { hbars, join, room, tag } from './lib/c30-1a-figures.ts';
import { hotMetal } from './lib/c30-particles.ts';

// The specific heat capacities used in this unit, in J/(g·°C): water's is by far the largest.
const capacities = figure(
  'c',
  [
    join([
      hbars({
        max: 4.5,
        rows: [
          { label: 'water', value: 4.19 },
          { label: 'ethanol', value: 2.44 },
          { label: 'aluminium', value: 0.897 },
          { label: 'glass', value: 0.84, shown: '0.840' },
          { label: 'iron', value: 0.449 },
          { label: 'copper', value: 0.385 },
          { label: 'lead', value: 0.129 },
        ],
      }),
      tag('unit', [0, 1.0], 'c\\ (\\text{J/(g·°C)})', { place: 'above', tone: 'muted', group: 'axis' }),
      room('space', [-4.4, 0], [7.4, 0]),
    ]),
  ],
  540,
);

const video: Explainer = {
  id: 'c30-1-2',
  lessonId: 'c30-1-2',
  title: 'Calorimetry, Part 1: Heat and Specific Heat Capacity',
  style: 'paper',
  thumbnailTitle: 'Heat and Specific Heat Capacity',
  thumbnail: 'c',
  summary:
    'Heat, Q, is energy that moves from a hotter substance to a colder one because of a difference in temperature, measured in joules or kilojoules. The specific heat capacity, c, is the heat needed to warm one gram of a substance by one degree Celsius: 4.19 J/(g·°C) for water, almost eleven times that of copper. Q = mcΔt gives the heat: warming 250.0 g of water from 20.0 °C to 75.0 °C takes 57.6 kJ.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Heat and temperature', md: 'Hot sand, cool sea, same sunshine.', question: 'Why does the water stay cool?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['sand', '→', 'hot'], ['sea', '→', 'cool']] },
      ],
      lines: [
        { say: 'At the beach on a sunny afternoon, the dry sand can be too hot to walk on.', show: 'hook' },
        { say: 'The sea stays cool, after the same sunshine all day.', show: 'x' },
        { say: 'Why does the water warm so much less than the sand?', show: 'hook.question' },
        { say: 'By the end of this part, you will build one equation for heat, Q equals m c delta t.' },
      ],
    },
    {
      chapter: 'Heat',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'heat' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Heat', md: '**Heat**, $Q$, is energy that moves from one substance to another because of a difference in temperature. It flows from hotter to colder, and is measured in joules ($\\text{J}$) or kilojoules: $1\\ \\text{kJ} = 1000\\ \\text{J}$.' },
        { kind: 'text', id: 'tub', size: 'md', align: 'center', md: 'A bathtub of warm water holds far more energy than a cup of boiling water, even though the cup is hotter.' },
        { kind: 'text', id: 'three', size: 'md', align: 'center', md: 'The heat gained or lost depends on **how much** there is, **what it is made of**, and **how far its temperature changes**.' },
      ],
      lines: [
        { say: 'Heat, Q, is energy that moves from one substance to another because of a difference in temperature.', show: ['step', 'def'] },
        { say: 'It flows from hotter to colder, and is measured in joules or kilojoules.' },
        { say: 'Heat is not temperature. A bathtub of warm water holds far more energy than a cup of boiling water, though the cup is hotter.', show: 'tub' },
        { say: 'The heat a substance gains or loses depends on how much of it there is, what it is made of, and how far its temperature changes.', show: 'three' },
      ],
    },
    {
      chapter: 'Heat, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'heat, up close' }, hotMetal('hm', { seed: 6 })],
      lines: [
        { say: 'Here is heat moving, up close. A hot lump of metal, the larger particles packed at the bottom, sits in a cup of cold water, and the cup lets no heat in or out. Each particle is coloured by how fast it moves: red is fast and hot, blue is slow and cold. The thermometer reads the water. Watch the red lump, and watch the water around it as the particles bump into one another.', show: ['step', 'hm', 'hm.labels', 'hm.thermo'], play: 'hm.go' },
        { say: 'Every time a fast metal particle hits a slow water particle, it passes on some of its energy. So the lump cools and the water warms, until both are at the same temperature. That energy on the move, from hotter to colder, is heat.', focus: 'hm.thermo' },
      ],
    },
    {
      chapter: 'Specific heat capacity',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'specific heat capacity' }, capacities],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Specific heat capacity', md: 'The heat needed to raise the temperature of **one gram** of a substance by **one degree Celsius**: $c$, in $\\text{J/(g·°C)}$.' },
        { kind: 'text', id: 'eleven', size: 'md', md: 'A gram of water takes almost **eleven times** as much heat as a gram of copper to warm by $1^\\circ\\text{C}$.' },
      ],
      lines: [
        { say: 'What it is made of is described by its specific heat capacity, c: the heat needed to warm one gram of it by one degree Celsius.', show: ['step', 'def'] },
        { say: 'Its unit is joules per gram degree Celsius. Water’s value, four point one nine, is one of the largest of any common substance.', show: ['c.axis', 'c.r0'], focus: 'c.r0' },
        { say: 'Ethanol, aluminium, glass, iron, copper and lead all need far less.', show: ['c.r1', 'c.r2', 'c.r3', 'c.r4', 'c.r5', 'c.r6'], focus: 'c' },
        { say: 'A gram of water takes almost eleven times as much heat as a gram of copper. That is why the sea stays cool while the sand gets hot.', show: 'eleven', focus: ['c.r0', 'c.r5'] },
      ],
    },
    {
      chapter: 'One equation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'one equation' },
        { kind: 'math', id: 'm', size: 'xl', lines: ['Q = mc\\Delta t'] },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            '$m$: the mass, in grams.',
            '$c$: the specific heat capacity, in $\\text{J/(g·°C)}$.',
            '$\\Delta t = t_\\text{final} - t_\\text{initial}$, in degrees Celsius. Then $Q$ is in joules.',
            'A rise means heat was **gained**; a fall means heat was **lost**.',
          ],
        },
      ],
      lines: [
        { say: 'Put the three things together, and you get one equation: Q equals m c delta t.', caption: 'Put the three things together, and you get one equation: Q = mcΔt.', show: ['step', 'm'] },
        {
          say: 'Here m is the mass in grams, c is the specific heat capacity, and delta t is the final temperature minus the initial one. Then Q comes out in joules.',
          caption: 'Here m is the mass in grams, c is the specific heat capacity, and Δt is the final temperature minus the initial one. Then Q comes out in joules.',
          show: ['b.0', 'b.1', 'b.2'],
        },
        { say: 'A rise in temperature means heat was gained; a fall means heat was lost.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Warming water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'warming water' },
        {
          kind: 'text',
          id: 'q',
          size: 'md',
          align: 'center',
          md: 'How much heat is needed to warm $250.0\\ \\text{g}$ of water from $20.0^\\circ\\text{C}$ to $75.0^\\circ\\text{C}$? Give the answer in kilojoules, to the nearest tenth. Use $c = 4.19\\ \\text{J/(g·°C)}$ for water.',
        },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['\\Delta t = 75.0 - 20.0 = 55.0^\\circ\\text{C}', 'Q = mc\\Delta t = 250.0 \\times 4.19 \\times 55.0 = 57\\,612.5\\ \\text{J}', '57\\,612.5\\ \\text{J} \\div 1000 \\approx 57.6\\ \\text{kJ, gained}'],
        },
      ],
      lines: [
        {
          say: 'Let’s use it. How much heat warms two hundred fifty point zero grams of water from twenty point zero to seventy-five point zero degrees Celsius?',
          show: 'q',
        },
        { say: 'The change in temperature is fifty-five point zero degrees.', show: ['step', 'm.0'], focus: 'm.0' },
        {
          say: 'Then Q equals two hundred fifty point zero, times four point one nine, times fifty-five point zero: fifty-seven thousand, six hundred twelve point five joules.',
          caption: 'Then Q = 250.0 × 4.19 × 55.0 = 57 612.5 J.',
          show: 'm.1',
          focus: 'm.1',
        },
        { say: 'In kilojoules, that is fifty-seven point six, to the nearest tenth, gained by the water.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How much heat does $150.0\\ \\text{g}$ of water absorb as it warms by $30.0^\\circ\\text{C}$? The specific heat capacity of water is $4.19\\ \\text{J/(g·°C)}$.',
          choices: ['$4.50\\ \\text{kJ}$', '$1.89\\ \\text{kJ}$', '$18.9\\ \\text{kJ}$', '$18\\,855\\ \\text{kJ}$'],
          answer: 2,
          working: '$Q = mc\\Delta t = 150.0 \\times 4.19 \\times 30.0 = 18\\,855\\ \\text{J}$, which is $18.9\\ \\text{kJ}$.',
        },
      ],
      lines: [
        { say: 'Your turn. How much heat does one hundred fifty point zero grams of water absorb as it warms by thirty point zero degrees Celsius? Pause the video and try it.', show: 'q', wait: 6 },
        {
          say: 'The answer is C. One hundred fifty, times four point one nine, times thirty, is eighteen thousand, eight hundred fifty-five joules: eighteen point nine kilojoules. Choice D forgets to change joules to kilojoules.',
          show: 'q.answer',
        },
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
            ['Q', '=', 'energy moved by ΔT'],
            ['c (water)', '=', '4.19 J/(g·°C)'],
            ['Q', '=', { text: 'mcΔt', on: true }, '·', 'm in g'],
            ['rise', '→', 'heat gained'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Heat, Q, is energy that moves because of a difference in temperature.', show: ['step', 'recap.0'] },
        { say: 'The specific heat capacity is the heat to warm one gram by one degree; for water, four point one nine.', show: 'recap.1' },
        { say: 'Q equals m c delta t, with the mass in grams.', caption: 'Q = mcΔt, with the mass in grams.', show: 'recap.2' },
        { say: 'And a rise means heat was gained.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the beach',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the beach', md: 'Water needs more energy per degree.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['water', '→', { text: 'large c', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the beach. Water has a large specific heat capacity, so the same sunshine warms it by far fewer degrees than the sand.', show: ['end', 'ans.0'] },
        { say: 'That same property makes water ideal for measuring energy in a calorimeter. In part two, you will find heat lost, and heat shared with a container. See you there!' },
      ],
    },
  ],
};

export default video;
