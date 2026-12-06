import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { energyFlow } from './lib/c10-4-figures.ts';
import { hotAndCold } from './lib/c10-particles.ts';

// Energy flowing out of a reaction (exothermic) and into one (endothermic).
const flow = figure(
  'f',
  [
    energyFlow({ name: 'exo', out: true, title: '\\text{exothermic}', note: '\\text{surroundings warm up}' }),
    energyFlow({ name: 'endo', at: [8.4, 0], out: false, title: '\\text{endothermic}', note: '\\text{surroundings cool down}' }),
  ],
  420,
);

const video: Explainer = {
  id: 'c10-4-4',
  lessonId: 'c10-4-4',
  title: 'Energy in Reactions, Part 1: Exothermic and Endothermic',
  style: 'paper',
  thumbnailTitle: 'Exothermic and Endothermic',
  thumbnail: 'f',
  summary:
    'An exothermic change gives out energy to its surroundings, which get warmer, and its energy change is negative. An endothermic change takes energy in, so the surroundings get colder (or energy must be supplied), and its energy change is positive. The temperature change is the final temperature minus the initial temperature.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Exothermic and endothermic', md: 'A hand warmer gets hot. A cold pack turns icy.', question: 'Where does the heat go?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['hand warmer', '→', 'hot', '·', 'cold pack', '→', 'icy']] },
      ],
      lines: [
        { say: 'Snap a hand warmer, and it soon feels hot.', show: 'hook' },
        { say: 'Squeeze an instant cold pack, and it turns icy.', show: 'x' },
        { say: 'Energy moves in both, but in opposite directions. Where does it go?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will be able to classify changes as exothermic or endothermic, and give the sign of the energy change.' },
      ],
    },
    {
      chapter: 'Energy out, energy in',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'energy out, energy in' }, flow],
      lines: [
        { say: 'Chemists split the world in two. The system is the reacting substances. The surroundings are everything else: the water they are dissolved in, the container, the thermometer and the air.', show: ['step', 'f.exo-box', 'f.endo-box'] },
        { say: 'An exothermic change gives out energy to its surroundings, usually as heat. The surroundings get warmer, so the temperature of the mixture rises.', show: ['f.exo-arrows', 'f.exo-title', 'f.exo-note'], focus: 'f.exo-arrows' },
        { say: 'An endothermic change takes in energy from its surroundings. The surroundings get colder, so the temperature falls, or the change keeps going only while energy is supplied: by heating, light or electricity.', show: ['f.endo-arrows', 'f.endo-title', 'f.endo-note'], focus: 'f.endo-arrows' },
      ],
    },
    {
      chapter: 'Watching the temperature',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'watching the temperature' }, hotAndCold('hc', 420)],
      lines: [
        { say: 'Here are two reactions in solution, with a thermometer by each. In both, the two reactants start apart, at the same temperature.', show: ['step', 'hc', 'hc.labels', 'hc.thermo'] },
        { say: 'Mix them. On the left, every pair of particles that reacts gives out energy: the particles speed up, and the temperature rises. That reaction is exothermic.', play: 'hc.mix', focus: 'hc.ex' },
        { say: 'On the right, every pair that reacts takes energy in from the particles around it: they slow down, and the temperature falls. That reaction is endothermic.', focus: 'hc.en' },
      ],
    },
    {
      chapter: 'Everyday examples',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'everyday examples' },
        {
          kind: 'table',
          id: 't',
          head: ['Exothermic', 'Endothermic'],
          rows: [
            ['burning fuels (combustion)', 'photosynthesis (takes in light)'],
            ['respiration in living cells', 'thermal decomposition, such as heating calcium carbonate'],
            ['neutralization of an acid by an alkali', 'splitting water with an electric current'],
            ['a metal reacting with an acid', 'citric acid reacting with sodium hydrogen carbonate'],
            ['a hand warmer: iron reacting with oxygen', 'an instant cold pack: a solid dissolving in water'],
          ],
        },
      ],
      lines: [
        { say: 'Burning fuels, respiration, neutralizing an acid with an alkali, a metal reacting with an acid, and a hand warmer all give out energy. They are exothermic.', show: ['step', 't.0', 't.1', 't.2', 't.3', 't.4'] },
        { say: 'Photosynthesis takes in light, and heating calcium carbonate or splitting water need energy supplied all the time. A cold pack gets cold. These are endothermic.' },
      ],
    },
    {
      chapter: 'The sign of the energy change',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'the sign of the energy change' },
        { kind: 'callout', id: 'k', tone: 'key', title: 'Energy change', md: 'The energy the **system gains**: **negative** for an exothermic reaction, which loses energy to its surroundings, and **positive** for an endothermic one.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['-890\\ \\text{kJ} \\ \\text{means}\\ 890\\ \\text{kJ is given out}'] },
      ],
      lines: [
        { say: 'The energy change of a reaction is the energy the system gains. An exothermic reaction loses energy, so its energy change is negative. An endothermic reaction gains energy, so its energy change is positive.', show: ['step', 'k'] },
        { say: 'So an energy change of negative 890 kilojoules means that 890 kilojoules is given out.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Reading a thermometer',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'reading a thermometer' },
        { kind: 'math', id: 'f', size: 'md', lines: ['\\text{temperature change} = \\text{final temperature} - \\text{initial temperature}'] },
        {
          kind: 'table',
          id: 't',
          head: ['Mixture', 'Temperatures', 'Change', 'Type'],
          rows: [
            ['citric acid and sodium hydrogen carbonate', '$21.0^\\circ\\text{C} \\to 14.5^\\circ\\text{C}$', '$-6.5^\\circ\\text{C}$', 'endothermic'],
            ['hydrochloric acid and sodium hydroxide', '$19.5^\\circ\\text{C} \\to 26.3^\\circ\\text{C}$', '$+6.8^\\circ\\text{C}$', 'exothermic'],
          ],
        },
      ],
      lines: [
        { say: 'Record the temperature before mixing, and the highest or lowest temperature after. A polystyrene cup with a lid keeps heat from leaking in or out.', show: ['step', 'f'] },
        { say: 'Sodium hydrogen carbonate is stirred into citric acid, and the temperature falls from 21.0 to 14.5 degrees Celsius: a change of negative 6.5 degrees. Energy is taken in, so the reaction is endothermic.', show: 't.0', focus: 't.0' },
        { say: 'In a neutralization, the temperature rises from 19.5 to 26.3 degrees Celsius: 26.3 minus 19.5 is positive 6.8 degrees. The mixture got warmer, so it is exothermic.', show: 't.1', focus: 't.1' },
      ],
    },
    {
      chapter: 'Cold is not given out',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'cold is not given out' }, { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Cold is not “taking in cold”', md: 'An endothermic mixture feels cold because it takes heat **from** your hand and everything around it. Nothing called “cold” is given out.' }],
      lines: [
        { say: 'An endothermic mixture feels cold because it is taking heat from your hand, and from everything around it. Nothing called cold is given out.', show: ['step', 'oops'] },
        { say: 'So always describe the energy flow: into the system for endothermic, and out of the system for exothermic.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Two solutions are mixed in a polystyrene cup. A thermometer reads $22.4^\\circ\\text{C}$ at the start and $17.9^\\circ\\text{C}$ at the end. Find the temperature change and classify the change.',
          choices: ['$+4.5^\\circ\\text{C}$, exothermic', '$-4.5^\\circ\\text{C}$, exothermic', '$+4.5^\\circ\\text{C}$, endothermic', '$-4.5^\\circ\\text{C}$, endothermic'],
          answer: 3,
          working: '$17.9 - 22.4 = -4.5^\\circ\\text{C}$. The temperature fell, so energy was taken in: endothermic.',
        },
      ],
      lines: [
        { say: 'Your turn. Two solutions are mixed in a polystyrene cup. A thermometer reads 22.4 degrees Celsius at the start, and 17.9 at the end. Find the temperature change, and classify the change. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Final minus initial is 17.9 minus 22.4, or negative 4.5 degrees. The temperature fell, so energy was taken in: endothermic. Choice C has the right type, but the wrong sign.', show: 'q.answer' },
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
            ['exothermic', '→', 'gives out', '·', 'warmer', '·', 'negative'],
            ['endothermic', '→', 'takes in', '·', 'colder', '·', 'positive'],
            ['temperature change', '=', { text: 'final − initial', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. An exothermic change gives out energy, the surroundings get warmer, and the energy change is negative.', show: ['step', 'recap.0'] },
        { say: 'An endothermic change takes energy in, the surroundings get colder, and the energy change is positive.', show: 'recap.1' },
        { say: 'Temperature change is final minus initial.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the packs',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the packs', md: 'One gives energy out, one takes it in.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['warmer', '→', 'exothermic', '·', 'cold pack', '→', { text: 'endothermic', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two packs. The hand warmer reaction gives energy out to your hands, so it is exothermic.', show: ['end', 'ans.0'] },
        { say: 'The cold pack takes energy in from your hand, which is why your hand feels cold. Cold is not given out. Heat is taken in, so it is endothermic. In part two, you will see why with bonds, and draw energy level diagrams. See you there!' },
      ],
    },
  ],
};

export default video;
