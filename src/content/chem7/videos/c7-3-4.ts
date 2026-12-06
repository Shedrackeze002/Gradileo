import type { Explainer, ParticleBox, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts): the same lump of sugar dropped into
// water in two boxes at once, with one thing different. The simulation runs faster than usual
// (`speed`), as real dissolving takes minutes.

/** A sugar lump in water, held until it is dropped in. */
const cup = (id: string, label: string, temp = 0.7): ParticleBox => ({
  id,
  state: 'liquid',
  kinds: [{ n: 14, bond: 1.5, heavy: 0.2, tone: 'theta', name: 'sugar' }, { n: 44, heavy: 0.2, tone: 'adj', name: 'water' }],
  lump: true,
  hold: true,
  cross: 1.8,
  width: 12,
  height: 9,
  temp,
  label,
});

/** The same lump in still water and in stirred water. */
const stirring: ParticlesEl = {
  kind: 'particles',
  id: 's',
  boxes: [cup('a', 'not stirred', 0.6), cup('b', 'stirred', 0.6)],
  clips: { go: { phases: [{ dur: 1, release: ['a', 'b'], stir: { b: 2 } }, { dur: 11 }, { dur: 1, stir: { b: 0 } }] } },
  speed: 4,
  seed: 5,
  height: 420,
};

/** The same lump in cold water and in hot water. */
const heating: ParticlesEl = {
  kind: 'particles',
  id: 'h',
  boxes: [cup('a', 'cold water', 0.55), cup('b', 'hot water', 0.85)],
  clips: { go: { phases: [{ dur: 1, release: ['a', 'b'] }, { dur: 12 }] } },
  speed: 4,
  seed: 11,
  height: 420,
};

const video: Explainer = {
  id: 'c7-3-4',
  lessonId: 'c7-3-4',
  title: 'How Fast Things Dissolve',
  style: 'paper',
  thumbnail: 's',
  summary:
    'Stirring, heating the solvent and using smaller pieces all make a solid dissolve faster. They change the rate, not how much can dissolve in total. In a fair test, change only the independent variable, measure the dependent variable, and keep the controlled variables the same; repeat and average to make results more reliable.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The rate of dissolving', md: 'Sugar in hot tea and in iced tea.', question: 'Why does it vanish faster in the hot one?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['hot tea', '·', 'iced tea', '·', 'same sugar']] },
      ],
      lines: [
        { say: 'We stir sugar into tea without thinking about it.', show: 'hook' },
        { say: 'Drop the same sugar into hot tea and into iced tea, and watch.', show: 'x' },
        { say: 'It vanishes far faster in the hot one. Why, and what else could speed it up?', show: 'hook.question' },
        { say: 'By the end of this video, you will know what changes the rate of dissolving, and how to design a fair test to find out.' },
      ],
    },
    {
      chapter: 'Stirring',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'stirring' }, stirring],
      lines: [
        { show: 'step', say: 'The rate of dissolving is how quickly a solute dissolves. We measure it by timing how long a fixed mass takes to dissolve: the shorter the time, the faster the rate.' },
        { say: 'Here are two identical lumps of sugar, about to go into the same water. We will stir one of them.', show: ['s', 's.labels'] },
        { say: 'Watch the count under each box. Stirring sweeps the water past the lump, bringing fresh water particles to the sugar and carrying the dissolved sugar away, so the stirred lump dissolves much faster.', play: 's.go', show: 's.count', focus: 's.b' },
      ],
    },
    {
      chapter: 'Heating',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'heating' }, heating],
      lines: [
        { say: 'Now two more identical lumps, one in cold water and one in hot water. Look how much faster the water particles move in the hot water.', show: ['step', 'h', 'h.labels'] },
        { say: 'In the hot water, the particles move faster, so they hit the sugar more often and harder, and pull it apart sooner. The sugar in the hot water dissolves faster.', play: 'h.go', show: 'h.count', focus: 'h.b' },
      ],
    },
    {
      chapter: 'Three ways to dissolve faster',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'three ways to dissolve faster' },
        {
          kind: 'bullets',
          id: 'ways',
          items: [
            '**Stirring** brings fresh solvent to the solid.',
            '**Heating** makes solvent particles move faster and hit harder.',
            '**Smaller pieces** have more surface touching the solvent.',
          ],
        },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Faster is not more', md: 'Stirring makes sugar dissolve **faster**, but it does not let **more** dissolve. That is the solubility.' },
      ],
      lines: [
        { say: 'So stirring helps, because it brings fresh solvent to the solid and carries dissolved particles away.', show: ['step', 'ways.0'] },
        { say: 'Heating the solvent helps, because its particles move faster, so they hit the solid more often and harder.', show: 'ways.1' },
        { say: 'And smaller pieces help, because they have more surface touching the solvent. Granulated sugar dissolves faster than a sugar cube of the same mass.', show: 'ways.2' },
        { say: 'But faster is not more. Stirring does not let more sugar dissolve in total. That limit is the solubility, which depends on temperature.', show: 'oops' },
      ],
    },
    {
      chapter: 'Fair tests',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'fair tests' },
        {
          kind: 'table',
          id: 'vars',
          head: ['Variable', 'Meaning'],
          rows: [
            ['independent', 'the one thing you change on purpose'],
            ['dependent', 'what you measure, to see the effect'],
            ['controlled', 'everything else, kept the same'],
          ],
        },
      ],
      lines: [
        { say: 'To find out whether one thing really changes the rate, we change only that one thing, and keep everything else the same. This is a fair test.', show: ['step', 'vars'] },
        { say: 'The independent variable is the one thing you change on purpose.', focus: 'vars.0' },
        { say: 'The dependent variable is what you measure, to see the effect.', focus: 'vars.1' },
        { say: 'And the controlled variables are everything else that could affect the result, which you keep the same.', focus: 'vars.2' },
      ],
    },
    {
      chapter: 'Designing a test',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'designing a test' },
        { kind: 'text', id: 'plan', md: 'Does the **temperature** of water change how fast salt dissolves?' },
        { kind: 'bullets', id: 'ans', items: ['Independent: the **temperature** of the water.', 'Dependent: the **time** to dissolve.', 'Controlled: mass of salt, volume of water, grain size, stirring.'] },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'Repeat and average', md: 'One odd reading then has less effect, so the result is more reliable.' },
      ],
      lines: [
        { say: 'Fatima wants to find out whether the temperature of water changes how fast salt dissolves.', show: ['step', 'plan'] },
        { say: 'The temperature is what Fatima changes, so it is the independent variable. The time the salt takes to dissolve is what she measures, so it is the dependent variable.', show: ['ans.0', 'ans.1'] },
        { say: 'Fatima must keep the mass of salt, the volume of water, the size of the grains and the stirring the same. These are the controlled variables.', show: 'ans.2' },
        { say: 'Repeating each test and averaging the times makes the result more reliable, because one odd reading has less effect.', show: 'tip' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A student times how long sugar takes to dissolve with and without stirring. What is the dependent variable?',
          choices: ['Whether the water is stirred', 'The volume of water', 'The time the sugar takes to dissolve', 'The mass of sugar'],
          answer: 2,
          working: 'The dependent variable is what is measured: the time. Stirring is the independent variable; the volume and mass are controlled.',
        },
      ],
      lines: [
        { say: 'Your turn. A student times how long sugar takes to dissolve, with and without stirring. What is the dependent variable? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, the time to dissolve, because that is what is measured. Stirring is the independent variable, and the volume and mass are controlled.', show: 'q.answer' },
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
            ['stir', '·', 'heat', '·', 'smaller pieces', '→', 'faster'],
            ['rate changes', '·', { text: 'total does not', on: true }],
            ['change one variable', '→', 'measure another'],
            ['controlled variables', '→', 'keep the same'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Stirring, heating the solvent and using smaller pieces all make a solid dissolve faster.', show: ['step', 'recap.0'] },
        { say: 'They change the rate, not how much can dissolve in total.', show: 'recap.1' },
        { say: 'In a fair test, change only the independent variable, and measure the dependent variable.', show: 'recap.2' },
        { say: 'And keep the controlled variables the same.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the tea',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the tea', md: 'Hot water particles move faster.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['hot', '→', 'faster particles', '→', { text: 'sugar pulled away sooner', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the tea. In hot tea the water particles move faster, so they knock into the sugar more often and carry its particles away sooner.', show: ['end', 'ans.0'] },
        { say: 'To prove it fairly, we would change only the temperature, and keep the amount of sugar, the volume of tea and the stirring the same. Next, you will start separating mixtures.' },
      ],
    },
  ],
};

export default video;
