import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts): pure water has one kind of particle,
// and salt water has two kinds, moving about among each other without joining.

const WATER = { heavy: 0.2, tone: 'adj', name: 'water' } as const;

/** Pure water beside salt water. */
const kinds: ParticlesEl = {
  kind: 'particles',
  id: 'p',
  boxes: [
    { id: 'pure', state: 'liquid', kinds: [{ n: 50, ...WATER }], width: 12, height: 8, temp: 0.7, label: 'pure: distilled water' },
    { id: 'mix', state: 'liquid', kinds: [{ n: 9, heavy: 0.2, bond: 1.2, tone: 'theta', name: 'salt' }, { n: 41, ...WATER }], cross: 1.8, width: 12, height: 8, temp: 0.7, label: 'mixture: salt water' },
  ],
  clips: {},
  speed: 2,
  seed: 3,
  height: 270,
};

const video: Explainer = {
  id: 'c7-3-1',
  lessonId: 'c7-3-1',
  title: 'Pure Substances and Mixtures',
  style: 'paper',
  thumbnail: 'p',
  summary:
    'A pure substance contains only one substance; a mixture contains two or more substances that are not chemically joined. A pure substance melts and boils at fixed temperatures, while a mixture melts over a range. Mechanical mixtures have parts you can see, suspensions are cloudy and settle, colloids are cloudy and never settle, and solutions are clear and the same all through.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Pure substances and mixtures', md: 'A carton of juice says 100% pure.', question: 'Would a chemist call it pure?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['100% pure juice', '·', 'pure spring water']] },
      ],
      lines: [
        { say: 'Shops love the word pure.', show: 'hook' },
        { say: 'A carton of juice says one hundred percent pure, and a bottle says pure spring water.', show: 'x' },
        { say: 'A chemist means something much stricter by that word. So would a chemist call the juice pure?', show: 'hook.question' },
        { say: 'By the end of this video, you will know what pure means in science, and how to sort mixtures into four kinds.' },
      ],
    },
    {
      chapter: 'Pure or mixture?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'pure or mixture?' },
        kinds,
        { kind: 'callout', id: 'pure', tone: 'definition', title: 'Pure substance', md: 'Contains only **one** substance: distilled water, oxygen, table salt, copper.' },
        { kind: 'callout', id: 'mix', tone: 'definition', title: 'Mixture', md: '**Two or more** substances, **not chemically joined**: air, sea water, soil.' },
      ],
      lines: [
        { say: 'A pure substance contains only one substance, made of only one kind of particle. In distilled water, every particle is a water particle. Distilled water, oxygen gas, table salt and copper are pure substances.', show: ['step', 'p', 'p.labels', 'pure'], focus: 'p.pure' },
        { say: 'A mixture contains two or more substances that are mixed together but not chemically joined. In salt water, the yellow salt particles move about among the blue water particles. Each keeps its own properties, and they can be separated again.', show: 'mix', focus: 'p.mix' },
        { say: 'In everyday talk, pure means nothing added. Pure orange juice has nothing added, but it is still a mixture of water, sugars, acids and much more. And tap water has minerals dissolved in it, so only distilled water is pure.' },
      ],
    },
    {
      chapter: 'A test for purity',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'a test for purity' },
        { kind: 'table', id: 't', head: ['Sample', 'Melts', 'So it is…'], rows: [['A', 'sharply at 122 °C', 'pure'], ['B', 'from 110 °C to 118 °C', 'a mixture']] },
      ],
      lines: [
        { say: 'Melting points give us a test. A pure solid melts sharply, at one exact temperature. A mixture melts gradually, over a range of temperatures.', show: ['step', 't'] },
        { say: 'Sample A melts sharply at one hundred and twenty-two degrees, so it is pure.', focus: 't.0' },
        { say: 'Sample B starts to melt at one hundred and ten degrees and is not fully melted until one hundred and eighteen. It melts over a range, so it is a mixture.', focus: 't.1' },
      ],
    },
    {
      chapter: 'Four kinds of mixture',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'four kinds of mixture' },
        {
          kind: 'table',
          id: 'kinds',
          head: ['Kind', 'See the parts?', 'Clear?', 'Settles?', 'Example'],
          rows: [
            ['mechanical', 'yes', 'separate pieces', 'already apart', 'gravel and sand'],
            ['suspension', 'not at first', 'cloudy', 'yes', 'muddy water'],
            ['colloid', 'no', 'cloudy', 'never', 'milk, fog'],
            ['solution', 'no', 'clear', 'never', 'salt water'],
          ],
        },
      ],
      lines: [
        { say: 'Mixtures are sorted by how well their parts are mixed. In a mechanical mixture, you can see the parts and pick them out, like gravel and sand.', show: ['step', 'kinds'], focus: 'kinds.0' },
        { say: 'A suspension is cloudy, and its parts settle out if it is left to stand, like muddy water.', focus: 'kinds.1' },
        { say: 'A colloid is cloudy too, but its tiny bits are spread so finely that they never settle, like milk or fog.', focus: 'kinds.2' },
        { say: 'And a solution is one substance dissolved completely in another. It is usually clear, it looks the same all through, and it never separates by standing.', focus: 'kinds.3' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A mixture looks cloudy, but even after a week nothing has settled. What kind of mixture is it?',
          choices: ['A colloid', 'A solution', 'A suspension', 'A mechanical mixture'],
          answer: 0,
          working: 'It is cloudy, so not a solution. Nothing settles, so not a suspension. Cloudy and never settling: a colloid.',
        },
      ],
      lines: [
        { say: 'Your turn. A mixture looks cloudy, but even after a week nothing has settled. What kind of mixture is it? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, a colloid. It is cloudy, so it is not a solution, and nothing settles, so it is not a suspension.', show: 'q.answer' },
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
            ['pure substance', '→', 'only one substance'],
            ['mixture', '→', 'two or more, not joined'],
            ['pure', '→', 'one melting point', '·', 'mixture', '→', 'a range'],
            ['mechanical', '·', 'suspension', '·', 'colloid', '·', 'solution'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A pure substance contains only one substance.', show: ['step', 'recap.0'] },
        { say: 'A mixture contains two or more substances that are not chemically joined.', show: 'recap.1' },
        { say: 'A pure substance melts at one fixed temperature, and a mixture melts over a range.', show: 'recap.2' },
        { say: 'And mixtures can be mechanical mixtures, suspensions, colloids or solutions.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the juice',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the juice', md: 'Juice holds water, sugars, acids and more.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['juice', '→', 'many substances', '→', { text: 'a mixture', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the juice. It contains water, several sugars, acids, vitamins and flavours, so it holds many substances.', show: ['end', 'ans.0'] },
        { say: 'To a chemist that makes it a mixture. On the carton, pure only means nothing has been added, and spring water is a mixture too, because it has minerals dissolved in it. Next, you will look closely at solutions.' },
      ],
    },
  ],
};

export default video;
