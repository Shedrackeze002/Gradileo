import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { along, block, force, segment } from './lib/mx-mechanics.ts';

const top: [number, number] = along([0, 0], 30, 6);
const foot = along([0, 0], 30, 3.2);
const mid = along(foot, 120, 0.45);

const video: Explainer = {
  id: 'mx-13-3',
  lessonId: 'mx-13-3',
  title: 'Inclined Planes',
  style: 'paper',
  thumbnail: 'sl',
  summary: 'On a slope at angle α, resolve parallel and perpendicular to the slope: the weight gives mg sin α down the slope and mg cos α into it, and R = mg cos α. On a smooth 30° slope, a = g sin 30° = 4.9 m/s². On a rough slope with μ = 0.2, a 5 kg particle sliding down has friction of about 8.49 N up the slope and a ≈ 3.20 m/s². For a particle on a slope joined over a pulley to a hanging one, write F = ma for each and add.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Inclined planes', md: 'A block rests on a gentle slope, but slides on a steep one.', question: 'At what angle does it start to slide?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['gentle', '→', 'stays', '·', 'steep', '→', 'slides']] },
      ],
      lines: [
        { say: 'On a slope, gravity still pulls straight down, but an object can only move along the slope.', show: 'hook' },
        { say: 'A block rests happily on a gentle slope. Tilt the slope more, and at some point the block starts to slide.', show: 'x' },
        { say: 'Nothing about the block has changed, only the angle. So at what angle does it start to slide?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to resolve forces along and at right angles to a slope, with and without friction.' },
      ],
    },
    {
      chapter: 'Resolving on a slope',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'resolving on a slope' },
        figure('sl', [
          segment('base', [0, 0], [top[0], 0], { tone: 'muted' }),
          segment('slope', [0, 0], top, { tone: 'ink' }),
          block('p', foot, 1.2, 0.9, { angle: 30 }),
          force('w', mid, -90, 2, 'mg'),
          force('down', mid, 210, 1, 'mg\\sin\\alpha', { tone: 'opp', dashed: true, place: 'above left' }),
          force('into', mid, 300, 1.73, 'mg\\cos\\alpha', { tone: 'adj', dashed: true, place: 'below right' }),
          force('r', along(foot, 120, 0.9), 120, 1.4, 'R', { tone: 'good' }),
          { points: { O: [0, 0], E: [2, 0] }, items: [{ kind: 'angle', id: 'ang', at: 'O', from: 'E', to: 'slope-b', label: '\\alpha', tone: 'theta' }] },
        ], 460),
      ],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'On a slope at α', md: 'The weight $mg$ gives $mg\\sin\\alpha$ **down the slope** and $mg\\cos\\alpha$ **into the slope**.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['R = mg\\cos\\alpha'] },
      ],
      lines: [
        { say: 'An inclined plane is a flat surface at an angle alpha to the horizontal. A particle on it has its weight, m g, acting straight down.', show: ['step', 'sl.base', 'sl.slope', 'sl.ang', 'sl.p', 'sl.w'] },
        { say: 'Resolve the weight along the slope and at right angles to it. The part down the slope is m g sine alpha.', show: ['sl.down', 'def'], focus: 'sl.down' },
        { say: 'The part into the slope is m g cos alpha.', show: 'sl.into', focus: 'sl.into' },
        { say: 'The normal reaction R is at right angles to the slope. Nothing moves into the slope, so R balances that part of the weight: R equals m g cos alpha.', show: ['sl.r', 'm'], focus: ['sl.r', 'm'] },
      ],
    },
    {
      chapter: 'Smooth and rough slopes',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'smooth and rough slopes' },
        { kind: 'math', id: 's', size: 'md', lines: ['\\text{Smooth, } 30^\\circ: \\ mg\\sin 30^\\circ = ma \\;\\Rightarrow\\; a = 4.9\\text{ m/s}^2'] },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{Rough, } \\mu = 0.2,\\ 5\\text{ kg}: \\ R = 5(9.8)\\cos 30^\\circ \\approx 42.4\\text{ N}', '\\text{Friction} = 0.2R \\approx 8.49\\text{ N up the slope}', '24.5 - 8.49 = 5a \\;\\Rightarrow\\; a \\approx 3.20\\text{ m/s}^2'] },
        { kind: 'callout', id: 'mis', tone: 'mistake', title: 'Friction is always against the motion', md: 'Sliding down: friction acts **up** the slope. Moving up: it acts **down** the slope.' },
      ],
      lines: [
        { say: 'A particle is released on a smooth slope at thirty degrees. Down the slope, the only force is m g sine thirty, so m g sine thirty equals m "a".', show: ['step', 's'], focus: 's' },
        { say: 'The mass cancels, so "a" is g sine thirty, which is four point nine metres per second per second, whatever the mass.' },
        { say: 'Now a rough slope. A particle of mass five kilograms slides down a thirty degree slope with mu equal to zero point two. At right angles to the slope, R is five g cos thirty, about forty two point four newtons.', show: 'm.0', focus: 'm.0' },
        { say: 'The particle slides down, so friction acts up the slope, and it is limiting: zero point two R, about eight point four nine newtons.', show: 'm.1', focus: 'm.1' },
        { say: 'Along the slope, twenty four point five minus eight point four nine equals five "a", so "a" is about three point two zero metres per second per second.', show: 'm.2', focus: 'm.2' },
        { say: 'Friction changes direction with the motion. A box pushed up a slope has friction acting down the slope; once it slides back, friction acts up the slope.', show: 'mis' },
      ],
    },
    {
      chapter: 'A slope and a pulley',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'a slope and a pulley' },
        { kind: 'text', id: 'q', md: '$A$ ($4$ kg) is on a smooth slope with $\\tan\\alpha = \\tfrac{3}{4}$, joined over a smooth pulley at the top to $B$ ($6$ kg) hanging freely.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\sin\\alpha = \\tfrac{3}{5}, \\quad \\cos\\alpha = \\tfrac{4}{5}', 'A: \\ T - 4g\\left(\\tfrac{3}{5}\\right) = 4a \\qquad B: \\ 6g - T = 6a', '3.6g = 10a \\;\\Rightarrow\\; a \\approx 3.53\\text{ m/s}^2', 'T = 6(9.8 - 3.528) \\approx 37.6\\text{ N}'] },
      ],
      lines: [
        { say: 'Particle "A", of mass four kilograms, is on a smooth slope with tan alpha equal to three quarters. A string runs over a smooth pulley at the top to particle B, of mass six kilograms, hanging freely.', show: ['step', 'q'] },
        { say: 'A right-angled triangle with sides three and four has a hypotenuse of five, so sine alpha is three fifths and cos alpha is four fifths, exactly.', show: 'm.0', focus: 'm.0' },
        { say: 'Write F equals m "a" for each particle in its own direction. "A" moves up the slope: T minus four g times three fifths equals four "a". B moves down: six g minus T equals six "a".', show: 'm.1', focus: 'm.1' },
        { say: 'Adding removes T: three point six g equals ten "a", so "a" is about three point five three metres per second per second.', show: 'm.2', focus: 'm.2' },
        { say: 'Then from B, the tension is about thirty seven point six newtons.', show: 'm.3', focus: 'm.3' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A particle slides down a smooth slope at $20^\\circ$ to the horizontal. Find its acceleration. Take $g = 9.8$ m/s².',
          choices: ['$3.35$ m/s²', '$9.21$ m/s²', '$9.8$ m/s²', '$4.9$ m/s²'],
          answer: 0,
          working: '$a = g\\sin 20^\\circ = 9.8 \\times 0.342 \\approx 3.35$ m/s².',
        },
      ],
      lines: [
        { say: 'Your turn. A particle slides down a smooth slope at twenty degrees to the horizontal. Find its acceleration. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. On a smooth slope, "a" equals g sine alpha: nine point eight times sine twenty, about three point three five metres per second per second. Choice B uses cos instead of sine.', show: 'q.answer' },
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
            ['resolve', '→', 'along the slope', '·', 'at right angles'],
            ['mg sin α', 'down', '·', 'mg cos α', 'into'],
            ['friction', '≤', 'μR', '·', 'against motion'],
            ['connected', '→', 'F = ma each', '→', 'add'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. On a slope, resolve along the slope and at right angles to it.', show: ['step', 'recap.0'] },
        { say: 'The weight gives m g sine alpha down the slope, and m g cos alpha into it.', show: 'recap.1' },
        { say: 'Friction is at most mu R, and always against the motion.', show: 'recap.2' },
        { say: 'And for connected particles, write F equals m "a" for each one in its own direction, then add.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the block',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the block', md: 'It slides when tan α is bigger than μ.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['mg sin α', '>', 'μ mg cos α', '→', { text: 'tan α > μ', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the block. Down the slope, the weight’s component is m g sine alpha. Friction can hold back at most mu times m g cos alpha.', show: ['end', 'ans.0'] },
        { say: 'The block slides when the first is bigger. Divide both by m g cos alpha, and the mass and gravity cancel: it slides when tan alpha is bigger than mu.' },
        { say: 'So a heavy block and a light block of the same material start to slide at exactly the same angle. In the next lesson, we launch projectiles. See you there!' },
      ],
    },
  ],
};

export default video;
