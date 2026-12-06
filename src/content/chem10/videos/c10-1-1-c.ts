import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { stateChanges } from './lib/c10-1-figures.ts';
import { coldGlass, stateCycle } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-1-c',
  lessonId: 'c10-1-1',
  title: 'States of Matter and the Particle Model, Part 3: Changes of State',
  style: 'paper',
  thumbnailTitle: 'Changes of State',
  thumbnail: 'p',
  summary:
    'The six changes of state: melting, freezing, evaporation or boiling, condensation, sublimation and deposition. Melting, evaporation, boiling and sublimation take in energy; freezing, condensation and deposition give it out. Dew, frost and dry ice are everyday examples.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Changes of state', md: 'Frost forms on a car window on a cold night.', question: 'How can water vapour skip being a liquid?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['water vapour', '→', 'frost', '·', 'no liquid']] },
      ],
      lines: [
        { say: 'Dew on the grass, frost on a car window, steam from a kettle: each one is a substance changing state.', show: 'hook' },
        { say: 'On a very cold night, frost forms on a car window without any water ever running down the glass.', show: 'x' },
        { say: 'The water vapour turned straight into ice. How can it skip being a liquid?', show: 'hook.question' },
        { say: 'By the end of this part, you will name all six changes of state, and know which ones take in energy.' },
      ],
    },
    {
      chapter: 'Watching a change of state',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'watching a change of state' }, stateCycle('p', 500)],
      right: [
        {
          kind: 'bullets',
          id: 'w',
          items: ['Heat a solid: it **melts**.', 'Keep heating: the liquid **boils**.', 'Cool the gas: it **condenses**.', 'Keep cooling: the liquid **freezes**.'],
        },
      ],
      lines: [
        { say: 'Let’s watch one substance change state. Here are its particles as a solid, vibrating in rows, with a thermometer beside them.', show: ['step', 'p', 'p.thermo'] },
        { say: 'Heat it. The particles vibrate harder, until they break out of their rows and slide past one another. The solid has melted.', show: 'w.0', play: 'p.melt' },
        { say: 'Keep heating. The particles move faster still, until they escape from one another altogether. The liquid has boiled into a gas.', show: 'w.1', play: 'p.boil' },
        { say: 'Now cool it. The gas particles slow down, and when they meet they stick together again. The gas condenses into a liquid.', show: 'w.2', play: 'p.condense' },
        { say: 'Cool it further, and the particles settle back into rows. The liquid freezes. The particles were the same all the way round: only their arrangement and movement changed.', show: 'w.3', play: 'p.freeze' },
      ],
    },
    {
      chapter: 'Six changes of state',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'six changes of state' }, figure('cs', [stateChanges()], 530)],
      lines: [
        { say: 'Heating gives the particles more energy, so they move faster. With enough energy, they overcome some of the forces between them, and the substance changes state. Cooling does the reverse.', show: ['step', 'cs.solid', 'cs.liquid', 'cs.gas'] },
        { say: 'Melting turns a solid into a liquid. Freezing, also called solidifying, turns a liquid into a solid.', show: ['cs.melt', 'cs.freeze'], focus: ['cs.melt', 'cs.freeze'] },
        { say: 'Evaporation turns a liquid into a gas from its surface, at any temperature. Boiling is the same change all through the liquid, with bubbles forming inside it, at one temperature: the boiling point.', show: 'cs.evap', focus: 'cs.evap' },
        { say: 'Condensation turns a gas into a liquid.', show: 'cs.cond', focus: 'cs.cond' },
        { say: 'Sublimation turns a solid straight into a gas, without becoming a liquid first. Deposition is the reverse: a gas turns straight into a solid.', show: ['cs.subl', 'cs.depo'], focus: ['cs.subl', 'cs.depo'] },
      ],
    },
    {
      chapter: 'Energy in or out',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'energy in or out' },
        {
          kind: 'table',
          id: 't',
          head: ['Change', 'From → to', 'Energy'],
          rows: [
            ['melting', 'solid → liquid', '[[opp:taken in]]'],
            ['evaporation or boiling', 'liquid → gas', '[[opp:taken in]]'],
            ['sublimation', 'solid → gas', '[[opp:taken in]]'],
            ['freezing', 'liquid → solid', '[[adj:given out]]'],
            ['condensation', 'gas → liquid', '[[adj:given out]]'],
            ['deposition', 'gas → solid', '[[adj:given out]]'],
          ],
        },
      ],
      lines: [
        { show: 'step', say: 'To move the particles apart, and let them move more freely, energy must be taken in to overcome the forces between them.' },
        { say: 'So melting, evaporation, boiling and sublimation take in energy: the orange arrows.', show: ['t.0', 't.1', 't.2'], focus: ['t.0', 't.1', 't.2'] },
        { say: 'When the particles come back together, the same energy is given out to the surroundings. So freezing, condensation and deposition give out energy: the blue arrows.', show: ['t.3', 't.4', 't.5'], focus: ['t.3', 't.4', 't.5'] },
      ],
    },
    {
      chapter: 'Everyday changes',
      layout: 'split',
      leftWidth: 540,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'everyday changes' }, coldGlass('v', 440)],
      right: [
        {
          kind: 'bullets',
          id: 'ex',
          items: [
            'Droplets on a glass of iced water: **condensation**, giving out energy to the cold glass.',
            'The water left in the glass slowly disappears: **evaporation**.',
            'Dry ice, solid carbon dioxide ($\\ce{CO2}$), turns straight into a gas: **sublimation**.',
            'Frost forms on a cold surface straight from water vapour: **deposition**.',
          ],
        },
      ],
      lines: [
        { say: 'Now the glass of iced water. Water vapour in the air touches the cold glass, gives out energy to it, and condenses into droplets. Here the right-hand wall is the cold glass. Watch the water particles slow down as they touch it, and gather on it.', show: ['step', 'ex.0', 'v', 'v.labels'], play: 'v.cool' },
        { say: 'And the water in the glass slowly evaporates, as the fastest particles at its surface escape into the air.', show: 'ex.1' },
        { say: 'Dry ice, solid carbon dioxide, sublimes: it turns straight into a gas without melting.', show: 'ex.2' },
        { say: 'Frost is the opposite: on a freezing night, water vapour turns straight into ice crystals on a cold surface, by deposition.', show: 'ex.3' },
      ],
    },
    {
      chapter: 'Dew on the grass',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'dew on the grass' },
        { kind: 'text', id: 'q', size: 'md', md: 'On a cool morning, drops of dew form on the grass from the water vapour in the air. Name the change of state, and say whether energy is taken in or given out by the water.' },
        { kind: 'bullets', id: 'steps', items: ['The water starts as a gas (water vapour) and ends as a liquid (dew).', 'Gas → liquid is **condensation**.', 'The particles come closer together and move less freely, so energy is **given out**.'] },
      ],
      lines: [
        { say: 'On a cool morning, dew forms on the grass from the water vapour in the air. Name the change of state, and say whether energy is taken in or given out by the water.', show: ['step', 'q'] },
        { say: 'First, find the starting and final states: the water starts as a gas and ends as a liquid.', show: 'steps.0' },
        { say: 'Gas to liquid is condensation.', show: 'steps.1' },
        { say: 'The particles come closer together and move less freely, so energy is given out.', show: 'steps.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Iodine crystals are warmed gently and give off a purple gas without melting. Name the change of state, and say whether the iodine takes in or gives out energy.',
          choices: ['Sublimation; energy is taken in.', 'Sublimation; energy is given out.', 'Evaporation; energy is taken in.', 'Deposition; energy is given out.'],
          answer: 0,
          working: 'Solid → gas without melting is sublimation. The particles end up far apart and moving freely, so energy is taken in.',
        },
      ],
      lines: [
        { say: 'Your turn. Iodine crystals are warmed gently, and give off a purple gas without melting. Name the change, and say whether the iodine takes in or gives out energy. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. Solid to gas, without melting, is sublimation, and moving the particles apart takes in energy. Evaporation starts from a liquid, so C is wrong.', show: 'q.answer' },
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
            ['melt', '·', 'freeze', '·', 'evaporate', '·', 'condense'],
            ['sublimation', '·', 'deposition', '→', 'solid ⇄ gas'],
            ['melt, evaporate, boil, sublime', '→', 'take in'],
            ['freeze, condense, deposit', '→', { text: 'give out', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Melting and freezing go between solid and liquid. Evaporation or boiling, and condensation, go between liquid and gas.', show: ['step', 'recap.0'] },
        { say: 'Sublimation and deposition go straight between solid and gas.', show: 'recap.1' },
        { say: 'Melting, evaporation, boiling and sublimation take in energy.', show: 'recap.2' },
        { say: 'Freezing, condensation and deposition give it out.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the frost',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the frost', md: 'Vapour can turn straight into a solid.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['gas', '→', 'solid', '=', { text: 'deposition', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the frost. When the glass is below freezing, water vapour that touches it can turn straight into ice crystals. That change is called deposition.', show: ['end', 'ans.0'] },
        { say: 'Like freezing and condensation, deposition gives energy out, and its reverse, sublimation, is how frost can vanish on a sunny morning without melting. In part four, melting and boiling points tell you the state of a substance at any temperature. See you there!' },
      ],
    },
  ],
};

export default video;
