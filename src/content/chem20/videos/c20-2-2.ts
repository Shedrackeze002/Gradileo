import type { Explainer, ParticlesEl } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { forceOnArea } from './lib/c20-2a-figures.ts';

// A box on the floor: its weight pushes down over the area it rests on.
const crate = figure('f', [forceOnArea({ force: 'F = 120\\ \\text{N}', area: 'A = 0.040\\ \\text{m}^2' })], 420);

/**
 * Gas particles (simulated, src/video/particles.ts) hitting the walls of their container from every
 * direction, under a piston, with a pressure gauge: squeezing the gas, then heating it, raises the
 * pressure.
 */
const walls: ParticlesEl = {
  kind: 'particles',
  id: 'w',
  boxes: [{ id: 'b', state: 'gas', width: 8, height: 9, temp: 1.6, piston: true, kinds: [{ n: 14, bond: 0.15, heavy: 0 }] }],
  clips: {
    squeeze: { phases: [{ dur: 4, lid: { b: 0.6 } }] },
    heat: { phases: [{ dur: 4, heat: { b: 3.2 } }] },
  },
  gauge: { box: 'b', start: 100 },
  height: 470,
};

const video: Explainer = {
  id: 'c20-2-2',
  lessonId: 'c20-2-2',
  title: 'Pressure and Temperature, Part 1: What Is Pressure?',
  style: 'paper',
  thumbnailTitle: 'What Is Pressure?',
  thumbnail: 'w',
  summary:
    'Pressure is force per unit area, P = F/A, measured in pascals; 1 kPa = 1000 Pa. A box pushing with 120 N on 0.040 m² exerts 3000 Pa, or 3.0 kPa. In a gas, the force comes from particles hitting the walls, so the pressure rises when they hit more often or harder.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Pressure', md: 'A sealed bottle pushes back when squeezed.', question: 'Where does the push come from?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['squeeze', '→', 'push back']] },
      ],
      lines: [
        { say: 'Squeeze a sealed plastic bottle, and you can feel the air inside pushing back.', show: 'hook' },
        { say: 'That push is pressure.', show: 'x' },
        { say: 'The air is invisible and seems to be doing nothing. So where does the push come from?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to calculate pressure, and explain gas pressure with particles.' },
      ],
    },
    {
      chapter: 'Force and area',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'force and area' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Pressure', md: '**Pressure** is the force acting on each unit of area. With the force in newtons and the area in square metres, the pressure is in **pascals**.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['P = \\dfrac{F}{A}', '1\\ \\text{Pa} = 1\\ \\text{N/m}^2 \\qquad 1\\ \\text{kPa} = 1000\\ \\text{Pa}'] },
      ],
      lines: [
        { show: 'step', say: 'Stand in deep snow in ordinary boots, and you sink. Strap on snowshoes, and you stay on top.' },
        { say: 'Your weight is the same either way. But the snowshoes spread it over a much larger area, so the push on each square centimetre of snow is much smaller.' },
        { say: 'Pressure is the force acting on each unit of area: P equals F over A.', caption: 'Pressure is the force acting on each unit of area: P = F/A.', show: ['def', 'm.0'] },
        { say: 'With the force in newtons and the area in square metres, the pressure is in pascals. One pascal is one newton per square metre.', show: 'm.1' },
        { say: 'A pascal is a very small pressure, so gas pressures are usually given in kilopascals. One kilopascal is a thousand pascals.' },
      ],
    },
    {
      chapter: 'A box on the floor',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'a box on the floor' }, crate],
      right: [
        { kind: 'text', id: 'q', size: 'md', md: 'A box pushes down on the floor with a force of $120\\ \\text{N}$, spread over an area of $0.040\\ \\text{m}^2$. What pressure does it exert, in kilopascals?' },
        { kind: 'math', id: 'm', size: 'lg', align: 'left', lines: ['P = \\dfrac{F}{A} = \\dfrac{120\\ \\text{N}}{0.040\\ \\text{m}^2}', '\\phantom{P} = 3000\\ \\text{Pa}', '\\phantom{P} = 3.0\\ \\text{kPa}'] },
      ],
      lines: [
        { say: 'A box pushes down on the floor with a force of one hundred twenty newtons, spread over an area of zero point zero four zero square metres. What pressure does it exert, in kilopascals?', show: ['step', 'q', 'f.floor', 'f.box', 'f.force', 'f.area'] },
        { say: 'Pressure is force over area: one hundred twenty newtons, divided by zero point zero four zero square metres.', show: 'm.0', focus: ['m.0', 'f.force', 'f.area'] },
        { say: 'That is three thousand pascals.', show: 'm.1', focus: 'm.1' },
        { say: 'A kilopascal is a thousand pascals, so divide by a thousand: the pressure is three point zero kilopascals.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Pressure in a gas',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'pressure in a gas' }, walls],
      right: [
        {
          kind: 'bullets',
          id: 's',
          items: [
            'The force comes from **collisions** with the walls.',
            'A gas pushes on the top and sides as hard as on the bottom.',
            'Pressure rises when particles hit **more often** (more particles, less room) or **harder** (a higher temperature).',
          ],
        },
      ],
      lines: [
        { say: 'In a gas, the force comes from collisions. Every second, an enormous number of particles hit each square centimetre of the wall, and each one gives it a tiny push.', show: ['step', 'w', 'w.hits', 's.0'], focus: 'w.hits' },
        { say: 'Together, the pushes make a steady force. That force, divided by the area of the wall, is the gas pressure, and a gauge measures it.', show: 'w.gauge', focus: 'w.gauge' },
        { say: 'The particles move in every direction, so a gas pushes on the top and sides of its container as hard as on the bottom. Watch the flashes: they come on every wall.', show: 's.1', focus: 'w.hits' },
        { say: 'The pressure rises when the particles hit the walls more often. Push the piston in, and the same particles have less room, so they reach a wall sooner and hit it more often.', show: 's.2', play: 'w.squeeze', focus: 'w.gauge' },
        { say: 'It also rises when they hit harder. Heat the gas, and the particles move faster, so each one hits the walls more often and gives a bigger push.', play: 'w.heat', focus: 'w.gauge' },
        { say: 'The gas laws in the coming lessons put numbers to these ideas.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A crate pushes down on the floor with a force of $600\\ \\text{N}$, spread over an area of $0.25\\ \\text{m}^2$. What pressure does it exert, in kilopascals?',
          choices: ['$0.24\\ \\text{kPa}$', '$150\\ \\text{kPa}$', '$2.4\\ \\text{kPa}$', '$2400\\ \\text{kPa}$'],
          answer: 2,
          working: '$P = \\dfrac{F}{A} = \\dfrac{600\\ \\text{N}}{0.25\\ \\text{m}^2} = 2400\\ \\text{Pa} = 2.4\\ \\text{kPa}$',
        },
      ],
      lines: [
        { say: 'Your turn. A crate pushes down on the floor with a force of six hundred newtons, spread over an area of zero point two five square metres. What pressure does it exert, in kilopascals? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. Six hundred divided by zero point two five is two thousand four hundred pascals, which is two point four kilopascals. Choice D forgets to change pascals to kilopascals.', show: 'q.answer' },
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
            ['P', '=', 'F ÷ A', '·', 'pascals'],
            ['1 kPa', '=', '1000 Pa'],
            ['gas pressure', '→', 'collisions with walls'],
            ['more or harder hits', '→', { text: 'higher pressure', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Pressure is force per unit area, P equals F over A, measured in pascals.', caption: 'So, to recap. Pressure is force per unit area, P = F/A, measured in pascals.', show: ['step', 'recap.0'] },
        { say: 'One kilopascal is a thousand pascals.', show: 'recap.1' },
        { say: 'Gas pressure comes from particles colliding with the walls of the container.', show: 'recap.2' },
        { say: 'More frequent or harder collisions mean a higher pressure.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the bottle',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the bottle', md: 'Countless particles hit the walls.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['squeeze', '→', 'less space', '→', { text: 'more hits', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the bottle. Billions of air particles hit every square centimetre of its walls each instant, and together those hits make the pressure.', show: ['end', 'ans.0'] },
        { say: 'Squeeze the bottle, and the same particles have less room, so they hit each part of the wall more often, and the push gets stronger. In part two, you will meet the pressure of the air around us, and how a barometer measures it. See you there!' },
      ],
    },
  ],
};

export default video;
