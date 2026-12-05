import type { Explainer, MotionBody, MotionEl, ParticlesEl } from '@/video/script.ts';
import { collision } from '@/video/motion.ts';

// The collision is worked out from the forces the two particles put on each other while they
// touch (src/video/motion.ts); the gas is simulated (src/video/particles.ts).

const fast: MotionBody = { id: 'a', shape: 'ball', mass: 1, x: 0.8, v: 3, label: 'A', tone: 'adj' };
const slow: MotionBody = { id: 'b', shape: 'ball', mass: 1, x: 2.6, v: 1, label: 'B', tone: 'opp' };

/** A fast particle catches a slow one of the same mass: they swap speeds, and keep all their energy. */
const bump: MotionEl = {
  kind: 'motion',
  id: 'c',
  span: [0, 8],
  bodies: [fast, slow],
  velocityScale: 34,
  poster: 'hit',
  clips: { hit: { reset: true, phases: collision(fast, slow, { type: 'bounce', after: 1.1, hidden: true }) } },
  height: 300,
};

/** A gas, with one particle followed in yellow: a zigzag of short straight lines. */
const path: ParticlesEl = {
  kind: 'particles',
  id: 'z',
  boxes: [{ id: 'b', state: 'gas', width: 10, height: 9, temp: 1.6, kinds: [{ n: 30, bond: 0.15, heavy: 0 }], follow: 5 }],
  clips: {},
  height: 440,
};

const video: Explainer = {
  id: 'c20-2-1-b',
  lessonId: 'c20-2-1',
  title: 'Gases and the Kinetic Molecular Theory, Part 2: Inside the Theory',
  style: 'paper',
  thumbnailTitle: 'Inside the Theory',
  thumbnail: 'z',
  summary:
    'Kinetic energy is the energy of motion, ½mv². Collisions in a gas are elastic: no kinetic energy is lost overall, so the particles keep moving. An ideal gas follows the theory exactly, and a real gas is mostly empty space, with fast particles that zigzag between collisions.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Collisions in a gas', md: 'A bouncing ball slows down and stops.', question: 'Why do gas particles never run down?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['ball', '→', 'lower bounces', '·', 'gas', '→', 'never stops']] },
      ],
      lines: [
        { say: 'Drop a rubber ball, and each bounce is a little lower than the last, until it stops.', show: 'hook' },
        { say: 'Gas particles hit the walls of their container billions of times a second.', show: 'x' },
        { say: 'Yet a sealed gas never runs down. Why not?', show: 'hook.question' },
        { say: 'By the end of this part, you will understand kinetic energy, elastic collisions, and the ideal gas.' },
      ],
    },
    {
      chapter: 'Kinetic energy',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'kinetic energy' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Kinetic energy', md: '**Kinetic energy** is the energy a particle has because it is moving.' },
        { kind: 'math', id: 'm', size: 'xl', lines: ['E_\\text{k} = \\tfrac{1}{2}mv^2'] },
        { kind: 'text', id: 'note', size: 'md', align: 'center', md: '$m$ is the mass of the particle, and $v$ is its speed.' },
      ],
      lines: [
        { say: 'Kinetic energy is the energy a particle has because it is moving.', show: ['step', 'def'] },
        { say: 'A particle of mass m, moving at speed v, has kinetic energy E k equals one half m v squared.', caption: 'A particle of mass m, moving at speed v, has kinetic energy Eₖ = ½mv².', show: ['m', 'note'] },
        { say: 'So a particle has more kinetic energy the faster it moves, and the heavier it is.' },
      ],
    },
    {
      chapter: 'Elastic collisions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'elastic collisions' },
        bump,
        {
          kind: 'math',
          id: 'ke',
          size: 'md',
          lines: [
            '\\text{before: } \\tfrac{1}{2}(1)(3^2) + \\tfrac{1}{2}(1)(1^2) = 4.5 + 0.5 = 5\\ \\text{J}',
            '\\text{after: } \\tfrac{1}{2}(1)(1^2) + \\tfrac{1}{2}(1)(3^2) = 0.5 + 4.5 = 5\\ \\text{J}',
          ],
        },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Elastic collision', md: 'No kinetic energy is lost overall: one particle may speed up and the other slow down, but their **total** stays the same.' },
      ],
      lines: [
        { say: 'In an elastic collision, no kinetic energy is lost overall.', show: ['step', 'def'] },
        { say: 'Here a fast particle, at three metres per second, catches a slow one, at one metre per second. Both have a mass of one kilogram. Watch them collide.', show: ['c', 'c.velocity'], play: 'c.hit', playDelay: 0.8 },
        { say: 'Afterwards, the first has slowed down and the second has sped up: they have swapped speeds. Their total kinetic energy is five joules before the collision, and five joules after.', show: ['ke', 'ke.0', 'ke.1'] },
        { say: 'The theory treats every collision in a gas, between particles or with the walls, as elastic. So, unlike the rubber ball, the particles never run down. They keep moving.' },
      ],
    },
    {
      chapter: 'An ideal gas',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'an ideal gas' }, { kind: 'callout', id: 'def', tone: 'definition', title: 'Ideal gas', md: 'An imaginary gas that follows the kinetic molecular theory **exactly**: its particles take up **no space** of their own and **neither attract nor repel** each other.' }],
      lines: [
        { say: 'An ideal gas is an imaginary gas that follows the kinetic molecular theory exactly. Its particles take up no space of their own, and neither attract nor repel each other.', show: ['step', 'def'] },
        { say: 'No real gas is quite like that, but many real gases come close to it under everyday conditions.' },
      ],
    },
    {
      chapter: 'Mostly empty space',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'mostly empty space' }, path],
      right: [
        {
          kind: 'table',
          id: 't',
          head: ['$18\\ \\text{g}$ of water', 'Space it fills'],
          rows: [
            ['liquid', 'about $18\\ \\text{mL}$'],
            ['steam at $100^\\circ\\text{C}$', 'about $30\\ \\text{L}$'],
          ],
        },
        { kind: 'text', id: 'fast', size: 'md', md: 'In air at room temperature, molecules move at **hundreds of metres per second**, and collide **billions of times a second**.' },
      ],
      lines: [
        { say: 'The second idea says that a gas is mostly empty space. About eighteen grams of liquid water fills about eighteen millilitres.', show: ['step', 'z', 't', 't.0'] },
        { say: 'Boiled to steam at one hundred degrees Celsius and normal air pressure, the same molecules fill about thirty litres: well over a thousand times as much space.', show: 't.1' },
        { say: 'The molecules have not grown. The gaps between them have.' },
        { say: 'The particles are fast, too. At room temperature, the molecules in air move at hundreds of metres per second.', show: 'fast' },
        { say: 'But each one collides with others billions of times a second, so its path is a zigzag of very short straight lines.', show: 'z.trail', focus: 'z.trail' },
      ],
    },
    {
      chapter: 'Misreading the theory',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'misreading the theory' },
        {
          kind: 'callout',
          id: 'oops',
          tone: 'mistake',
          title: 'Misreading the theory',
          md: 'Gas particles do **not** stand still until the gas is heated, and do **not** slow down each time they hit the walls. Most of a gas is **empty space**, not particles. And ideal gas particles do **not** attract each other at all.',
        },
      ],
      lines: [
        { say: 'Watch out for these misreadings. Gas particles do not stand still until the gas is heated. And they do not slow down each time they hit the walls: their collisions lose no kinetic energy overall.', show: ['step', 'oops'] },
        { say: 'Most of the volume of a gas is not taken up by the particles themselves: it is empty space. And the particles of an ideal gas do not attract each other at all.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which statement is part of the kinetic molecular theory of an ideal gas?',
          choices: [
            'Gas particles slow down a little every time they hit the walls, until they stop.',
            'Most of the volume of a gas is taken up by the particles themselves.',
            'Gas particles attract each other strongly, which keeps them close together.',
            'Gas particles are very small compared with the distances between them.',
          ],
          answer: 3,
          working: 'A gas is mostly empty space: its particles are tiny compared with the gaps between them. Collisions lose no kinetic energy overall, and ideal gas particles do not attract each other.',
        },
      ],
      lines: [
        { say: 'Your turn. Which statement is part of the kinetic molecular theory of an ideal gas? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Gas particles are very small compared with the distances between them. Choice A is wrong, because collisions lose no kinetic energy overall, so the particles never slow to a stop.', show: 'q.answer' },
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
            ['kinetic energy', '=', '½mv²'],
            ['elastic collision', '→', 'total KE kept'],
            ['ideal gas', '→', 'no volume', '·', 'no attraction'],
            ['mostly empty', '→', { text: 'fast zigzags', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Kinetic energy is the energy of motion, one half m v squared.', caption: 'So, to recap. Kinetic energy is the energy of motion, ½mv².', show: ['step', 'recap.0'] },
        { say: 'In an elastic collision, the total kinetic energy stays the same, so gas particles keep moving.', show: 'recap.1' },
        { say: 'An ideal gas follows the theory exactly: its particles take up no space and do not attract each other.', show: 'recap.2' },
        { say: 'And a gas is mostly empty space, with fast particles that zigzag between collisions.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the ball',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the ball', md: 'Gas collisions are elastic.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['ball', '→', 'loses energy', '·', 'gas particle', '→', { text: 'keeps it', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the ball. Each bounce turns some of its kinetic energy into heat and sound, so it slowly stops.', show: ['end', 'ans.0'] },
        { say: 'Collisions between gas particles, and with the walls, are elastic. The total kinetic energy stays the same, so the particles keep moving forever at a steady temperature. In part three, you will use the theory to explain how gases behave. See you there!' },
      ],
    },
  ],
};

export default video;
