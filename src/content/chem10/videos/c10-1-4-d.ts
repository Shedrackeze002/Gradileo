import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { cylinders } from './lib/c10-1-figures.ts';
import { floatOrSink } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-4-d',
  lessonId: 'c10-1-4',
  title: 'Physical and Chemical Change, Part 4: Displacement and Floating',
  style: 'paper',
  thumbnailTitle: 'Displacement and Floating',
  thumbnail: 'fs',
  summary:
    'The volume of an irregular object is found by displacement: the rise in the water level of a measuring cylinder. A key of mass 86.1 g that raises the water from 40 mL to 51 mL has a density of about 7.83 g/cm³, close to iron. Objects less dense than water (1.00 g/cm³) float in it; denser objects sink. Floating depends on density, not on mass alone.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Floating and sinking', md: 'A huge log floats. A small pebble sinks.', question: 'Why does the heavier one float?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['huge log', '→', 'floats', '·', 'pebble', '→', 'sinks']] },
      ],
      lines: [
        { say: 'A huge log floats on a lake, while a small pebble sinks straight to the bottom.', show: 'hook' },
        { say: 'The log is far heavier than the pebble.', show: 'x' },
        { say: 'So mass alone cannot be the answer. Why does the heavier one float?', show: 'hook.question' },
        { say: 'By the end of this part, you will find the volume of an odd-shaped object, and use density to predict whether it floats or sinks.' },
      ],
    },
    {
      chapter: 'Volume by displacement',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'volume by displacement' }, figure('cy', [cylinders({ before: 40, after: 51 })])],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Displacement', md: 'Lower the object into a measuring cylinder of water: the water level **rises by the volume** of the object.' },
        { kind: 'text', id: 'q', size: 'md', align: 'left', md: 'A key of mass $86.1\\ \\text{g}$ raises the water from $40\\ \\text{mL}$ to $51\\ \\text{mL}$. Find its density.' },
      ],
      lines: [
        { show: 'step', say: 'An object with an irregular shape, such as a stone or a key, has a volume that is hard to calculate.' },
        { say: 'Instead, lower it into a measuring cylinder of water. The water level rises by the volume of the object. This is called displacement.', show: ['cy.cyl1', 'cy.water1', 'cy.level1', 'cy.cyl2', 'cy.water2', 'cy.level2', 'cy.keyg', 'def'] },
        { say: 'A measuring cylinder holds forty millilitres of water. A key with a mass of eighty-six point one grams is lowered in, and the water rises to fifty-one millilitres. What is the density of the key?', show: 'q', focus: ['cy.level1', 'cy.level2'] },
      ],
    },
    {
      chapter: 'The density of a key',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'the density of a key' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['V = 51 - 40 = 11\\ \\text{mL} = 11\\ \\text{cm}^3', '\\rho = \\dfrac{m}{V} = \\dfrac{86.1\\ \\text{g}}{11\\ \\text{cm}^3} \\approx 7.83\\ \\text{g/cm}^3'] },
        { kind: 'text', id: 'id', size: 'md', md: 'Close to the density of iron, $7.87\\ \\text{g/cm}^3$.' },
      ],
      lines: [
        { say: 'The volume of the key is the rise in the water level: fifty-one minus forty, which is eleven millilitres, or eleven cubic centimetres.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Its density is mass over volume: eighty-six point one divided by eleven, which is about seven point eight three grams per cubic centimetre.', show: 'm.1', focus: 'm.1' },
        { say: 'That is close to the density of iron, seven point eight seven, so the key is probably made of iron.', show: 'id' },
      ],
    },
    {
      chapter: 'Floating and sinking',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'floating and sinking' }, floatOrSink('fs', 380)],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['Water: $1.00\\ \\text{g/cm}^3$.', 'Less dense than water: **floats**. Ice, $0.92\\ \\text{g/cm}^3$.', 'Denser than water: **sinks**. Iron, $7.87\\ \\text{g/cm}^3$.', 'Oil, less dense than water, floats on top of it.'],
        },
      ],
      lines: [
        { say: 'Density also tells you whether an object floats. Water has a density of one point zero zero grams per cubic centimetre. Here, a lump of ice and a lump of iron are held at the bottom of two beakers of water.', show: ['step', 'fs', 'fs.labels', 'b.0'] },
        { say: 'Let them go. An object less dense than water floats in it: the ice, at zero point nine two, rises to the top.', show: 'b.1', play: 'fs.go', focus: 'fs.ice' },
        { say: 'An object denser than water sinks. The iron, at seven point eight seven, stays on the bottom.', show: 'b.2', focus: 'fs.nail' },
        { say: 'In the same way, a liquid that does not mix with water and is less dense than water, such as oil, floats on top of it.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Heavy is not dense',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'heavy is not dense' }, { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Heavy is not the same as dense', md: 'A huge log is much heavier than a small pebble, yet the log floats and the pebble sinks. Floating depends on **density**, mass per unit volume, not on mass alone.' }],
      lines: [
        { say: 'Back to the log and the pebble. The log is much heavier, yet it floats, and the pebble sinks.', show: ['step', 'oops'] },
        { say: 'Floating depends on density, the mass per unit volume, not on mass alone. Wood is less dense than water, and stone is denser.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A block of wood has a mass of $54.0\\ \\text{g}$ and a volume of $90.0\\ \\text{cm}^3$. Water has a density of $1.00\\ \\text{g/cm}^3$. What is the density of the block, and does it float in water?',
          choices: ['$1.67\\ \\text{g/cm}^3$; it sinks.', '$0.60\\ \\text{g/cm}^3$; it sinks.', '$1.67\\ \\text{g/cm}^3$; it floats.', '$0.60\\ \\text{g/cm}^3$; it floats.'],
          answer: 3,
          working: '$\\rho = \\dfrac{54.0}{90.0} = 0.60\\ \\text{g/cm}^3$, which is less than $1.00\\ \\text{g/cm}^3$, so the block floats.',
        },
      ],
      lines: [
        { say: 'Your turn. A block of wood has a mass of fifty-four point zero grams, and a volume of ninety point zero cubic centimetres. Water has a density of one point zero zero grams per cubic centimetre. What is the density of the block, and does it float in water? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Fifty-four point zero divided by ninety point zero is zero point six zero grams per cubic centimetre, which is less than water, so the block floats. One point six seven comes from dividing the wrong way round.', show: 'q.answer' },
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
            ['volume', '=', 'rise in water level'],
            ['less dense than water', '→', 'floats'],
            ['density', '·', { text: 'not mass', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The volume of an odd-shaped object is the rise in the water level when it is lowered into a measuring cylinder.', show: ['step', 'recap.0'] },
        { say: 'An object less dense than water floats in it, and a denser object sinks.', show: 'recap.1' },
        { say: 'And floating depends on density, not on mass alone.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the log',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the log', md: 'Wood is less dense than water.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['wood ≈ 0.6', '<', 'water 1.0', '<', { text: 'stone ≈ 2.6', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the log. Wood has a density of roughly nought point six grams per cubic centimetre, less than water’s one, so the log floats however big it is.', show: ['end', 'ans.0'] },
        { say: 'Stone is about two point six, more than water, so the pebble sinks however small it is. Floating depends on density, not on mass. That completes this lesson on physical and chemical change.' },
      ],
    },
  ],
};

export default video;
