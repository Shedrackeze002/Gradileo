import type { CircleEl, Explainer } from '@/video/script.ts';

// Lesson 3.2, part 2: vertical circles. The ball is the lesson's: 0.5 kg on a string of 1 m, which
// passes the top at 5 m/s, where the tension is 7.6 N. Energy is conserved on the way down
// (src/video/circle.ts), so it reaches the bottom at 8.01 m/s, where the tension is 37.0 N (the
// lesson rounds that speed to 8 m/s, and gets 36.9 N). The loop is the lesson's too: a radius of
// 10 m, where the slowest speed at the top is √(9.81 × 10) = 9.90 m/s.

/** Half a turn of the ball from the top to the bottom, and of the car round its loop, in seconds. */
const HALF = 0.4894453;
const LOOP = 4.0767263;

/** The lesson's ball on a string, in a circle that stands upright. It starts at the top. */
const ball = (id: string, over: Partial<CircleEl> = {}): CircleEl => ({
  kind: 'circle',
  id,
  bodies: [{ id: 'ball', mass: 0.5, r: 1, speed: 5, at: 90, tone: 'adj' }],
  by: 'string',
  vertical: true,
  span: 1.48,
  forceScale: 6.5,
  velocityScale: 12.5,
  height: 520,
  poster: 'round',
  clips: {
    round: { phases: [{ dur: 4 * HALF, slow: 4.5 }] },
    down: { phases: [{ dur: HALF, slow: 6 }] },
    up: { phases: [{ dur: HALF, slow: 6 }] },
    on: { phases: [{ dur: 6 * HALF, slow: 3.5 }] },
  },
  ...over,
});

/** The lesson's roller coaster loop: at the top, the car has the slowest speed that keeps it on the track. */
const coaster: CircleEl = {
  kind: 'circle',
  id: 'loop',
  bodies: [{ id: 'car', mass: 500, label: '', r: 10, speed: Math.sqrt(9.81 * 10), at: 90, shape: 'car', tone: 'opp' }],
  by: 'track',
  vertical: true,
  span: 15.5,
  forceScale: 0.0062,
  velocityScale: 4.4,
  height: 520,
  clips: {
    once: { phases: [{ dur: LOOP, slow: 1.4 }] },
    down: { phases: [{ dur: LOOP / 2, slow: 1.4 }] },
  },
};

const video: Explainer = {
  id: 'p20-3-2-b',
  lessonId: 'p20-3-2',
  title: 'Centripetal Force, Part 2: Vertical Circles',
  style: 'paper',
  thumbnailTitle: 'Vertical Circles',
  thumbnail: 'swing',
  summary:
    'In a vertical circle, the weight helps to turn the object at the top and works against the turn at the bottom. Watch the tension in a string change as a ball goes round, find it at the highest and the lowest point, and find the slowest speed that keeps a roller coaster on its loop.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Vertical Circles', md: 'On a loop, you feel heavy at the bottom and light at the top.', question: 'Why does the loop change how heavy you feel?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['bottom', '→', 'heavy', '·', 'top', '→', 'light']] },
      ],
      lines: [
        { say: 'Ride a roller coaster through a loop, and something strange happens.', show: 'hook' },
        { say: 'You are pressed hard into your seat at the bottom, and you feel almost weightless at the top.', show: 'x' },
        { say: 'Your mass has not changed. So why does the loop change how heavy you feel?', show: 'hook.question' },
        { say: 'The rule is the same one we used for flat circles: the net force towards the centre is m v squared over r. What changes is the part that the weight plays. By the end of this video, you will be able to answer the question.' },
      ],
    },
    {
      chapter: 'A circle that stands upright',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'a circle that stands upright' }, ball('swing')],
      lines: [
        { say: 'Here is a ball of half a kilogram on a string one metre long, whirled in a vertical circle. Two forces act on it: the tension in the string, and its weight.', show: ['step', 'swing', 'swing.force'] },
        { say: 'Watch them as the ball goes round, in slow motion. The weight always points straight down, and never changes. The tension always points to the centre, and it changes a great deal.', play: 'swing.round' },
        { say: 'The speed changes too. The ball slows down as it climbs and speeds up as it falls, so it is slowest at the top and fastest at the bottom.', show: 'swing.velocity', play: 'swing.round' },
        { say: 'To find the tension at any point, add up the forces towards the centre, and set the total equal to m v squared over r.' },
      ],
    },
    {
      chapter: 'At the top and at the bottom',
      layout: 'split',
      leftWidth: 540,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'at the top and at the bottom' }, ball('ball')],
      right: [
        {
          kind: 'math',
          id: 'tb',
          size: 'md',
          lines: ['\\text{Top:}\\quad \\brand{F_T} + \\hyp{mg} = \\dfrac{mv^2}{r}', '\\brand{F_T} = 12.5 - 4.905 = \\brand{7.6\\ \\text{N}}', '\\text{Bottom:}\\quad \\brand{F_T} - \\hyp{mg} = \\dfrac{mv^2}{r}', '\\brand{F_T} = 32.1 + 4.905 = \\brand{37.0\\ \\text{N}}'],
        },
      ],
      lines: [
        { say: 'Start at the highest point, where this ball is moving at five metres per second. Here the centre is below the ball. So the tension and the weight both point towards the centre, and they add.', show: ['step', 'ball', 'ball.force', 'ball.velocity', 'tb.0'] },
        { say: 'The weight is 0.5 times 9.81, which is 4.905 newtons. The two forces must add up to m v squared over r, which is 0.5 times five squared, over one: 12.5 newtons. So the tension is only 7.6 newtons. At the top, the weight helps to turn the ball.', show: 'tb.1' },
        { say: 'Now let the ball swing down to the lowest point. It has fallen through the height of the circle, so it is faster: just over eight metres per second.', play: 'ball.down' },
        { say: 'Here the centre is above the ball. The tension points towards the centre, but the weight points away from it. So the net force towards the centre is the tension minus the weight.', show: 'tb.2' },
        { say: 'This time the string must hold the ball up, and turn it as well. Here m v squared over r is 32.1 newtons. Add the weight, and the tension is 37 newtons. That is almost five times the tension at the top.', show: 'tb.3' },
        { say: 'So the weight helps at the top, and opposes at the bottom. Draw the forces at each point before you write an equation.', play: 'ball.on' },
      ],
    },
    {
      chapter: 'The slowest speed at the top',
      layout: 'split',
      leftWidth: 540,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'the slowest speed at the top' }, coaster],
      right: [{ kind: 'math', id: 'min', size: 'md', lines: ['\\hyp{mg} = \\dfrac{mv^2}{r}', '\\thc{v = \\sqrt{gr}}', 'v = \\sqrt{9.81 \\times 10} = \\good{9.90\\ \\text{m/s}}'] }],
      lines: [
        { say: 'A roller coaster car goes round a vertical loop of radius ten metres. Nothing holds it against the track. So why does it not fall at the top?', show: ['step', 'loop', 'loop.velocity'] },
        { say: 'At the top, the weight and the push of the track both point down, towards the centre. Together they must equal m v squared over r. The slower the car goes, the less the track has to push.', show: 'loop.force' },
        { say: 'At the slowest possible speed, the track does not push at all. Gravity alone is the centripetal force: m g equals m v squared over r.', show: 'min.0' },
        { say: 'The mass cancels, and the speed is the square root of g r. For this loop, that is 9.90 metres per second, whatever the mass of the car.', show: ['min.1', 'min.2'] },
        { say: 'Watch the car go round at exactly that speed. At the top, only its weight acts. At the bottom, where it is fastest, the track pushes up with six times its weight.', play: 'loop.once' },
        { say: 'Any slower at the top, and the car would leave the track before it got there.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A 2 kg ball on a string is whirled in a vertical circle of radius 0.5 m. It passes the lowest point at 4 m/s. Use $g = 9.81\\ \\text{N/kg}$. What is the tension in the string at the lowest point?',
          choices: ['$83.6\\ \\text{N}$', '$64\\ \\text{N}$', '$44.4\\ \\text{N}$', '$19.6\\ \\text{N}$'],
          answer: 0,
          working: 'At the lowest point the weight points away from the centre: $F_T - mg = \\dfrac{mv^2}{r}$. So $F_T = \\dfrac{2 \\times 4^2}{0.5} + 2 \\times 9.81 = 64 + 19.62 = 83.6\\ \\text{N}$.',
        },
      ],
      lines: [
        { say: 'Your turn. A two kilogram ball on a string is whirled in a vertical circle of radius half a metre. It passes the lowest point at four metres per second. What is the tension in the string there? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'At the lowest point, the weight points away from the centre, so the tension is m v squared over r, plus the weight. That is sixty-four, plus 19.62: 83.6 newtons. That is choice A. Sixty-four newtons leaves out the weight.', show: 'q.answer' },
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
            ['net force to centre', '=', 'm v² ÷ r'],
            ['top', '→', 'T + m g'],
            ['bottom', '→', 'T − m g'],
            [{ text: 'slowest at the top', on: true }, '=', '√(g r)'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a vertical circle, add up the forces towards the centre, and set the total equal to m v squared over r.', show: ['step', 'recap.0'] },
        { say: 'At the top, the weight points to the centre, so it helps: tension plus weight.', show: 'recap.1' },
        { say: 'At the bottom, the weight points away from the centre, so it opposes: tension minus weight.', show: 'recap.2' },
        { say: 'And the slowest speed at the top is the square root of g r, when gravity alone does the turning.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the loop',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the loop', md: 'The seat pushes harder at the bottom.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['bottom', '→', 'seat pushes', '=', 'm g + m v² ÷ r'], ['top', '→', 'seat pushes', '=', 'm v² ÷ r − m g']] },
      ],
      lines: [
        { say: 'Now back to the loop. What you feel as your weight is really the push of the seat on you.', show: ['end', 'ans.0'] },
        { say: 'At the bottom, the centre of the loop is above you. The seat must hold you up and also supply the force towards the centre, so it pushes harder than your weight, and you feel heavy.', show: 'ans.1' },
        { say: 'At the top, the centre is below you, and your own weight already does part of the turning, so the seat pushes less, and you feel light. At exactly the square root of g r, the seat would not push at all.' },
      ],
    },
  ],
};

export default video;
