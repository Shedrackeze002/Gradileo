import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';

const video: Explainer = {
  id: 'c30-1-6-d',
  lessonId: 'c30-1-6',
  title: 'Enthalpies of Formation, Part 4: Signs, States and Working Backwards',
  style: 'paper',
  thumbnailTitle: 'Signs, States and Working Backwards',
  thumbnail: false,
  summary:
    'In a blast furnace, Fe₂O₃(s) + 3CO(g) → 2Fe(s) + 3CO₂(g) has ΔrH° = −1180.5 − (−1155.7) = −24.8 kJ. Subtract products minus reactants, multiply every enthalpy of formation by its coefficient, and use the right state of water. Most compounds have negative enthalpies of formation, and the same equation can be solved for an unknown one: propane’s is −103.8 kJ/mol.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Signs, states and slips', md: 'A blast furnace makes iron.', question: 'Does it release energy or absorb it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Fe₂O₃', '+', '3CO', '→', '2Fe', '+', '3CO₂']] },
      ],
      lines: [
        { say: 'In a blast furnace, carbon monoxide takes the oxygen from iron ore to make iron.', show: 'hook' },
        { say: 'A table of enthalpies of formation can answer questions about it in a few lines.', show: 'x' },
        { say: 'Does that reaction release energy or absorb it?', show: 'hook.question' },
        { say: 'By the end of this part, you will work it out, avoid three common slips, and work backwards to an unknown enthalpy of formation.' },
      ],
    },
    {
      chapter: 'Breaking down limestone',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'breaking down limestone' }, reaction('lm', { from: [{ t: 'CaCO3' }], to: [{ t: 'CaO' }, { t: 'CO2' }] })],
      lines: [
        { say: 'Here is a unit of calcium carbonate.', show: ['step', 'lm'] },
        { say: 'Heat it, and it breaks down into calcium oxide and carbon dioxide.', play: 'lm.go' },
        { say: 'This needs strong heating, which tells you the products hold more energy than the reactant: the enthalpy change is positive. Reading the sign like this is a quick check on any answer.' },
      ],
    },
    {
      chapter: 'Smelting iron',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'smelting iron' },
        { kind: 'text', id: 'q', size: 'lg', md: '$\\ce{Fe2O3(s) + 3CO(g) -> 2Fe(s) + 3CO2(g)}$' },
        {
          kind: 'table',
          id: 't',
          head: ['Substance', '$\\Delta_f H^\\circ$ (kJ/mol)', 'Substance', '$\\Delta_f H^\\circ$ (kJ/mol)'],
          rows: [
            ['$\\ce{Fe2O3(s)}$', '$-824.2$', '$\\ce{CO(g)}$', '$-110.5$'],
            ['$\\ce{Fe(s)}$', '$0$', '$\\ce{CO2(g)}$', '$-393.5$'],
          ],
        },
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          lines: [
            '\\text{Products: } 2(0) + 3(-393.5) = -1180.5\\ \\text{kJ}',
            '\\text{Reactants: } (-824.2) + 3(-110.5) = -1155.7\\ \\text{kJ}',
            '\\Delta_r H^\\circ = -1180.5 - (-1155.7) = -24.8\\ \\text{kJ}',
          ],
        },
      ],
      lines: [
        { say: 'Carbon monoxide reduces iron three oxide to iron, and forms carbon dioxide. Here are the values you need.', caption: 'Carbon monoxide reduces iron(III) oxide to iron, and forms carbon dioxide. Here are the values you need.', show: ['step', 'q', 't'] },
        { say: 'Products: two moles of iron, an element, count as zero. Three moles of carbon dioxide give negative one thousand one hundred eighty point five kilojoules.', show: 'm.0', focus: ['m.0', 't.1'] },
        { say: 'Reactants: iron three oxide, plus three moles of carbon monoxide, give negative one thousand one hundred fifty-five point seven.', caption: 'Reactants: iron(III) oxide, plus three moles of carbon monoxide, give −1155.7 kJ.', show: 'm.1', focus: ['m.1', 't.0'] },
        { say: 'Products minus reactants: delta H is negative twenty-four point eight kilojoules. The reaction is slightly exothermic.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Three slips',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'three slips' },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            'Subtract **products − reactants**. The other way round gives the right size with the wrong sign.',
            'Multiply **every** $\\Delta_f H^\\circ$ by its coefficient before adding.',
            'Use the value for the right **state**: $\\ce{H2O(l)}$ $-285.8$ and $\\ce{H2O(g)}$ $-241.8\\ \\text{kJ/mol}$ differ by $44.0\\ \\text{kJ/mol}$.',
          ],
        },
      ],
      lines: [
        { say: 'Three slips are common. First, subtract in the order products minus reactants. The other way round gives the right size, but the wrong sign.', show: ['step', 'b.0'], focus: 'b.0' },
        { say: 'Second, multiply every enthalpy of formation by its coefficient before adding.', show: 'b.1', focus: 'b.1' },
        { say: 'Third, use the value for the right state. Liquid water and water vapour differ by forty-four kilojoules per mole: the energy absorbed when one mole of liquid water evaporates.', show: 'b.2', focus: 'b.2' },
      ],
    },
    {
      chapter: 'What the sign says',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'what the sign says' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\Delta_f H^\\circ(\\ce{CO2(g)}) = -393.5\\ \\text{kJ/mol}', '\\Delta_f H^\\circ(\\ce{C2H2(g)}) = +227.4\\ \\text{kJ/mol}'] },
        { kind: 'callout', id: 'note', tone: 'key', title: 'The sign of an enthalpy of formation', md: 'Negative: the compound is **lower** in enthalpy than its elements. Positive: it holds **more** enthalpy than its elements.' },
      ],
      lines: [
        { say: 'Most compounds have negative enthalpies of formation. Forming them from their elements releases energy, so they are lower in enthalpy than their elements.', show: ['step', 'm.0', 'note'], focus: 'm.0' },
        { say: 'A few, such as ethyne, have positive values. Ethyne holds more enthalpy than its elements, which is one reason it burns with such a hot flame.', caption: 'A few, such as ethyne, C₂H₂, have positive values. Ethyne holds more enthalpy than its elements, which is one reason it burns with such a hot flame.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Working backwards',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'working backwards' },
        { kind: 'text', id: 'q', size: 'md', md: 'For $\\ce{C3H8(g) + 5O2(g) -> 3CO2(g) + 4H2O(g)}$, $\\Delta_r H^\\circ = -2043.9\\ \\text{kJ}$. Find $\\Delta_f H^\\circ$ of propane, using $-393.5\\ \\text{kJ/mol}$ for $\\ce{CO2(g)}$ and $-241.8\\ \\text{kJ/mol}$ for $\\ce{H2O(g)}$.' },
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          lines: [
            '\\text{Products: } 3(-393.5) + 4(-241.8) = -2147.7\\ \\text{kJ}',
            '-2043.9 = -2147.7 - x, \\quad x = \\Delta_f H^\\circ(\\ce{C3H8(g)})',
            'x = -2147.7 + 2043.9 = -103.8\\ \\text{kJ/mol}',
          ],
        },
      ],
      lines: [
        { show: 'step', say: 'The same equation can be solved for an unknown enthalpy of formation, once delta H has been measured, usually in a bomb calorimeter.' },
        { say: 'Burning propane has a delta H of negative two thousand forty-three point nine kilojoules. Find the enthalpy of formation of propane.', show: 'q' },
        { say: 'Products: three moles of carbon dioxide and four moles of water vapour give negative two thousand one hundred forty-seven point seven kilojoules.', show: 'm.0', focus: 'm.0' },
        { say: 'Call propane’s value x. Oxygen counts as zero, so delta H equals the products minus x.', show: 'm.1', focus: 'm.1' },
        { say: 'Solving, x equals negative two thousand one hundred forty-seven point seven, plus two thousand forty-three point nine. That is negative one hundred three point eight kilojoules per mole.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt:
            'For $\\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$, $\\Delta_r H^\\circ = -1366.8\\ \\text{kJ}$. Using $-393.5\\ \\text{kJ/mol}$ for $\\ce{CO2(g)}$ and $-285.8\\ \\text{kJ/mol}$ for $\\ce{H2O(l)}$, find $\\Delta_f H^\\circ$ of ethanol.',
          choices: ['$+277.6\\ \\text{kJ/mol}$', '$-3011.2\\ \\text{kJ/mol}$', '$-277.6\\ \\text{kJ/mol}$', '$+294.0\\ \\text{kJ/mol}$'],
          answer: 2,
          working: 'Products: $2(-393.5) + 3(-285.8) = -1644.4\\ \\text{kJ}$. Then $-1366.8 = -1644.4 - x$, so $x = -1644.4 + 1366.8 = -277.6\\ \\text{kJ/mol}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Burning ethanol has the delta H on the screen. Find the standard enthalpy of formation of ethanol. Pause the video and try it.', show: 'q', wait: 6 },
        {
          say: 'The answer is C, negative two hundred seventy-seven point six kilojoules per mole. The products add to negative one thousand six hundred forty-four point four, and that minus x equals delta H. Choice A has the right size, but the wrong sign.',
          show: 'q.answer',
        },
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
            ['products − reactants', '·', 'coefficients', '·', 'states'],
            ['most compounds', '→', 'ΔfH° < 0'],
            ['measured ΔH', '→', { text: 'unknown ΔfH°', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Subtract products minus reactants, with every coefficient, and the right state of each substance.', show: ['step', 'recap.0'] },
        { say: 'Most compounds have negative enthalpies of formation: they are lower in enthalpy than their elements.', show: 'recap.1' },
        { say: 'And with a measured delta H, the same equation gives an unknown enthalpy of formation.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the blast furnace',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the blast furnace', md: 'A small release of energy.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['smelting', '→', { text: 'ΔH < 0', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the blast furnace. Three carbon dioxides minus iron ore and three carbon monoxides gives a negative delta H.', show: ['end', 'ans.0'] },
        { say: 'So smelting releases a little energy, and iron, an element, counts as zero. That completes this lesson. Next, you will look at activation energy and catalysts.' },
      ],
    },
  ],
};

export default video;
