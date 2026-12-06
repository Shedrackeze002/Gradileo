import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { beaker, tag, waterMolecule } from './lib/c20-3a-figures.ts';
import { sugarDissolving } from './lib/c20-particles.ts';

// Salt water: sodium ions and chloride ions spread evenly through the water.
const saltWater = figure(
  'sw',
  [
    beaker({
      w: 4.4,
      h: 4.6,
      level: 3.7,
      label: '\\text{salt water}',
      seed: 11,
      scatter: [
        { id: 'na', count: 5, tone: 'opp', sign: '+', r: 0.28 },
        { id: 'cl', count: 5, tone: 'adj', sign: '-', r: 0.38 },
      ],
    }),
  ],
  470,
);

// A water molecule, with the slightly negative oxygen end and the slightly positive hydrogen ends.
const waterFig = figure('w', [waterMolecule({ charges: true }), tag('name', [0, -2.5], '\\text{water, } \\ce{H2O}')], 400);

const video: Explainer = {
  id: 'c20-3-1',
  lessonId: 'c20-3-1',
  title: 'Solutions, Electrolytes and Dissociation, Part 1: Solutions, Solutes and Solvents',
  style: 'paper',
  thumbnailTitle: 'Solutions, Solutes and Solvents',
  thumbnail: 'sw',
  summary:
    'A solution is a homogeneous mixture of a solute dissolved in a solvent; in an aqueous solution, marked (aq), the solvent is water. Water dissolves many ionic and polar substances because its molecules are polar, and when two liquids mix, the solvent is the one present in the larger amount.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Solutions', md: 'Salt water and sugar water look the same.', question: 'Why does only one conduct electricity?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['salt water', '·', 'sugar water']] },
      ],
      lines: [
        { say: 'Stir a spoonful of table salt into a glass of water, and it disappears. Stir a spoonful of sugar into another glass, and that disappears as well.', show: 'hook' },
        { say: 'The two glasses look exactly the same.', show: 'x' },
        { say: 'Yet only the salt water conducts electricity. Before we can explain that, what exactly is a solution?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the parts of a solution, and why water dissolves so many things.' },
      ],
    },
    {
      chapter: 'Solute and solvent',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'solute and solvent' }, saltWater],
      right: [
        { kind: 'callout', id: 'sol', tone: 'definition', title: 'Solution', md: 'A **homogeneous mixture**: the same all the way through, with particles too small to see or to settle out.' },
        { kind: 'callout', id: 'parts', tone: 'definition', title: 'Solute and solvent', md: 'The **solute** is the substance that dissolves. The **solvent** is the substance it dissolves in.' },
        { kind: 'text', id: 'ex', size: 'md', md: 'Salt water: the solute is sodium chloride, $\\ce{NaCl}$, and the solvent is water.' },
      ],
      lines: [
        { say: 'A solution is a homogeneous mixture. It is the same all the way through, and its particles are too small to see, or to settle out.', show: ['step', 'sw.glass', 'sw.liquid', 'sol'] },
        { say: 'The solute is the substance that dissolves. The solvent is the substance it dissolves in.', show: 'parts' },
        { say: 'In salt water, sodium chloride is the solute, and water is the solvent. Its ions spread evenly through the water, and never settle out.', show: ['sw.na', 'sw.cl', 'sw.label', 'ex'], focus: ['sw.na', 'sw.cl'] },
        { say: 'A solution can hold more than one solute. Sea water holds many different salts, and a fizzy drink holds both sugar and carbon dioxide in the same water.', focus: 'sw' },
      ],
    },
    {
      chapter: 'Watching a solute dissolve',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'watching a solute dissolve' }, sugarDissolving('sd', 420)],
      right: [{ kind: 'callout', id: 'k', tone: 'key', title: 'Solute into solvent', md: 'Water molecules (blue) pull sugar molecules (yellow) off the lump one by one, until they are spread **evenly** through the water: a solution.' }],
      lines: [
        { say: 'Here is a lump of sugar, the solute, about to go into water, the solvent. Each ball stands for one molecule.', show: ['step', 'sd', 'sd.labels'] },
        { say: 'Drop it in. Water molecules crowd round the lump and pull its molecules away, one at a time, and they drift off through the water.', play: 'sd.drop' },
        { say: 'In the end the sugar molecules are spread evenly all through the water. That is a solution: the same all the way through, with nothing left to settle out.', show: 'k' },
      ],
    },
    {
      chapter: 'Aqueous solutions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'aqueous solutions' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Aqueous solution', md: 'A solution in which **water** is the solvent. The state symbol **(aq)** marks a substance dissolved in water.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{NaCl(aq)}\\text{: a solution of sodium chloride}', '\\ce{NaCl(s)}\\text{: the solid}'] },
        { kind: 'text', id: 'sym', size: 'md', align: 'center', md: '(s) solid  ·  (l) liquid  ·  (g) gas  ·  (aq) aqueous' },
      ],
      lines: [
        { say: 'A solution in which water is the solvent is called an aqueous solution. In a formula, the state symbol A Q, in brackets, marks a substance dissolved in water.', caption: 'A solution in which water is the solvent is called an aqueous solution. In a formula, the state symbol (aq) marks a substance dissolved in water.', show: ['step', 'def'] },
        { say: 'So sodium chloride, A Q, is a solution of sodium chloride, while sodium chloride, S, is the solid itself.', caption: 'So NaCl(aq) is a solution of sodium chloride, while NaCl(s) is the solid itself.', show: 'm', focus: 'm' },
        { say: 'The other state symbols are S for solid, L for liquid, and G for gas.', caption: 'The other state symbols are (s) for solid, (l) for liquid and (g) for gas.', show: 'sym', focus: 'sym' },
      ],
    },
    {
      chapter: 'The universal solvent',
      layout: 'split',
      leftWidth: 480,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'the universal solvent' }, waterFig],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: [
            'Water dissolves more substances, and a wider range of them, than any other common liquid.',
            'Its molecules are **polar** and form **hydrogen bonds**, so water attracts ions and polar molecules strongly.',
            '**Like dissolves like:** non-polar oil and wax hardly dissolve in water at all.',
          ],
        },
      ],
      lines: [
        { say: 'Water is often called the universal solvent, because it dissolves more substances, and a wider range of them, than any other common liquid.', show: ['step', 'w.mol', 'w.name', 'b.0'] },
        { say: 'Its molecules are polar. The oxygen end is slightly negative, and the hydrogen ends are slightly positive.', show: 'w.charges', focus: 'w.charges' },
        { say: 'Water molecules also form hydrogen bonds. So water attracts ions and other polar molecules strongly, and pulls them into solution.', show: 'b.1', focus: 'w' },
        { say: 'The name is an exaggeration, though. As like dissolves like predicts, non-polar substances such as oil and wax hardly dissolve in water at all.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Which is the solvent?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'which is the solvent?' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'A cleaning solution is made by mixing $50\\ \\text{mL}$ of ethanol, $\\ce{C2H5OH}$, with $200\\ \\text{mL}$ of water. Name the solute and the solvent.' },
        {
          kind: 'bullets',
          id: 's',
          items: [
            'Both are liquids, so the solvent is the one present in the **larger amount**: water.',
            'Ethanol is the solute. It is dissolved in water: $\\ce{C2H5OH(aq)}$.',
            'The solution is **aqueous**.',
          ],
        },
      ],
      lines: [
        { say: 'A cleaning solution is made by mixing fifty millilitres of ethanol with two hundred millilitres of water. Name the solute and the solvent.', show: ['step', 'q'] },
        { say: 'Both are liquids, so the solvent is the one present in the larger amount: water.', show: 's.0', focus: 's.0' },
        { say: 'Ethanol is the solute. It is dissolved in water, so its state symbol is A Q, and the solution is aqueous.', caption: 'Ethanol is the solute. It is dissolved in water, so it is written C₂H₅OH(aq), and the solution is aqueous.', show: ['s.1', 's.2'], focus: ['s.1', 's.2'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A solution is made by mixing $30\\ \\text{mL}$ of water with $120\\ \\text{mL}$ of ethanol. Which statement is correct?',
          choices: [
            'Water is the solvent, because water is always the solvent.',
            'Ethanol is the solvent, because there is more of it.',
            'Ethanol is the solute, because it is a liquid.',
            'Two liquids cannot form a solution.',
          ],
          answer: 1,
          working: 'Both substances are liquids, so the solvent is the one present in the larger amount: $120\\ \\text{mL}$ of ethanol. Water is the solute here.',
        },
      ],
      lines: [
        { say: 'Your turn. A solution is made by mixing thirty millilitres of water with one hundred twenty millilitres of ethanol. Which statement is correct? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. With two liquids, the solvent is the one present in the larger amount, and here that is ethanol. Choice A is the trap: water is often the solvent, but not always.', show: 'q.answer' },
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
            ['solution', '=', 'solute in solvent', '·', 'homogeneous'],
            ['(aq)', '→', 'water is the solvent'],
            ['water', '→', 'ionic and polar', '·', 'not oil'],
            ['two liquids', '→', { text: 'larger amount is the solvent', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A solution is a homogeneous mixture: a solute dissolved in a solvent.', show: ['step', 'recap.0'] },
        { say: 'In an aqueous solution, marked A Q, the solvent is water.', caption: 'In an aqueous solution, marked (aq), the solvent is water.', show: 'recap.1' },
        { say: 'Water dissolves many ionic and polar substances, but not non-polar ones such as oil.', show: 'recap.2' },
        { say: 'And with two liquids, the solvent is the one present in the larger amount.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the two glasses',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two glasses', md: 'Both are aqueous solutions.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['salt', '→', 'solute', '·', 'water', '→', { text: 'solvent', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two glasses. Each is an aqueous solution, with water as the solvent and salt or sugar as the solute.', show: ['end', 'ans.0'] },
        { say: 'Water is polar, so it can dissolve both the ionic salt and the polar sugar. Why only one conducts is the question for part two. In part two, you will see why salt water conducts electricity, and sugar water does not. See you there!' },
      ],
    },
  ],
};

export default video;
