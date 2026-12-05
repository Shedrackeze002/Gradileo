import type { Explainer } from '@/video/script.ts';
import { methaneBurning } from './lib/c30-organic.ts';
import { figure } from '@/video/solids.ts';
import { enthalpyLevels } from './lib/c30-1b-figures.ts';

// Methane and oxygen taken apart into their elements, and carbon dioxide and water vapour built
// from them (not to scale, as in the lesson).
const route = figure(
  'd',
  [
    enthalpyLevels({
      top: 7,
      levels: [
        { id: 'elements', y: 6.0, from: 0.4, to: 12.6, tex: '\\ce{C(s) + 2H2(g) + 2O2(g)}' },
        { id: 'reactants', y: 4.8, from: 0.4, to: 7.6, tex: '\\ce{CH4(g) + 2O2(g)}', place: 'below right' },
        { id: 'products', y: 1.0, from: 5.0, to: 12.6, tex: '\\ce{CO2(g) + 2H2O(g)}', place: 'below right', labelX: 7.8 },
      ],
      arrows: [
        { id: 'apart', from: [2.0, 4.8], to: [2.0, 6.0], tex: '+74.6\\ \\text{kJ}', side: 'east' },
        { id: 'build', from: [12.0, 6.0], to: [12.0, 1.0], tex: '-877.1\\ \\text{kJ}', side: 'east' },
        { id: 'direct', from: [7.0, 4.8], to: [7.0, 1.0], tex: '-802.5\\ \\text{kJ}', side: 'east', tone: 'theta' },
      ],
      notes: [{ id: 'scale', at: [2.4, 1.6], tex: '\\text{not to scale}' }],
      room: [[14.6, 0]],
    }),
  ],
  520,
);

const video: Explainer = {
  id: 'c30-1-6-c',
  lessonId: 'c30-1-6',
  title: 'Enthalpies of Formation, Part 3: The Route Through the Elements',
  style: 'paper',
  thumbnailTitle: 'The Route Through the Elements',
  thumbnail: 'd',
  summary:
    'Any reaction can be imagined in two steps: take the reactants apart into their elements, then build the products from them. By Hess’s law, ΔrH° = Σ nΔfH°(products) − Σ nΔfH°(reactants). For methane burning to carbon dioxide and water vapour, ΔrH° = −877.1 − (−74.6) = −802.5 kJ.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Using enthalpies of formation', md: 'Burning methane.', question: 'Can a short table find ΔH?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['CH₄', '+', '2O₂', '→', 'CO₂', '+', '2H₂O']] },
      ],
      lines: [
        { say: 'With Hess’s law, a short table of enthalpies of formation is enough for any reaction between its compounds.', show: 'hook' },
        { say: 'Burning methane is a good test: four substances, one table.', show: 'x' },
        { say: 'How can a table of formations give delta H for burning?', show: 'hook.question' },
        { say: 'By the end of this part, you will follow a detour through the elements, and turn it into a formula.' },
      ],
    },
    {
      chapter: 'Burning methane, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'burning methane, up close' }, methaneBurning('mb')],
      lines: [
        { say: 'Here is a methane molecule and two oxygen molecules.', show: ['step', 'mb'] },
        { say: 'Watch every bond break and the atoms join up as carbon dioxide and water.', play: 'mb.burn' },
        { say: 'We can imagine the same change as a detour: break everything down to the elements, then build the products from them. Enthalpies of formation measure each half of that detour.' },
      ],
    },
    {
      chapter: 'A detour through the elements',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'a detour through the elements' }, route],
      lines: [
        { say: 'Any reaction can be imagined in two steps through the elements. Take methane burning to carbon dioxide and water vapour.', show: ['step', 'd.axis', 'd.reactants', 'd.products', 'd.elements', 'd.scale'] },
        { say: 'First, take the reactants apart into their elements. That is the reverse of the formation of methane, so it absorbs seventy-four point six kilojoules. Oxygen is already an element.', show: 'd.apart', focus: 'd.apart' },
        {
          say: 'Then build the products from the elements. Forming carbon dioxide and two moles of water vapour releases three hundred ninety-three point five, plus two times two hundred forty-one point eight: eight hundred seventy-seven point one kilojoules in all.',
          show: 'd.build',
          focus: 'd.build',
        },
        { say: 'By Hess’s law, the direct change is the sum of the two steps: positive seventy-four point six, minus eight hundred seventy-seven point one, is negative eight hundred two point five kilojoules.', show: 'd.direct', focus: 'd.direct' },
      ],
    },
    {
      chapter: 'Products minus reactants',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'products minus reactants' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\Delta_r H^\\circ = \\sum n\\,\\Delta_f H^\\circ(\\text{products}) - \\sum n\\,\\Delta_f H^\\circ(\\text{reactants})'] },
        { kind: 'text', id: 'n', size: 'md', md: '$n$ is the coefficient of each substance in the balanced equation.' },
      ],
      lines: [
        { show: 'step', say: 'Taking the reactants apart is the reverse of their formation equations, so it subtracts their enthalpies of formation. Building the products adds theirs.' },
        { say: 'So delta H of the reaction is the sum of the enthalpies of formation of the products, minus the sum for the reactants.', show: 'm', focus: 'm' },
        { say: 'Each value is multiplied by its coefficient in the balanced equation.', show: 'n' },
      ],
    },
    {
      chapter: 'Burning methane',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'burning methane' },
        {
          kind: 'table',
          id: 't',
          head: ['Substance', '$\\Delta_f H^\\circ$ (kJ/mol)', 'Substance', '$\\Delta_f H^\\circ$ (kJ/mol)'],
          rows: [
            ['$\\ce{CO2(g)}$', '$-393.5$', '$\\ce{H2O(g)}$', '$-241.8$'],
            ['$\\ce{CH4(g)}$', '$-74.6$', '$\\ce{O2(g)}$', '$0$'],
          ],
        },
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          lines: [
            '\\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)}',
            '\\text{Products: } (-393.5) + 2(-241.8) = -877.1\\ \\text{kJ}',
            '\\text{Reactants: } (-74.6) + 2(0) = -74.6\\ \\text{kJ}',
            '\\Delta_r H^\\circ = -877.1 - (-74.6) = -802.5\\ \\text{kJ}',
          ],
        },
      ],
      lines: [
        { say: 'Now use the formula for burning methane. Here are the standard enthalpies of formation you need.', show: ['step', 't', 'm.0'] },
        { say: 'Products: carbon dioxide, plus two moles of water vapour, at negative two hundred forty-one point eight each. That is negative eight hundred seventy-seven point one kilojoules.', show: 'm.1', focus: ['m.1', 't.0'] },
        { say: 'Reactants: methane, plus two moles of oxygen. Oxygen is an element in its standard state, so it counts as zero.', show: 'm.2', focus: ['m.2', 't.1'] },
        { say: 'Products minus reactants: delta H is negative eight hundred two point five kilojoules, the same as the detour through the elements.', show: 'm.3', focus: ['m.3', 't'] },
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
            'Find $\\Delta_r H^\\circ$ for $\\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, using $\\Delta_f H^\\circ$ values of $-1207.6\\ \\text{kJ/mol}$ for $\\ce{CaCO3(s)}$, $-634.9\\ \\text{kJ/mol}$ for $\\ce{CaO(s)}$ and $-393.5\\ \\text{kJ/mol}$ for $\\ce{CO2(g)}$.',
          choices: ['$+179.2\\ \\text{kJ}$', '$-179.2\\ \\text{kJ}$', '$-2236.0\\ \\text{kJ}$', '$+2236.0\\ \\text{kJ}$'],
          answer: 0,
          working: 'Products: $(-634.9) + (-393.5) = -1028.4\\ \\text{kJ}$. Reactants: $-1207.6\\ \\text{kJ}$. $\\Delta_r H^\\circ = -1028.4 - (-1207.6) = +179.2\\ \\text{kJ}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Find delta H for calcium carbonate breaking down into calcium oxide and carbon dioxide, using the values on the screen. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, positive one hundred seventy-nine point two kilojoules. The products add to negative one thousand twenty-eight point four, and products minus reactants is positive: the reaction is endothermic. Choice B subtracts the wrong way round.', show: 'q.answer' },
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
            ['reactants', '→', 'elements', '→', 'products'],
            ['ΔH', '=', 'Σ products − Σ reactants'],
            ['elements', '→', { text: 'zero', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Any reaction can go by way of the elements: take the reactants apart, then build the products.', show: ['step', 'recap.0'] },
        { say: 'So delta H is the sum of the enthalpies of formation of the products, minus the sum for the reactants, each times its coefficient.', show: 'recap.1' },
        { say: 'Elements in their standard states count as zero.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to methane',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to methane', md: 'Products minus reactants.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['ΔcH(CH₄)', '=', { text: '−802 kJ/mol', on: true }]] },
      ],
      lines: [
        { say: 'Now back to burning methane. Add the enthalpies of formation of carbon dioxide and two waters, and subtract methane’s. Oxygen counts as zero.', show: ['end', 'ans.0'] },
        { say: 'The result is about negative eight hundred two kilojoules for each mole of methane, from a table of just three numbers. In part four, you will watch the signs and states, and work backwards. See you there!' },
      ],
    },
  ],
};

export default video;
