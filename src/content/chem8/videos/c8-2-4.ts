import type { Explainer, ParticleBox, ParticlesEl, Tone } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts). Four alkali metals are warmed together,
// always at the same temperature. Their atoms hold on to one another less tightly down the group,
// so rubidium's rows break up into a liquid first, then potassium's, sodium's and lithium's last.

const metal = (id: string, name: string, tone: Tone, bond: number): ParticleBox => ({
  id,
  state: 'solid',
  width: 6,
  height: 7,
  n: 18,
  kinds: [{ n: 18, bond, tone, name }],
  label: name,
});

const melting: ParticlesEl = {
  kind: 'particles',
  id: 'mt',
  boxes: [metal('li', 'lithium', 'good', 3.5), metal('na', 'sodium', 'opp', 2.1), metal('k', 'potassium', 'brand', 1.35), metal('rb', 'rubidium', 'hyp', 0.85)],
  clips: { warm: { phases: [{ dur: 12, heat: { li: 0.95, na: 0.95, k: 0.95, rb: 0.95 } }, { dur: 2 }] } },
  thermometers: true,
  height: 380,
};


const video: Explainer = {
  id: 'c8-2-4',
  lessonId: 'c8-2-4',
  title: 'Patterns in the Periodic Table',
  style: 'paper',
  thumbnailTitle: 'Periodic Table Patterns',
  thumbnail: 'mp',
  summary:
    'Properties change in a steady trend down a group, so you can predict the next element. The melting points of the alkali metals fall down the group, and caesium melts at about 29 °C. Alkali metals get more reactive down the group, but halogens get less reactive. Each element’s uses depend on its properties.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Trends in the periodic table', md: 'Lithium, sodium and potassium melt at lower and lower temperatures.', question: 'Can we predict where rubidium melts?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Li 181 °C', '·', 'Na 98 °C', '·', 'K 63 °C', '·', 'Rb ?']] },
      ],
      lines: [
        { say: 'Mendeleev predicted elements nobody had ever seen, and you can make predictions too.', show: 'hook' },
        { say: 'Lithium melts at about one hundred and eighty-one degrees, sodium at about ninety-eight, and potassium at about sixty-three.', show: 'x' },
        { say: 'Rubidium comes next in the group. Can we predict where it melts?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to follow a trend one step further, and see how properties decide what elements are used for.' },
      ],
    },
    {
      chapter: 'Trends',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'trends' },
        {
          kind: 'table',
          id: 'mp',
          head: ['Alkali metal', 'Melting point (°C)'],
          rows: [
            ['lithium', '181'],
            ['sodium', '98'],
            ['potassium', '63'],
            ['rubidium', '39'],
            ['caesium', '?'],
          ],
        },
      ],
      lines: [
        { say: 'A trend is a steady change in a property from one element to the next down a group. If you know the trend, you can predict the property of the next element.', show: ['step', 'mp'] },
        { say: 'Here are the melting points of the alkali metals. Lithium melts at one hundred and eighty-one degrees, sodium at ninety-eight, potassium at sixty-three, and rubidium at thirty-nine.', show: ['mp.0', 'mp.1', 'mp.2', 'mp.3'] },
        { say: 'The melting point falls down the group, and it falls by less each time: eighty-three, then thirty-five, then twenty-four. So the next fall should be smaller still, about ten degrees.' },
        { say: 'That predicts about twenty-nine degrees for caesium. The real value is twenty-eight and a half degrees, so caesium would melt on a hot day.', show: 'mp.4', focus: 'mp.4' },
      ],
    },
    {
      chapter: 'Melting, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'melting, up close' }, melting],
      lines: [
        { say: 'Why does the melting point fall? Let’s warm four alkali metals together, up close, so they are always at the same temperature.', show: ['step', 'mt', 'mt.labels', 'mt.thermo'] },
        { say: 'As the temperature rises, rubidium’s atoms break out of their rows first, then potassium’s, then sodium’s. Lithium holds on longest.', play: 'mt.warm' },
        { say: 'Down the group, the atoms hold on to one another less tightly, so less heat is needed to melt the metal. That is why the melting point falls.' },
      ],
    },
    {
      chapter: 'Elements at work',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'elements at work' },
        {
          kind: 'table',
          id: 'uses',
          head: ['Element', 'Use', 'Property'],
          rows: [
            ['copper', 'electrical wires', 'conducts, ductile'],
            ['aluminium', 'aircraft bodies', 'strong, low density'],
            ['gold', 'phone contacts', 'conducts, never tarnishes'],
            ['argon', 'light bulbs', 'unreactive'],
          ],
        },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Trends can go either way', md: 'Reactivity **rises** down group 1 but **falls** down group 17.' },
      ],
      lines: [
        { say: 'Reactivity follows trends too, but take care with the direction. Alkali metals get more reactive down group one, while halogens get less reactive down group seventeen.', show: ['step', 'oops'] },
        { say: 'The way an element is used depends on its properties. Copper conducts electricity and can be drawn into wires, so it is used for electrical wiring.', show: ['uses', 'uses.0'], focus: 'uses.0' },
        { say: 'Aluminium is strong and has a low density, so it is used for aircraft bodies.', show: 'uses.1', focus: 'uses.1' },
        { say: 'Gold conducts and never tarnishes, so it coats the contacts inside phones. And argon is unreactive, so it fills light bulbs.', show: ['uses.2', 'uses.3'], focus: 'uses.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Fluorine is at the top of group 17 and iodine is lower down. Which is more reactive?',
          choices: ['iodine, because reactivity rises down every group', 'they are equally reactive', 'neither: halogens do not react', 'fluorine, because halogens get less reactive down the group'],
          answer: 3,
          working: 'Halogens get less reactive down group 17, so fluorine, at the top, is the most reactive.',
        },
      ],
      lines: [
        { say: 'Your turn. Fluorine is at the top of group seventeen, and iodine is lower down. Which is more reactive? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Halogens get less reactive down the group, so fluorine, at the top, is the most reactive of them all.', show: 'q.answer' },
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
            ['trend', '→', 'steady change down a group'],
            ['one step further', '→', { text: 'predict', on: true }],
            ['alkali metals', '↑', 'reactive', '·', 'halogens', '↓'],
            ['properties', '→', 'jobs'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A trend is a steady change in a property down a group.', show: ['step', 'recap.0'] },
        { say: 'Follow the trend one step further, and you can predict the next element.', show: 'recap.1' },
        { say: 'Alkali metals get more reactive down the group, but halogens get less reactive.', show: 'recap.2' },
        { say: 'And each element is used for a job that suits its properties.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to rubidium',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to rubidium', md: 'The melting point keeps falling.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Rb', '→', 'below 63 °C', '·', 'actual', '≈', { text: '39 °C', on: true }]] },
      ],
      lines: [
        { say: 'Now back to rubidium. Each step down the group, the melting point drops, so rubidium should melt below sixty-three degrees.', show: ['end', 'ans.0'] },
        { say: 'Its real melting point is about thirty-nine degrees, so it would melt on a very hot day. The trend got us there. Next, you will learn the difference between physical and chemical changes.' },
      ],
    },
  ],
};

export default video;
