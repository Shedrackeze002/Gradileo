import type { Explainer } from '@/video/script.ts';
import { sugarDissolving } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-2-d',
  lessonId: 'c10-1-2',
  title: 'Pure Substances and Mixtures, Part 4: Solutions',
  style: 'paper',
  thumbnailTitle: 'Solutions',
  thumbnail: 'sol',
  summary:
    'A solution is a homogeneous mixture of a solute dissolved in a solvent; when both are liquids or both gases, the solvent is the one present in the larger amount. No mass is lost or gained when a solute dissolves: mass of solution = mass of solute + mass of solvent, so 12.5 g of sugar in 150.0 g of water makes 162.5 g of solution.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Solutions', md: '5 g of sugar is stirred into 200 g of water.', question: 'What will the solution weigh?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['5 g sugar', '+', '200 g water', '→', '?']] },
      ],
      lines: [
        { say: 'Stir a spoonful of sugar into water, and it seems to vanish.', show: 'hook' },
        { say: 'Say we stir five grams of sugar into two hundred grams of water.', show: 'x' },
        { say: 'The sugar has disappeared from view. So what will the solution weigh?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to name the solute, the solvent and the solution, and find the mass of a solution.' },
      ],
    },
    {
      chapter: 'Solute and solvent',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'solute and solvent' }, sugarDissolving('sol', 440)],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Solution', md: 'A homogeneous mixture of a **solute**, the substance that dissolves, in a **solvent**, the substance it dissolves in. With water as the solvent, it is an **aqueous** solution.' }],
      lines: [
        { say: 'Many homogeneous mixtures are solutions: one substance dissolved in another.', show: ['step', 'def', 'sol', 'sol.labels'] },
        { say: 'The solute is the substance that dissolves, and the solvent is the substance it dissolves in. A solution with water as its solvent is an aqueous solution.' },
        { say: 'Here is a lump of sugar, in yellow, about to drop into water, in blue. Watch the water particles pull the sugar particles off the lump, until they are spread out between the water particles.', play: 'sol.drop' },
        { say: 'The sugar has dissolved. Sugar is the solute, and water is the solvent.', focus: 'sol.s' },
      ],
    },
    {
      chapter: 'Gases, liquids and solids',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'gases, liquids and solids' },
        {
          kind: 'table',
          id: 't',
          head: ['Solution', 'Solute', 'Solvent'],
          rows: [
            ['sparkling water', 'carbon dioxide (a gas)', 'water (a liquid)'],
            ['vinegar', 'acetic acid (a liquid)', 'water (a liquid)'],
            ['brass', 'zinc (a solid)', 'copper (a solid)'],
            ['air', 'oxygen, argon and others', 'nitrogen (a gas)'],
          ],
        },
        { kind: 'text', id: 'rule', size: 'md', md: 'Both liquids, or both gases? The **solvent** is the one present in the **larger amount**.' },
      ],
      lines: [
        { say: 'A solute and its solvent need not be a solid and a liquid. Sparkling water is carbon dioxide gas dissolved in water, and vinegar is a liquid, acetic acid, dissolved in water.', show: ['step', 't.0', 't.1'] },
        { say: 'Brass is zinc dissolved in copper: solid solutions of metals are called alloys. And air is oxygen, argon and other gases dissolved in nitrogen.', show: ['t.2', 't.3'] },
        { say: 'When both are liquids, or both are gases, the solvent is the one present in the larger amount. In thirty millilitres of ethanol mixed with seventy of water, water is the solvent.', show: 'rule' },
      ],
    },
    {
      chapter: 'Mass of a solution',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'mass of a solution' },
        { kind: 'math', id: 'rule', size: 'md', lines: ['\\text{mass of solution} = \\text{mass of solute} + \\text{mass of solvent}'] },
        { kind: 'math', id: 'm', size: 'lg', lines: ['12.5\\ \\text{g} + 150.0\\ \\text{g} = 162.5\\ \\text{g}'] },
      ],
      lines: [
        { say: 'When a solute dissolves, no particles are made or destroyed, so no mass is lost or gained. The mass of the solution is the mass of the solute plus the mass of the solvent.', show: ['step', 'rule'] },
        { say: 'Kwame dissolves twelve point five grams of sugar in one hundred fifty point zero grams of water. The solution has a mass of one hundred sixty-two point five grams.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Finding the mass of a solute',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'finding the mass of a solute' },
        { kind: 'text', id: 'q', size: 'md', md: 'Empty beaker: $95.0\\ \\text{g}$. With water: $245.0\\ \\text{g}$. After some salt dissolves: $263.4\\ \\text{g}$. What mass of salt dissolved?' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{water: } 245.0 - 95.0 = 150.0\\ \\text{g}', '\\text{solution: } 263.4 - 95.0 = 168.4\\ \\text{g}', '\\text{salt: } 168.4 - 150.0 = 18.4\\ \\text{g}'] },
      ],
      lines: [
        { say: 'An empty beaker has a mass of ninety-five point zero grams, and with water in it, two hundred forty-five point zero. After some salt dissolves, the total is two hundred sixty-three point four grams. What mass of salt dissolved?', show: ['step', 'q'] },
        { say: 'The water is two hundred forty-five point zero minus ninety-five point zero: one hundred fifty point zero grams.', show: 'm.0', focus: 'm.0' },
        { say: 'The solution is two hundred sixty-three point four minus ninety-five point zero: one hundred sixty-eight point four grams.', show: 'm.1', focus: 'm.1' },
        { say: 'So the salt is the solution minus the water: one hundred sixty-eight point four minus one hundred fifty point zero, which is eighteen point four grams.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Masses add up',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'masses add up' }, { kind: 'callout', id: 'oops', tone: 'mistake', title: 'A dissolved solid still has mass', md: 'A solution weighs exactly as much as the solute and solvent did before. Volumes do not always add up: $50\\ \\text{mL}$ of ethanol and $50\\ \\text{mL}$ of water make a little **less** than $100\\ \\text{mL}$. Masses always add up.' }],
      lines: [
        { say: 'Dissolved sugar seems to disappear, but its particles are all still there. Masses always add up.', show: ['step', 'oops'] },
        { say: 'Volumes do not always add up: fifty millilitres of ethanol and fifty of water make a little less than one hundred millilitres, because the two kinds of particle pack together more closely.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Amara dissolves $8.5\\ \\text{g}$ of salt in $120.0\\ \\text{g}$ of water. What is the mass of the solution?',
          choices: ['$111.5\\ \\text{g}$', '$120.0\\ \\text{g}$', '$8.5\\ \\text{g}$', '$128.5\\ \\text{g}$'],
          answer: 3,
          working: 'Mass of solution = mass of solute + mass of solvent $= 8.5 + 120.0 = 128.5\\ \\text{g}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Amara dissolves eight point five grams of salt in one hundred twenty point zero grams of water. What is the mass of the solution? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, one hundred twenty-eight point five grams: the salt plus the water. Choice B treats the salt as if it had vanished.', show: 'q.answer' },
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
            ['solute', '+', 'solvent', '→', 'solution'],
            ['both liquids or gases', '→', 'solvent is the larger'],
            ['solution', '=', { text: 'solute + solvent', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A solution is a homogeneous mixture of a solute dissolved in a solvent.', show: ['step', 'recap.0'] },
        { say: 'When both are liquids, or both gases, the solvent is the one present in the larger amount.', show: 'recap.1' },
        { say: 'And the mass of a solution is the mass of the solute plus the mass of the solvent.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the sugar',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the sugar', md: 'The sugar is still there.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['5 g', '+', '200 g', '=', { text: '205 g', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the sugar. It has not vanished. Its particles have spread out between the water particles, where they are too small to see.', show: ['end', 'ans.0'] },
        { say: 'So no mass is lost, and the solution weighs five grams plus two hundred grams, which is two hundred and five grams. That completes this lesson on pure substances and mixtures.' },
      ],
    },
  ],
};

export default video;
