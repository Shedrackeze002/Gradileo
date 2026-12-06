import type { Explainer } from '@/video/script.ts';
import { followOne, threeStates } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-1',
  lessonId: 'c10-1-1',
  title: 'States of Matter and the Particle Model, Part 1: The Particle Model',
  style: 'paper',
  thumbnailTitle: 'The Particle Model',
  thumbnail: 'st',
  summary:
    'The particle model says that all matter is made of tiny particles that are always moving and attract one another, and that only their spacing, arrangement and speed can change. It describes solids, liquids and gases by how their particles are arranged and how they move.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The particle model', md: 'A glass of iced water on a warm day.', question: 'Why does it get wet outside, then slowly empty?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['drops outside', '·', 'water gone in days']] },
      ],
      lines: [
        { say: 'Leave a glass of iced water on a table on a warm day.', show: 'hook' },
        { say: 'Within minutes, droplets cover the outside of the glass, and in a few days the water inside has gone.', show: 'x' },
        { say: 'Nobody poured anything in or out. So why does it get wet outside, and then slowly empty?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the particle model, and how it describes solids, liquids and gases.' },
      ],
    },
    {
      chapter: 'The particle model',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the particle model' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Particle model', md: 'All matter is made of **particles** far too small to see: atoms, molecules or ions.' },
        {
          kind: 'bullets',
          id: 'rules',
          items: [
            'The particles are **always moving**.',
            'The particles **attract** one another, more strongly the closer they are.',
            'The particles never change size, shape or mass. Only their **spacing**, **arrangement** and **speed** can change.',
          ],
        },
      ],
      lines: [
        { say: 'The particle model says that all matter is made of particles far too small to see: atoms, molecules or ions.', show: ['step', 'def'] },
        { say: 'First, the particles are always moving.', show: 'rules.0' },
        { say: 'Second, the particles attract one another, and the forces are stronger the closer they are.', show: 'rules.1' },
        { say: 'Third, the particles themselves never change size, shape or mass. Only their spacing, their arrangement and how fast they move can change.', show: 'rules.2' },
      ],
    },
    {
      chapter: 'Three states of matter',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'three states of matter' }, threeStates('st', 440)],
      lines: [
        { say: 'The three states of matter are solid, liquid and gas. The same substance can be in any of them: water can be ice, liquid water or steam. Here are the same particles in each state.', show: ['step', 'st', 'st.labels'] },
        { say: 'From one state to another, only the arrangement and movement of the particles change.' },
        { say: 'In a solid, the particles are packed closely together, usually in a regular pattern. Strong forces hold each one in place, so they can only vibrate about fixed positions.', focus: 'st.s' },
        { say: 'In a liquid, the particles are still close together and touching, but arranged randomly. The forces are weaker, so they can slide past one another.', focus: 'st.l' },
        { say: 'In a gas, the particles are far apart compared with their size, and the forces between them are very weak. They move quickly in all directions, in straight lines, until they hit something.', focus: 'st.g' },
      ],
    },
    {
      chapter: 'Naming a state',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'naming a state' },
        { kind: 'text', id: 'q', size: 'md', md: 'In a sample of a substance, the particles are **touching** one another but are **not in any pattern**, and they keep **changing places** with their neighbours. Which state is the substance in?' },
        {
          kind: 'bullets',
          id: 'steps',
          items: ['The particles are touching, so it is a solid or a liquid, not a gas.', 'No pattern, and they change places, so they are not held in fixed positions.', 'The substance is a **liquid**.'],
        },
      ],
      lines: [
        { say: 'Let’s use the model. In a sample, the particles are touching one another but are not in any pattern, and they keep changing places with their neighbours. Which state is the substance in?', show: ['step', 'q'] },
        { say: 'The particles are touching, so it is a solid or a liquid, not a gas.', show: 'steps.0' },
        { say: 'They are not in a pattern, and they change places, so they are not held in fixed positions, as in a solid.', show: 'steps.1' },
        { say: 'So the substance is a liquid.', show: 'steps.2' },
      ],
    },
    {
      chapter: 'Solid particles still move',
      layout: 'split',
      left: [{ kind: 'step', id: 'step', n: 4, label: 'solid particles still move' }, followOne('v', 'solid', 40)],
      right: [{ kind: 'callout', id: 'oops', tone: 'mistake', title: 'Particles in a solid still move', md: 'A solid stays still, but its particles **vibrate** all the time. They just cannot leave their positions. The particles of every substance are always moving.' }],
      lines: [
        { say: 'Because a solid stays still, it is tempting to say that its particles do not move.', show: ['step', 'oops', 'v'] },
        { say: 'In fact, they vibrate all the time. Follow the yellow particle: it shakes back and forth, but it never leaves its position. The particles of every substance are always moving.', show: 'v.trail', focus: 'v.trail' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which statement describes the particles in a **solid**, such as an iron nail?',
          choices: ['They do not move at all.', 'They vibrate about fixed positions.', 'They slide past one another.', 'They are far apart, with very weak forces between them.'],
          answer: 1,
          working: 'Strong forces hold the particles of a solid in place, so they vibrate about fixed positions. They still move: the particles of every substance are always moving.',
        },
      ],
      lines: [
        { say: 'Your turn. Which statement describes the particles in a solid, such as an iron nail? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B: they vibrate about fixed positions. Choice A is the common mistake, since all particles are always moving. C describes a liquid, and D a gas.', show: 'q.answer' },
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
            ['tiny particles', '→', 'always moving', '·', 'attract'],
            ['spacing', '·', 'arrangement', '·', 'speed', '→', { text: 'never size', on: true }],
            ['solid', '→', 'vibrate', '·', 'liquid', '→', 'slide', '·', 'gas', '→', 'fast'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The particle model says that all matter is made of tiny particles that are always moving and attract one another.', show: ['step', 'recap.0'] },
        { say: 'Only their spacing, their arrangement and their speed can change, never their size.', show: 'recap.1' },
        { say: 'Solid particles are close, in a pattern, and vibrate. Liquid particles are close but random, and slide. Gas particles are far apart and fast.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the glass',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the glass', md: 'Moving particles explain both.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['vapour', '→', 'cold glass', '→', 'drops'], ['fast water particles', '→', { text: 'escape the surface', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the glass. The air holds water particles moving as a gas, and when they hit the cold glass they slow down and cling together as drops.', show: ['end', 'ans.0'] },
        { say: 'Inside, the fastest water particles at the surface keep escaping into the air, so the water slowly evaporates. One idea explains both. In part two, the model explains the properties of each state. See you there!', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
