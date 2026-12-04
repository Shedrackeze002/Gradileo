import type { Explainer, MotionBody, MotionEl, MotionPhase } from '@/video/script.ts';

// A sample of the paper style (4 December 2026), made after the owner shared a reference video he
// wants Gradileo's videos to feel like. It teaches the same lesson as p30-1-1 (momentum), written
// the new way: a question to open, one example carried through (a truck and a tennis ball),
// numbered steps, a puzzle, a recap and a short story to close. The carts and their momentum bars
// are the same motion elements as p30-1-1, drawn on the light page.

const SPAN: [number, number] = [0, 9.6];

/** One cart rolling at a steady velocity: 2 kg at 3 m/s. */
const one: MotionEl = {
  kind: 'motion',
  id: 'sim',
  span: SPAN,
  height: 330,
  bodies: [{ id: 'cart', shape: 'cart', mass: 2, x: 1.2, v: 3, label: '2 kg', tone: 'brand', width: 1.3 }],
  momentumMax: 10,
  momentumTotal: false,
  clips: { roll: { phases: [{ dur: 2.4 }] } },
};

/** Two carts that roll towards each other: +4 and −3, so the total is +1. */
const opposite: MotionEl = {
  kind: 'motion',
  id: 'sim',
  span: [0, 14],
  height: 400,
  bodies: [
    { id: 'blue', shape: 'cart', mass: 2, x: 1.6, v: 2, label: '2 kg', tone: 'adj', width: 1.4 },
    { id: 'orange', shape: 'cart', mass: 3, x: 12.4, v: -1, label: '3 kg', tone: 'opp', width: 1.7 },
  ],
  momentumMax: 6,
  momentumMin: -4,
  velocityScale: 30,
  clips: { roll: { phases: [{ dur: 2.7 }] } },
};

const WALL_X = 8.7;
/** A wall: a block so massive that it takes momentum without visibly moving. */
const wall = (id: string, lane: number, label = 'Wall'): MotionBody => ({ id, shape: 'block', mass: 1e6, x: WALL_X, width: 0.5, label, tone: 'hyp', lane, fixed: true });
/** A 0.5 kg ball that rolls in at 4 m/s. */
const thrown = (id: string, label: string, lane: number, tone: 'adj' | 'opp'): MotionBody => ({ id, shape: 'ball', mass: 0.5, x: 1.4, v: 4, label, tone, lane });
/** Seconds for the ball to reach the wall: its edge meets the face of the wall. */
const REACH = (WALL_X - 0.25 - 0.3 - 1.4) / 4;
const TOUCH = 0.04;
/** The moment at the wall, in slow motion: the wall changes each ball's velocity from 4 m/s to `after`. */
const hit = (after: Record<string, number>, flash: [string, string]): MotionPhase => ({
  dur: TOUCH,
  slow: 8,
  contact: flash,
  forces: Object.entries(after).map(([on, v]) => ({ on, name: 'Wall', n: (0.5 * (v - 4)) / TOUCH, hidden: true })),
});

/** A ball that bounces beside a lump of clay that sticks. */
const bounceOrStick: MotionEl = {
  kind: 'motion',
  id: 'sim',
  span: SPAN,
  height: 600,
  lanes: [{ label: 'A ball that bounces' }, { label: 'Clay that sticks' }],
  bodies: [thrown('ball', 'Ball', 0, 'adj'), wall('wall', 0), thrown('clay', 'Clay', 1, 'opp'), wall('wall2', 1, '')],
  momentumMax: 2.5,
  momentumMin: -2,
  momentumTotal: false,
  velocityScale: 22,
  clips: { go: { phases: [{ dur: REACH }, hit({ ball: -3, clay: 0 }, ['ball', 'wall']), { dur: 1.3 }] } },
};

const video: Explainer = {
  id: 'p30-1-1-paper',
  lessonId: 'p30-1-1',
  title: 'Momentum',
  style: 'paper',
  thumbnail: false,
  summary:
    'A truck and a tennis ball move at the same speed, so why is one so much harder to stop? Momentum puts a number on it: mass times velocity. See it carried by carts on a track, find out why direction matters, and solve the puzzle of a ball that bounces and a lump of clay that sticks.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Momentum', md: 'A truck and a tennis ball, both at 3 m/s.', question: 'Which one would you rather catch?' },
        { kind: 'art', id: 'art', height: 250, items: [{ draw: 'truck', label: '12,000 kg', size: 1.25 }, { draw: 'ball', label: '0.06 kg', size: 1.25 }] },
      ],
      lines: [
        { say: 'Imagine a delivery truck and a tennis ball, both rolling towards you at three metres per second. That is about the speed of a brisk walk.', show: 'hook' },
        { say: 'The truck has a mass of 12,000 kilograms.', show: 'art.0' },
        { say: 'The tennis ball has a mass of just sixty grams.', show: 'art.1' },
        { say: 'Which one would you rather catch?', show: 'hook.question' },
        { say: 'The ball, of course. But they have exactly the same speed, so speed on its own cannot be what makes the truck so dangerous.' },
        { say: 'By the end of this video, you will be able to put a number on that difference. That number is called momentum.' },
      ],
    },
    {
      chapter: 'What momentum is',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 1, label: 'mass × velocity' },
        {
          kind: 'cards',
          id: 'eq',
          rows: [
            ['12,000 kg', '×', '3 m/s', '=', { text: '36,000 kg·m/s', on: true }],
            ['0.06 kg', '×', '3 m/s', '=', { text: '0.18 kg·m/s', tone: 'adj', on: true }],
          ],
        },
        {
          kind: 'bars',
          id: 'bars',
          items: [
            { label: 'Truck', value: 36000, note: '36,000 kg·m/s' },
            { label: 'Tennis ball', value: 0.18, tone: 'adj', note: '0.18 kg·m/s, too small to see' },
          ],
        },
      ],
      lines: [
        { say: "Momentum is an object's mass multiplied by its velocity.", show: 'step' },
        { say: 'For the truck, that is 12,000 kilograms, times three metres per second, which is 36,000 kilogram metres per second.', show: 'eq.0' },
        { say: 'For the tennis ball, it is 0.06 kilograms, times three, which is 0.18 kilogram metres per second.', show: 'eq.1' },
        { say: 'Put the two side by side, and the difference is enormous.', show: ['bars.0', 'bars.1'] },
        { say: 'The truck carries two hundred thousand times as much momentum as the ball, at the same speed. That is the difference you could feel before you knew its name.' },
        { say: 'So momentum depends on two things together: how much mass is moving, and how fast it moves. Double either one, and the momentum doubles.' },
      ],
    },
    {
      chapter: 'The formula',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'p = m v' }, { kind: 'math', id: 'pmv', size: 'lg', lines: ['p = m \\times v'] }, one],
      lines: [
        { say: 'Physicists write momentum with the letter p. So the rule is p equals m times v: mass times velocity.', show: ['step', 'pmv'] },
        { say: 'Here it is on a track. This cart has a mass of two kilograms, and it rolls to the right at three metres per second.', show: ['sim', 'sim.velocity'], play: 'sim.roll', playDelay: 1.2 },
        { say: 'Two times three is six, so its momentum is six kilogram metres per second. The bar under the track shows it.', show: 'sim.bars' },
        { say: 'Momentum is measured in kilogram metres per second, so the mass must be in kilograms. And anything at rest has no momentum at all, however heavy it is.', focus: 'sim.cart' },
      ],
    },
    {
      chapter: 'Momentum has a direction',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 3, label: 'it has a direction' },
        opposite,
        { kind: 'math', id: 'sum', size: 'md', lines: ['p_{\\text{total}} = \\adj{2 \\times 2} + \\opp{3 \\times (-1)} = \\adj{4} + \\opp{(-3)} = +1\\ \\text{kg·m/s}'] },
      ],
      lines: [
        { say: 'Momentum points the same way as the velocity. Along a straight track, we choose one direction as positive. Here, that is to the right.', show: ['step', 'sim', 'sim.velocity'] },
        { say: 'The blue cart rolls to the right at two metres per second. The orange cart rolls to the left, so its velocity is negative one metre per second.', play: 'sim.roll', playDelay: 0.4 },
        { say: 'Blue has two times two, which is positive four. Orange has three times negative one, which is negative three. Its bar grows to the left of zero.', show: 'sim.bars' },
        { say: 'To find the total momentum, add them with their signs. Four plus negative three is positive one.', show: ['sim.total', 'sum'] },
        { say: 'If you forget the signs and add four and three, you get seven, which is wrong. Give every velocity its sign first, and then add.', focus: 'sum' },
      ],
    },
    {
      chapter: 'Bounce or stick',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a puzzle: bounce or stick?' }, bounceOrStick],
      lines: [
        { say: 'When velocity changes, momentum changes too. The change is the final momentum minus the starting momentum.', show: 'step' },
        { say: 'Here is a puzzle. A rubber ball and a lump of clay, each half a kilogram, hit a wall at four metres per second. The ball bounces, and the clay sticks.', show: ['sim', 'sim.velocity', 'sim.bars'] },
        { say: 'Which one has the bigger change in momentum? Think about it, then watch the bars.', play: 'sim.go', playDelay: 2.2 },
        { say: 'The clay went from positive two to zero, a change of negative two. The ball went from positive two to negative 1.5, a change of negative 3.5.', focus: 'sim.clay' },
        { say: 'The ball wins. The wall has to stop it, and then throw it back. So a bounce always changes momentum by more than a stop.', focus: 'sim.ball' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A 0.2 kg ball moving to the right at 10 m/s hits a wall and bounces straight back at 8 m/s. Take right as positive. What is the change in its momentum?',
          choices: ['$-0.4\\ \\text{kg·m/s}$', '$+0.4\\ \\text{kg·m/s}$', '$-3.6\\ \\text{kg·m/s}$', '$+3.6\\ \\text{kg·m/s}$'],
          answer: 2,
          working: '$u = +10$ and $v = -8$, so $\\Delta p = 0.2 \\times (-8 - 10) = -3.6\\ \\text{kg·m/s}$.',
        },
      ],
      lines: [
        { say: 'Your turn. A ball of 0.2 kilograms moves to the right at ten metres per second. It hits a wall and bounces straight back at eight metres per second. Take right as positive. What is the change in its momentum? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The ball starts at positive ten and ends at negative eight. So the change is 0.2, times negative eight minus ten. That is 0.2 times negative eighteen, which is negative 3.6. That is choice C.', show: 'q.answer' },
      ],
    },
    {
      chapter: 'Recap',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: '✓', label: 'recap' },
        { kind: 'cards', id: 'recap', size: 'md', rows: [[{ text: 'momentum', on: true }, '=', 'mass', '×', 'velocity'], ['give every velocity a sign', '→', 'then add'], ['a bounce', '>', 'a stop']] },
      ],
      lines: [
        { say: 'So, to recap. Momentum is mass times velocity, measured in kilogram metres per second.', show: ['step', 'recap.0'] },
        { say: 'It has a direction, so give every velocity a sign before you add.', show: 'recap.1' },
        { say: 'And an object that bounces back changes its momentum by more than one that only stops.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Where the idea came from',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Principia, 1687', md: 'Newton called it the quantity of motion.' },
        { kind: 'art', id: 'art', height: 200, items: [{ draw: 'apple' }] },
      ],
      lines: [
        { say: 'One last thing. Isaac Newton never called it momentum.', show: 'end' },
        { say: 'In sixteen eighty-seven, in his book the Principia, he called it the quantity of motion, and he defined it just as we did today: the mass and the velocity, taken together.', caption: 'In 1687, in his book the Principia, he called it the quantity of motion, and he defined it just as we did today: the mass and the velocity, taken together.', show: 'art.0' },
        { say: 'More than three hundred years later, it still tells you which one to catch. The ball, not the truck.' },
      ],
    },
  ],
};

export default video;
