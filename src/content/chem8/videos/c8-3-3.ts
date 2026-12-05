import type { Explainer } from '@/video/script.ts';
import { methaneBurning } from '../../chem30/videos/lib/c30-organic.ts';

const video: Explainer = {
  id: 'c8-3-3',
  lessonId: 'c8-3-3',
  title: 'Word Equations',
  style: 'paper',
  thumbnail: 'ide',
  summary:
    'A word equation reads reactants, an arrow, then products, with a plus sign between the substances on each side. When something burns, oxygen is a reactant. A metal and a non-metal make a compound named with the metal first, then the non-metal ending in -ide: oxide, chloride, sulfide.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Word equations', md: 'Magnesium burns with a dazzling white flame.', question: 'How do we write that reaction in one line?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['magnesium', '→', 'white flame', '→', 'white ash']] },
      ],
      lines: [
        { say: 'Every reaction tells a short story: these substances went in, and these came out.', show: 'hook' },
        { say: 'Magnesium ribbon burns in air with a dazzling white flame, and leaves a white ash.', show: 'x' },
        { say: 'A word equation tells that story in a single line. So how do we write it?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to write word equations, and name the compounds a reaction makes.' },
      ],
    },
    {
      chapter: 'A reaction, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'a reaction, up close' }, methaneBurning('mb')],
      lines: [
        { say: 'Here is a reaction up close: methane, the gas burned in a gas cooker, meeting oxygen from the air.', show: ['step', 'mb'] },
        { say: 'Every bond breaks, and the same atoms join up again in new ways: the carbon atom ends up in carbon dioxide, and the hydrogen atoms end up in water.', play: 'mb.burn' },
        { say: 'A word equation says just that, in words: methane plus oxygen gives carbon dioxide plus water.' },
      ],
    },
    {
      chapter: 'Word equations',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'word equations' },
        { kind: 'math', id: 'eq', size: 'lg', lines: ['\\text{reactants} \\rightarrow \\text{products}', '\\text{magnesium} + \\text{oxygen} \\rightarrow \\text{magnesium oxide}', '\\text{methane} + \\text{oxygen} \\rightarrow \\text{carbon dioxide} + \\text{water}'] },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'Oxygen from the air', md: 'When something burns in air, **oxygen** is a reactant, even though nobody added it on purpose.' },
      ],
      lines: [
        { say: 'A word equation names the reactants on the left and the products on the right, with an arrow between them. The arrow means react to make, and a plus sign separates the substances on each side.', show: ['step', 'eq.0'], focus: 'eq.0' },
        { say: 'So when magnesium burns, we write: magnesium plus oxygen makes magnesium oxide.', show: 'eq.1', focus: 'eq.1' },
        { say: 'Methane, the gas in many cookers, burns to make carbon dioxide and water. So the equation is methane plus oxygen makes carbon dioxide plus water.', show: 'eq.2', focus: 'eq.2' },
        { say: 'Notice that oxygen appears in both. When something burns in air, it reacts with oxygen, so oxygen is a reactant, even though nobody added it on purpose.', show: 'tip' },
        { say: 'And the order matters. An equation always runs from what you start with to what is made, so products never go on the left.' },
      ],
    },
    {
      chapter: 'Naming compounds',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'naming compounds' },
        {
          kind: 'table',
          id: 'ide',
          head: ['Non-metal', 'Becomes', 'Example'],
          rows: [
            ['oxygen', 'oxide', 'magnesium oxide'],
            ['chlorine', 'chloride', 'sodium chloride'],
            ['sulfur', 'sulfide', 'iron sulfide'],
          ],
        },
      ],
      lines: [
        { say: 'When a metal reacts with a non-metal, the compound is named with the metal first, unchanged. Then comes the non-metal, with its name changed to end in i d e.', show: ['step', 'ide'] },
        { say: 'Oxygen becomes oxide, as in magnesium oxide. Chlorine becomes chloride, as in sodium chloride. And sulfur becomes sulfide, as in iron sulfide.', show: ['ide.0', 'ide.1', 'ide.2'] },
        { say: 'This works backwards too. A name ending in i d e tells you the elements: copper oxide contains copper and oxygen.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Calcium reacts with chlorine. Which is the correct word equation?',
          choices: ['calcium + chlorine → calcium chloride', 'calcium chloride → calcium + chlorine', 'calcium + chlorine → chlorine calcide', 'calcium + chloride → calcium chlorine'],
          answer: 0,
          working: 'The reactants go on the left. The metal comes first in the name, and chlorine becomes chloride.',
        },
      ],
      lines: [
        { say: 'Your turn. Calcium reacts with chlorine. Which is the correct word equation? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. The reactants, calcium and chlorine, go on the left. In the product’s name, the metal comes first, and chlorine becomes chloride: calcium chloride.', show: 'q.answer' },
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
            ['reactants', '→', 'products'],
            ['+', '→', 'separates substances'],
            ['burning', '→', { text: 'oxygen is a reactant', on: true }],
            ['metal first', '·', 'non-metal', '→', '-ide'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A word equation reads reactants, an arrow, then products.', show: ['step', 'recap.0'] },
        { say: 'A plus sign separates the substances on each side.', show: 'recap.1' },
        { say: 'When something burns, oxygen is a reactant.', show: 'recap.2' },
        { say: 'And a metal and a non-metal make a compound named metal first, then the non-metal ending in i d e.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the magnesium',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the magnesium', md: 'It burns in oxygen to make magnesium oxide.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['magnesium', '+', 'oxygen', '→', { text: 'magnesium oxide', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the magnesium. Burning means reacting with oxygen, so oxygen is a reactant alongside the magnesium.', show: ['end', 'ans.0'] },
        { say: 'The white ash is magnesium oxide, named metal first, then oxygen with the ending i d e. So the word equation is magnesium plus oxygen gives magnesium oxide. Next, you will look closely at burning.' },
      ],
    },
  ],
};

export default video;
