import type { Explainer, ParticleBox, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts): ions in water, held so loosely that
// they never clump.

/** A solution with this many hydrogen ions among the water molecules. */
const solution = (id: string, ions: number, label: string): ParticleBox => ({
  id,
  state: 'gas',
  width: 10,
  height: 9,
  temp: 0.5,
  kinds: [
    { n: ions, bond: 0.05, heavy: 0, size: 0.8, tone: 'bad', name: 'hydrogen ion' },
    { n: 30, bond: 0.05, heavy: 0, tone: 'adj', name: 'water' },
  ],
  tally: { kinds: [0], label: 'hydrogen ions' },
  label,
});

/** The same volume of two acids, one pH unit apart: ten times as many hydrogen ions in the lower. */
const tenfold: ParticlesEl = {
  kind: 'particles',
  id: 'ph',
  boxes: [solution('a', 10, 'pH 2'), solution('b', 1, 'pH 3')],
  clips: {},
  key: true,
  height: 420,
};

const video: Explainer = {
  id: 'c9-4-2',
  lessonId: 'c9-4-2',
  title: 'The pH Scale',
  style: 'paper',
  thumbnail: 'ph',
  summary:
    'The pH scale runs from 0 to 14: below 7 is acidic, 7 is neutral and above 7 is alkaline. The lower the pH, the more acidic, and the higher, the more alkaline. Each step of 1 is a tenfold change, so 2 steps is 100 times.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The pH scale', md: 'Lemon juice is about pH 2. Tomato juice is about pH 4.', question: 'How many times more acidic is the lemon?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['lemon pH 2', '·', 'tomato pH 4']] },
      ],
      lines: [
        { say: 'Mildly acidic and strongly alkaline are useful words, but chemists want a number.', show: 'hook' },
        { say: 'Lemon juice has a pH of about two, and tomato juice about four.', show: 'x' },
        { say: 'Two steps apart sounds small. So how many times more acidic is the lemon juice?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the pH scale, and how to compare two pH values.' },
      ],
    },
    {
      chapter: 'The pH scale',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the pH scale' },
        {
          kind: 'table',
          id: 'ph',
          head: ['pH', 'Example', 'Universal indicator'],
          rows: [
            ['1', 'stomach acid', 'red'],
            ['3', 'vinegar, cola', 'orange'],
            ['5', 'black coffee', 'yellow'],
            ['7', 'pure water', 'green'],
            ['9', 'baking soda solution', 'blue'],
            ['13', 'oven cleaner', 'purple'],
          ],
        },
      ],
      lines: [
        { say: 'The pH scale measures how acidic or alkaline a solution is. It usually runs from zero to fourteen.', show: ['step', 'ph'] },
        { say: 'A pH below seven is acidic, and the lower the pH, the more strongly acidic. Stomach acid is about one, and turns universal indicator red. Vinegar and cola are about three.', show: ['ph.0', 'ph.1', 'ph.2'], focus: 'ph.1' },
        { say: 'A pH of exactly seven is neutral. Pure water is seven, and universal indicator is green.', show: 'ph.3', focus: 'ph.3' },
        { say: 'A pH above seven is alkaline, and the higher the pH, the more strongly alkaline. Oven cleaner is about thirteen, and turns universal indicator purple.', show: ['ph.4', 'ph.5'], focus: 'ph.5' },
        { say: 'You can measure pH with universal indicator and a colour chart, or more precisely with an electronic pH meter.' },
      ],
    },
    {
      chapter: 'Comparing pH',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'comparing pH' },
        { kind: 'callout', id: 'ten', tone: 'definition', title: 'A tenfold scale', md: 'Each step of **1** on the pH scale is a **tenfold** change.' },
        { kind: 'math', id: 'ex', size: 'md', lines: ['\\text{pH } 2 \\text{ vs pH } 4: \\; 4 - 2 = 2 \\text{ steps}', '10^2 = 100 \\text{ times more acidic}'] },
      ],
      lines: [
        { say: 'Here is the surprising part. Each step of one on the pH scale is a tenfold change. A solution of pH three is ten times more acidic than one of pH four.', show: ['step', 'ten'] },
        { say: 'Lemon juice has a pH of two, and tomato juice a pH of four. The difference is two steps.', show: 'ex.0' },
        { say: 'Two steps means ten times ten, so lemon juice is one hundred times more acidic.', show: 'ex.1' },
        { say: 'Be careful not to get this backwards. A lower number means more acidic, so pH two is more acidic than pH five.' },
      ],
    },
    {
      chapter: 'Ten times, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'ten times, up close' }, tenfold],
      lines: [
        { say: 'Here is what a tenfold change looks like. Both boxes hold the same volume of solution. On the left the pH is two, and on the right it is three.', show: ['step', 'ph', 'ph.labels', 'ph.key'] },
        { say: 'Count the red hydrogen ions moving among the water molecules. The pH two solution has ten of them for every one in the pH three solution.', show: 'ph.tally' },
        { say: 'That is all pH measures: how many hydrogen ions there are. One step down the scale means ten times as many, so the solution is ten times more acidic.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How many times more acidic is a solution of pH 3 than one of pH 6?',
          choices: ['3 times', '1000 times', '30 times', '300 times'],
          answer: 1,
          working: '6 − 3 = 3 steps, and $10^3 = 1000$.',
        },
      ],
      lines: [
        { say: 'Your turn. How many times more acidic is a solution of pH three than one of pH six? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Six take away three is three steps, and ten times ten times ten is one thousand. So it is a thousand times more acidic.', show: 'q.answer' },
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
            ['0–6', '→', 'acidic', '·', '7', '→', 'neutral', '·', '8–14', '→', 'alkaline'],
            ['lower', '→', 'more acidic', '·', 'higher', '→', 'more alkaline'],
            ['one step', '=', '× 10', '·', 'two steps', '=', { text: '× 100', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The pH scale runs from zero to fourteen. Below seven is acidic, seven is neutral, and above seven is alkaline.', show: ['step', 'recap.0'] },
        { say: 'The lower the pH, the more acidic, and the higher, the more alkaline.', show: 'recap.1' },
        { say: 'And each step of one is a tenfold change, so two steps is a hundred times.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the lemon',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the lemon', md: 'Each step is ten times.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['pH 4', '→', 'pH 2', '=', '10 × 10', '=', { text: '100 times', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the lemon. Each step down the pH scale makes a solution ten times more acidic.', show: ['end', 'ans.0'] },
        { say: 'From four down to two is two steps, so ten times ten. Lemon juice is about a hundred times more acidic than tomato juice. Next, you will see acids and alkalis cancel each other out.' },
      ],
    },
  ],
};

export default video;
