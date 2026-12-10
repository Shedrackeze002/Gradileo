import { carbonBurning } from '@/video/reactions.ts';
import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts): carbon burning in oxygen. An oxygen
// molecule that hits a hot carbon atom hard enough takes it away as carbon dioxide, and the heat
// given out keeps the rest of the lump hot enough to burn.

/** Heats a box to light it, then leaves it to burn by itself. */
const light = (...ids: string[]) => ({
  phases: [{ dur: 1, heat: Object.fromEntries(ids.map((id) => [id, 2.5])) }, { dur: 2 }, { dur: 1, heat: Object.fromEntries(ids.map((id) => [id, 0.4])) }, { dur: 10 }],
});

const burning: ParticlesEl = {
  kind: 'particles',
  id: 'c',
  boxes: [carbonBurning('b', { label: 'carbon in oxygen' })],
  clips: { light: light('b') },
  thermometers: true,
  height: 440,
};

/** The fire triangle: a lump with no heat, one with no oxygen, and one with all three. */
const triangle: ParticlesEl = {
  kind: 'particles',
  id: 'ft',
  boxes: [carbonBurning('nh', { label: 'no heat' }), carbonBurning('no', { label: 'no oxygen' }, 0), carbonBurning('all', { label: 'fuel, heat and oxygen' })],
  clips: { light: light('no', 'all') },
  thermometers: true,
  height: 300,
};

const video: Explainer = {
  id: 'c8-4-1',
  lessonId: 'c8-4-1',
  title: 'Burning',
  style: 'paper',
  thumbnail: 'c',
  summary:
    'Combustion is a fuel reacting with oxygen, giving out heat and light. Fuels of carbon and hydrogen burn to carbon dioxide and water, and carbon dioxide turns limewater cloudy. Too little oxygen gives poisonous carbon monoxide. A fire needs fuel, heat and oxygen, the fire triangle; remove one to put it out. Never use water on burning oil.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Combustion', md: 'A pan of oil catches fire on the stove.', question: 'Why does a damp cloth work, and water make it worse?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['oil fire', '·', 'damp cloth', '·', 'water']] },
      ],
      lines: [
        { say: 'A gas stove, a campfire and a car engine all depend on burning.', show: 'hook' },
        { say: 'But out of control, burning is dangerous. Picture a pan of oil catching fire on a stove.', show: 'x' },
        { say: 'Firefighters say to smother it with a damp cloth, and never throw water on it. Why?', show: 'hook.question' },
        { say: 'By the end of this video, you will know what burning is, what it makes, and how fires are put out.' },
      ],
    },
    {
      chapter: 'Combustion',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'combustion' },
        { kind: 'math', id: 'eq', size: 'md', lines: ['\\text{methane} + \\text{oxygen} \\rightarrow \\text{carbon dioxide} + \\text{water}'] },
        { kind: 'callout', id: 'co', tone: 'mistake', title: 'Too little oxygen', md: 'Fuels burn incompletely and make **carbon monoxide**, a poisonous gas with no colour or smell.' },
      ],
      lines: [
        { say: 'Combustion is the chemical name for burning. A fuel reacts with oxygen, giving out heat and usually light.', show: ['step', 'eq'] },
        { say: 'Many fuels, like natural gas, petrol and candle wax, are made of carbon and hydrogen. When they burn in plenty of oxygen, the carbon becomes carbon dioxide and the hydrogen becomes water.' },
        { say: 'To test for carbon dioxide, bubble the gas through limewater. If it is carbon dioxide, the limewater turns cloudy.' },
        { say: 'With too little oxygen, fuels burn incompletely and make carbon monoxide, a poisonous gas with no colour or smell. That is why gas heaters and boilers need good air flow and regular checks.', show: 'co' },
      ],
    },
    {
      chapter: 'Burning up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'burning up close' }, burning],
      lines: [
        { say: 'Let’s watch carbon burn. Charcoal is almost pure carbon. Here is a lump of carbon, in purple, with oxygen molecules, in red, all around it. At room temperature, nothing happens.', show: ['step', 'c', 'c.labels', 'c.thermo'] },
        { say: 'Now we heat it. Oxygen molecules that hit the hot carbon hard enough react with it: each carbon atom joins with two oxygen atoms, and leaves as a molecule of carbon dioxide.', play: 'c.light', show: 'c.tally' },
        { say: 'Look at the thermometer. The reaction gives out heat, which keeps the carbon hot enough to go on burning. That is why a fire keeps going once it is lit.', focus: 'c.b' },
      ],
    },
    {
      chapter: 'The fire triangle',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the fire triangle' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Fire triangle', md: 'A fire needs **fuel**, **heat** and **oxygen**. Remove any one side, and the fire goes out.' },
        triangle,
      ],
      lines: [
        { say: 'A fire needs three things at once: fuel, heat and oxygen. These are the three sides of the fire triangle. Take away any one side, and the fire goes out.', show: ['step', 'def'] },
        { say: 'Here are three lumps of carbon. The first has oxygen round it but is not heated. The second is heated, but has no oxygen. The third is heated, with oxygen round it.', show: ['ft', 'ft.labels', 'ft.thermo', 'ft.tally'], play: 'ft.light' },
        { say: 'Only the third burns, because only it has all three sides of the triangle: fuel, heat and oxygen.', focus: 'ft.all' },
      ],
    },
    {
      chapter: 'Putting fires out',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'putting fires out' },
        {
          kind: 'table',
          id: 'tri',
          head: ['Method', 'Side removed'],
          rows: [
            ['spraying water on burning wood', 'heat'],
            ['a fire blanket over a pan', 'oxygen'],
            ['turning off the gas', 'fuel'],
          ],
        },
      ],
      lines: [
        { say: 'Spraying water on burning wood cools it, so it removes the heat.', show: ['step', 'tri', 'tri.0'], focus: 'tri.0' },
        { say: 'A fire blanket over a burning pan cuts off the oxygen.', show: 'tri.1', focus: 'tri.1' },
        { say: 'And turning off the gas supply removes the fuel.', show: 'tri.2', focus: 'tri.2' },
        { say: 'Never throw water on a burning pan of oil. The water sinks below the hot oil and boils instantly, and the steam throws burning oil out of the pan.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Firefighters cut a wide strip of trees out of a forest, ahead of a wildfire. Which side of the fire triangle does this remove?',
          choices: ['heat', 'oxygen', 'carbon dioxide', 'fuel'],
          answer: 3,
          working: 'The trees are what burns. With no trees in the strip, the fire runs out of fuel when it reaches it.',
        },
      ],
      lines: [
        { say: 'Your turn. Firefighters cut a wide strip of trees out of a forest, ahead of a wildfire. Which side of the fire triangle does this remove? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, fuel. The trees are what burns, so when the fire reaches the cleared strip, it runs out of fuel.', show: 'q.answer' },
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
            ['fuel', '+', 'oxygen', '→', 'heat and light'],
            ['carbon fuel', '→', 'CO₂', '+', 'water'],
            ['too little oxygen', '→', { text: 'carbon monoxide', on: true }],
            ['fuel', '·', 'heat', '·', 'oxygen', '→', 'remove one'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Combustion is a fuel reacting with oxygen, giving out heat and light.', show: ['step', 'recap.0'] },
        { say: 'Fuels of carbon and hydrogen burn to make carbon dioxide and water.', show: 'recap.1' },
        { say: 'With too little oxygen, they make poisonous carbon monoxide.', show: 'recap.2' },
        { say: 'And a fire needs fuel, heat and oxygen, so removing any one puts it out.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the pan',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the pan', md: 'The cloth cuts off the oxygen.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['damp cloth', '→', 'no oxygen', '→', { text: 'fire out', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the pan. A damp cloth covers it and cuts off the oxygen, so one side of the fire triangle is gone and the fire dies.', show: ['end', 'ans.0'] },
        { say: 'Water is far denser than oil, so it sinks to the bottom of the hot pan, boils instantly and throws burning oil into the air, which makes the fire much worse. Next, you will see a much slower reaction with oxygen: rusting.' },
      ],
    },
  ],
};

export default video;
