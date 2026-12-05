import type { Explainer } from '@/video/script.ts';
import { speedSpread } from './lib/cx-particles.ts';

const video: Explainer = {
  id: 'cx-7-4',
  lessonId: 'cx-7-4',
  title: 'The Maxwell–Boltzmann Distribution',
  style: 'paper',
  thumbnail: false,
  summary:
    'The Maxwell–Boltzmann distribution shows how many gas molecules have each energy. It starts at the origin, peaks at the most probable energy and never meets the axis. Only molecules beyond the activation energy can react. A higher temperature flattens the curve and moves it right, with the same area, so many more molecules exceed the activation energy; a catalyst lowers the activation energy instead.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The Maxwell–Boltzmann distribution', md: 'Molecules at many speeds.', question: 'Which ones can react?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['slow', '·', 'middling', '·', { text: 'fast', on: true }]] },
      ],
      lines: [
        { say: 'In a flask of gas, the molecules do not all move at the same speed.', show: 'hook' },
        { say: 'A few crawl, most move at a middling speed, and a few race.', show: 'x' },
        { say: 'Which of them can react, and how do temperature and catalysts change that?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will read a Maxwell Boltzmann distribution.' },
      ],
    },
    {
      chapter: 'Reading the curve',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'reading the curve' },
        { kind: 'bullets', id: 'b', items: ['Starts at the origin: no molecule has zero energy', 'The peak is the most probable energy', 'Never meets the axis: there is no maximum energy', 'Area under the curve = the number of molecules'] },
      ],
      lines: [
        { show: 'step', say: 'The graph plots the number of molecules against their energy, for a gas at one temperature.' },
        { say: 'It starts at the origin, because no molecule has zero energy.', show: 'b.0' },
        { say: 'Its peak is the most probable energy. The mean is a little to the right, because of the long tail.', show: 'b.1' },
        { say: 'The curve never meets the energy axis, because there is no maximum energy.', show: 'b.2' },
        { say: 'And the area under the curve is the total number of molecules.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Activation energy',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'activation energy' }, { kind: 'callout', id: 'def', tone: 'definition', title: 'Activation energy', md: 'The minimum energy that colliding particles need to react. Only the molecules to the **right** of $E_a$ on the curve can react.' }],
      lines: [
        { say: 'The activation energy is the minimum energy colliding particles need to react.', show: ['step', 'def'] },
        { say: 'Only the molecules to the right of it on the curve can react. Most collisions fail, because most molecules have less energy than that.' },
      ],
    },
    {
      chapter: 'The spread, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the spread, up close' }, speedSpread('ms')],
      lines: [
        { say: 'Here are real gas molecules, moving at two temperatures. Each one has its own speed, and every collision changes it, so the speeds are always spread out.', show: ['step', 'ms', 'ms.labels', 'ms.thermo'] },
        { say: 'Under each box, the bars count how many molecules are moving at each speed right now, and the faster a molecule moves, the more energy it has. Very few are almost still, most are near the middle, and a few are very fast: the same shape as the curve.', show: 'ms.spread' },
        { say: 'The dashed line marks the speed a molecule needs for its collision to have the activation energy. In the cooler gas, hardly any get past it. In the hotter gas, the peak moves right and spreads out, and many more molecules are beyond the line.' },
      ],
    },
    {
      chapter: 'Temperature and catalysts',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'temperature and catalysts' },
        { kind: 'table', id: 't', head: ['Change', 'Effect on the curve'], rows: [['Higher temperature', 'Peak lower and further right; same area; far more beyond $E_a$'], ['Catalyst', 'Curve unchanged; $E_a$ moves left'], ['Higher concentration', 'Same shape, but taller']] },
      ],
      lines: [
        { say: 'At a higher temperature, the peak moves to the right and gets lower. The area stays the same, because there are the same number of molecules. But the area beyond the activation energy is much larger.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'That is the main reason a small rise in temperature speeds up a reaction so much.' },
        { say: 'A catalyst does not change the curve at all. It gives a route with a lower activation energy, so the line moves left, and more molecules lie beyond it.', show: 't.1', focus: 't.1' },
        { say: 'A higher concentration keeps the same shape, but makes the curve taller, with more molecules in each unit of volume.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'The hotter curve is not bigger', md: 'A hotter curve spreads out but keeps the **same area**. Drawing it higher everywhere would mean more molecules.' }],
      lines: [{ say: 'A common mistake is to draw the hotter curve higher everywhere. It spreads out but keeps the same area, because the number of molecules has not changed.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How does a catalyst change the Maxwell–Boltzmann distribution for a reaction?',
          choices: ['It moves the peak to the right', 'It makes the curve taller', 'It leaves the curve alone and lowers $E_a$', 'It increases the area under the curve'],
          answer: 2,
          working: 'A catalyst provides a route with a **lower activation energy**. The energies of the molecules, and so the curve, are unchanged.',
        },
      ],
      lines: [
        { say: 'Your turn. How does a catalyst change the Maxwell Boltzmann distribution for a reaction? Pause the video and try it.', caption: 'Your turn. How does a catalyst change the Maxwell–Boltzmann distribution for a reaction? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. The curve stays the same, and the activation energy is lowered, so more molecules can react.', show: 'q.answer' },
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
            ['from origin', '·', 'never meets the axis'],
            ['beyond Ea', '→', 'can react'],
            ['hotter', '→', 'lower, wider', '·', 'more beyond Ea'],
            ['catalyst', '→', 'lower Ea', '·', { text: 'same curve', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The curve starts at the origin and never meets the energy axis.', show: ['step', 'recap.0'] },
        { say: 'Only molecules beyond the activation energy can react.', show: 'recap.1' },
        { say: 'A higher temperature gives a lower, wider peak with the same area, and many more molecules beyond the activation energy.', show: 'recap.2' },
        { say: 'And a catalyst lowers the activation energy, leaving the curve unchanged.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the fast few',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the fast few', md: 'Only they get over the barrier.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['energy > Ea', '→', { text: 'reaction', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the fast few. Only molecules with energy beyond the activation energy can react when they collide.', show: ['end', 'ans.0'] },
        { say: 'Heating gives more of them, and a catalyst lowers the bar so more qualify.' },
      ],
    },
  ],
};

export default video;
