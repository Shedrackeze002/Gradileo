import type { Explainer } from '@/video/script.ts';
import { fireAndPressure } from './lib/c10-particles.ts';
import { figure } from '@/video/solids.ts';
import { hazardFrame } from './lib/c10-1-figures.ts';

const video: Explainer = {
  id: 'c10-1-5',
  lessonId: 'c10-1-5',
  title: 'Lab Safety and Hazard Symbols, Part 1: Hazard Pictograms',
  style: 'paper',
  thumbnailTitle: 'Hazard Pictograms',
  thumbnail: 'hz',
  summary:
    'Hazardous chemicals carry GHS hazard pictograms: black symbols on white inside red-bordered diamonds, one for each kind of hazard, with the signal word Danger or Warning. The flame means flammable, the flame over a circle an oxidizer, the exploding bomb explosive, and the gas cylinder a gas under pressure. A safety data sheet gives the full hazards of a chemical.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Hazard pictograms', md: 'A flame, and a flame over a circle.', question: 'What is the difference?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['flame', '·', 'flame over a circle']] },
      ],
      lines: [
        { say: 'Chemists work every day with substances that can burn, poison, explode or eat through metal, and accidents are rare.', show: 'hook' },
        { say: 'That comes from knowing exactly what each substance can do. Labels show it with small pictures, like a flame, or a flame over a circle.', show: 'x' },
        { say: 'They look almost the same. So what is the difference?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to read the hazard pictograms for fire, explosion and pressure, and know what a safety data sheet is for.' },
      ],
    },
    {
      chapter: 'The red diamond',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'the red diamond' }, figure('hz', [hazardFrame()])],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Hazard pictogram', md: 'A symbol on a chemical’s label that shows, at a glance, what kind of harm the substance can do. A label shows **one for each kind of hazard**.' },
        { kind: 'text', id: 'signal', size: 'md', align: 'left', md: 'Signal word: **Danger** for more severe hazards, **Warning** for less severe ones.' },
      ],
      lines: [
        { show: 'step', say: 'Most countries label hazardous chemicals with the same set of symbols, from the Globally Harmonized System, or G H S.', caption: 'Most countries label hazardous chemicals with the same set of symbols, from the Globally Harmonized System, or GHS.' },
        { say: 'Each hazard pictogram is a black symbol on a white background, inside a red-bordered diamond: a square standing on one corner.', show: ['hz', 'def'] },
        { say: 'A pictogram shows, at a glance, what kind of harm the substance can do. A label shows one pictogram for each kind of hazard, so a bottle may carry two or three.' },
        { say: 'The label also gives a signal word: Danger for the more severe hazards, or Warning for the less severe ones, and statements describing the hazards and the precautions to take.', show: 'signal' },
      ],
    },
    {
      chapter: 'Fire, explosion and pressure',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'fire, explosion and pressure' },
        {
          kind: 'table',
          id: 't',
          head: ['Pictogram', 'What it shows', 'What it means'],
          rows: [
            ['flame', 'a flame', '**flammable**: catches fire easily'],
            ['flame over circle', 'a flame above a circle', '**oxidizer**: makes things burn fiercely'],
            ['exploding bomb', 'a bomb bursting apart', '**explosive**'],
            ['gas cylinder', 'a gas cylinder', '**gas under pressure**'],
          ],
        },
      ],
      lines: [
        { say: 'The flame pictogram means the substance is flammable: it catches fire easily, like ethanol, hexane and methane. Keep it away from flames, sparks and hot surfaces.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'The flame over circle shows a flame above a circle. It marks an oxidizer, such as potassium nitrate. An oxidizer does not need to burn itself, but it releases oxygen that makes other materials burn faster and hotter. Store it away from paper, fuels and anything that burns.', show: 't.1', focus: 't.1' },
        { say: 'The exploding bomb shows a bomb bursting apart. The substance can explode if it is heated, struck or rubbed, like fireworks. Never heat, grind or strike it.', show: 't.2', focus: 't.2' },
        { say: 'The gas cylinder marks a gas under pressure, such as a cylinder of oxygen or carbon dioxide. The container may burst if heated, so keep it upright, secured, and away from heat.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Fire and pressure, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'fire and pressure, up close' }, fireAndPressure('fp')],
      lines: [
        { say: 'Let’s see two of these hazards up close. On the left, a flammable gas mixed with oxygen. On the right, a gas sealed in a cylinder.', show: ['step', 'fp', 'fp.labels', 'fp.thermo', 'fp.gauge'] },
        { say: 'A single spark makes a few molecules react. Each reaction gives out heat, and that heat sets off the next, so the fire spreads through the whole gas in moments.', play: 'fp.spark' },
        { say: 'Now warm the cylinder. Its particles speed up and hit the walls harder and more often, so the pressure climbs, until the cylinder may burst. That is why both are kept away from heat.', play: 'fp.warm', focus: 'fp.gauge' },
      ],
    },
    {
      chapter: 'Safety data sheets',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'safety data sheets' }, { kind: 'callout', id: 'sds', tone: 'definition', title: 'Safety data sheet (SDS)', md: 'Supplied with every hazardous chemical: its hazards, and full instructions for **using**, **storing** and **disposing** of it safely, and for **first aid**.' }],
      lines: [
        { say: 'A label gives the hazards at a glance. For the full story, every hazardous chemical comes with a safety data sheet, or S D S.', caption: 'A label gives the hazards at a glance. For the full story, every hazardous chemical comes with a safety data sheet, or SDS.', show: ['step', 'sds'] },
        { say: 'The sheet describes the chemical’s hazards, and gives full instructions for using, storing and disposing of it safely, and for first aid. Your teacher checks it before an experiment is planned.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A chemical label shows a hazard pictogram: a red-bordered diamond containing a flame above a circle. What does it warn you about?',
          choices: [
            'Flammable: it catches fire easily.',
            'Oxidizer: it gives off oxygen and can make other materials burn fiercely.',
            'Explosive: it can explode if heated, struck or rubbed.',
            'Gas under pressure: the container may burst if heated.',
          ],
          answer: 1,
          working: 'The flame over circle pictogram marks an oxidizer: it gives off oxygen and makes other materials burn faster and hotter.',
        },
      ],
      lines: [
        { say: 'Your turn. A chemical label shows a red-bordered diamond containing a flame above a circle. What does it warn you about? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B: it marks an oxidizer, which makes other materials burn fiercely. Choice A is tempting, but a flame on its own is the flammable pictogram. The circle under the flame makes it an oxidizer.', show: 'q.answer' },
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
            ['black symbol', '·', 'red-bordered diamond'],
            ['flame', '→', 'flammable', '·', 'flame over circle', '→', { text: 'oxidizer', on: true }],
            ['bomb', '→', 'explosive', '·', 'cylinder', '→', 'gas under pressure'],
            ['safety data sheet', '→', 'full hazards'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Hazard pictograms are black symbols in red-bordered diamonds, one for each kind of hazard.', show: ['step', 'recap.0'] },
        { say: 'The flame means flammable, and the flame over a circle means an oxidizer.', show: 'recap.1' },
        { say: 'The exploding bomb means explosive, and the gas cylinder means a gas under pressure.', show: 'recap.2' },
        { say: 'And a safety data sheet gives the full hazards of a chemical.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the two flames',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two flames', md: 'One burns, the other feeds a fire.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['flame', '→', 'catches fire'], ['flame over circle', '→', { text: 'makes fires fiercer', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two flames. A plain flame marks a flammable substance, which catches fire easily.', show: ['end', 'ans.0'] },
        { say: 'A flame over a circle marks an oxidizer. It may not burn itself, but it supplies oxygen and makes other things burn far more fiercely, so the two must be stored apart. In part two, you will learn the pictograms for harm to people and the environment. See you there!', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
