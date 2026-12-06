import type { Explainer } from '@/video/script.ts';
import { diluting } from './lib/c20-particles.ts';
import { figure } from '@/video/solids.ts';
import { flask } from './lib/c20-3a-figures.ts';

// A 250.0 mL volumetric flask, filled up to its line.
const flaskFig = figure('f', [flask({ volume: '250.0\\ \\text{mL}' })], 540);

// The same flask with a funnel in its neck and a stopper, for the steps of making the solution.
const steps = figure('f', [flask({ volume: '250.0\\ \\text{mL}', funnel: true, stopper: true })], 540);

const video: Explainer = {
  id: 'c20-3-4-c',
  lessonId: 'c20-3-4',
  title: 'Molar Concentration, Part 3: Preparing a Standard Solution',
  style: 'paper',
  thumbnailTitle: 'Preparing a Standard Solution',
  thumbnail: 'f',
  summary:
    'A standard solution has a precisely known concentration. It is made in a volumetric flask, which holds one exact volume when the bottom of the meniscus sits on its line: weigh the solid, dissolve it, transfer it with every rinse, fill to the line, mix and label.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Standard solutions', md: '250.0 mL of a precise solution is needed.', question: 'Why not just add 250 mL of water to the solid?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['solid', '+', '250 mL water', '→', '?']] },
      ],
      lines: [
        { say: 'To find the unknown concentration of a solution, chemists often react it with a solution whose concentration they know precisely.', show: 'hook' },
        { say: 'Say we need exactly two hundred and fifty point nought millilitres of such a solution.', show: 'x' },
        { say: 'Why not just weigh the solid, and pour two hundred and fifty millilitres of water onto it?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the volumetric flask, and the steps that make a standard solution.' },
      ],
    },
    {
      chapter: 'Making up to the mark',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'making up to the mark' }, diluting('dl', { start: 50, unit: 'mL', from: 0.5 })],
      lines: [
        { say: 'Here is a dissolved solute in a little water, in a volumetric flask.', show: ['step', 'dl', 'dl.labels', 'dl.volume', 'dl.key'] },
        { say: 'Water is added up to the mark, and the solute spreads through the whole volume.', play: 'dl.dilute' },
        { say: 'The moles of solute never change, so making up to an exact volume gives an exact concentration: a standard solution.' },
      ],
    },
    {
      chapter: 'Standard solutions',
      layout: 'split',
      leftWidth: 420,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'standard solutions' }, flaskFig],
      right: [
        { kind: 'callout', id: 'std', tone: 'definition', title: 'Standard solution', md: 'A solution whose concentration is known **precisely**.' },
        { kind: 'callout', id: 'vol', tone: 'definition', title: 'Volumetric flask', md: 'A flask with a long, narrow neck marked with a single **line**. Filled until the bottom of the meniscus sits on the line, it holds one exact volume, at the temperature marked on it.' },
      ],
      lines: [
        { say: 'A standard solution is a solution whose concentration is known precisely.', show: ['step', 'std'] },
        { say: 'It is made in a volumetric flask: a flask with a long, narrow neck, marked with a single line.', show: ['f.glass', 'f.mark', 'f.volume', 'vol'], focus: 'f.mark' },
        { say: 'Filled until the bottom of the meniscus sits on the line, it holds one exact volume, such as two hundred fifty point zero millilitres, at the temperature marked on it.', show: 'f.liquid', focus: 'f.liquid' },
      ],
    },
    {
      chapter: 'Six steps',
      layout: 'split',
      leftWidth: 420,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'six steps' }, steps],
      right: [
        {
          kind: 'bullets',
          id: 's',
          items: [
            '**Weigh** $3.18\\ \\text{g}$ of the solid into a clean, dry beaker.',
            '**Dissolve** it in a little distilled water.',
            '**Transfer** it through a funnel into the flask, with every rinse.',
            '**Fill** to just below the line, then add drops until the meniscus sits on it.',
            '**Mix:** stopper the flask and turn it upside down several times.',
            '**Label** it with the solute, its concentration and the date.',
          ],
        },
      ],
      lines: [
        { say: 'Here is how to make two hundred fifty millilitres of the zero point one two zero moles per litre sodium carbonate solution from part two. It needs three point one eight grams of solid.', show: ['step', 'f.glass', 'f.mark', 'f.volume'] },
        { say: 'One. Weigh three point one eight grams of the solid into a clean, dry beaker on a balance.', show: 's.0' },
        { say: 'Two. Dissolve it in a small volume of distilled water, much less than two hundred fifty millilitres, stirring until no solid remains.', show: 's.1' },
        { say: 'Three. Transfer the solution through a funnel into the flask. Rinse the beaker, the stirring rod and the funnel with a little distilled water, and add every rinse to the flask, so that no solute is left behind.', show: ['s.2', 'f.funnel'], focus: 'f.funnel' },
        { say: 'Four. Fill the flask with distilled water to just below the line. Then add the last drops with a dropper, until the bottom of the meniscus sits on the line, viewed at eye level.', show: ['s.3', 'f.liquid'], hide: 'f.funnel', focus: 'f.mark' },
        { say: 'Five. Mix: stopper the flask, and turn it upside down several times, so that the concentration is the same throughout.', show: ['s.4', 'f.stopper'], focus: 'f.stopper' },
        { say: 'Six. Label the flask with the name of the solute, its concentration and the date.', show: 's.5' },
      ],
    },
    {
      chapter: 'Make up to the volume',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'make up to the volume' },
        { kind: 'callout', id: 'mis', tone: 'mistake', title: 'Make up to the volume; do not add to it', md: 'Dissolving $3.18\\ \\text{g}$ of solid in $250\\ \\text{mL}$ of water does **not** make $250\\ \\text{mL}$ of solution: the dissolved solid changes the volume. The volume in $c = n/V$ is the volume of the **solution**.' },
      ],
      lines: [
        { say: 'One trap. Dissolving three point one eight grams of solid in two hundred fifty millilitres of water does not make two hundred fifty millilitres of solution, because the dissolved solid changes the volume.', show: ['step', 'mis'] },
        { say: 'The volume in the formula is the volume of the solution. That is why you dissolve the solid first, and then add water up to the line.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which method makes $250.0\\ \\text{mL}$ of a standard solution from a weighed solid?',
          choices: [
            'Dissolve it in $250.0\\ \\text{mL}$ of water.',
            'Dissolve it in a little water, transfer it with every rinse to the flask, and fill to the line.',
            'Fill the flask to the line with water, then add the solid.',
            'Dissolve it in the flask, and fill until the top of the meniscus is on the line.',
          ],
          answer: 1,
          working: 'Dissolve first, then make up to the line in a $250.0\\ \\text{mL}$ volumetric flask, with the bottom of the meniscus on the line.',
        },
      ],
      lines: [
        { say: 'Your turn. Which method makes two hundred fifty point zero millilitres of a standard solution from a weighed solid? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Choice A gives more than two hundred fifty millilitres of solution, Choice C adds the solid after the water is already up to the line, and in Choice D the bottom of the meniscus should sit on the line, not the top.', show: 'q.answer' },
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
            ['standard solution', '→', 'precisely known c'],
            ['volumetric flask', '→', 'meniscus on the line'],
            ['weigh', '→', 'dissolve', '→', 'rinse in', '→', 'fill', '→', 'mix'],
            ['make up to', '·', { text: 'not add to', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A standard solution has a precisely known concentration.', show: ['step', 'recap.0'] },
        { say: 'A volumetric flask holds one exact volume when the bottom of the meniscus sits on its line.', show: 'recap.1' },
        { say: 'To make the solution, weigh, dissolve, transfer with every rinse, fill to the line, mix, and label.', show: 'recap.2' },
        { say: 'And make up to the volume, rather than dissolving the solid in that volume of water.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the flask',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the flask', md: 'Make up to the volume.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['solid', '+', 'water to the line', '=', { text: '250.0 mL of solution', on: true }]] },
      ],
      lines: [
        { say: 'Now back to our question. The concentration counts the volume of the solution, not of the water, and dissolving a solid changes the volume.', show: ['end', 'ans.0'] },
        { say: 'So we dissolve the solid in a little water, rinse every drop into the flask, and fill with water exactly to the line. Then the solution is exactly two hundred and fifty point nought millilitres. In part four, you will find the concentration of each ion in a solution. See you there!' },
      ],
    },
  ],
};

export default video;
