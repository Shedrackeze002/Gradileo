import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';
import { figure } from '@/video/solids.ts';
import { flow } from './lib/c20-4a-figures.ts';

// Mass and amount, joined both ways through the molar mass.
const bridge = figure(
  'f',
  [
    flow({
      nodes: [
        { id: 'm', tex: '\\begin{gathered}\\text{mass}\\\\ m\\ (\\text{g})\\end{gathered}', tone: 'opp' },
        { id: 'n', tex: '\\begin{gathered}\\text{amount}\\\\ n\\ (\\text{mol})\\end{gathered}', tone: 'brand' },
      ],
      arrows: [
        { id: 'a1', from: 'm', to: 'n', tex: '\\div M', tone: 'good' },
        { id: 'a2', from: 'n', to: 'm', tex: '\\times M', tone: 'theta' },
      ],
      width: 3.2,
      height: 2,
      gap: 4.2,
    }),
  ],
  230,
);

const video: Explainer = {
  id: 'c20-4-3-c',
  lessonId: 'c20-4-3',
  title: 'The Mole and Molar Mass, Part 3: Mass and Amount',
  style: 'paper',
  thumbnailTitle: 'Mass and Amount',
  thumbnail: 'f',
  summary:
    'The molar mass connects a mass with an amount in moles: n = m/M and m = nM. So 25.0 g of sodium chloride (58.44 g/mol) is 0.428 mol, and 2.50 mol of carbon dioxide (44.01 g/mol) is 110 g. When the molar mass is not given, work it out first, to two decimal places.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Mass and moles', md: '8.02 g of methane.', question: 'How many moles is that?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['8.02 g', 'CH₄', '→', '? mol']] },
      ],
      lines: [
        { say: 'A balance measures grams, but chemists count particles in moles. The molar mass is the bridge.', show: 'hook' },
        { say: 'Here is eight point nought two grams of methane, C H four.', show: 'x' },
        { say: 'The question gives no molar mass. How many moles is it?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to change a mass into moles, and moles back into a mass.' },
      ],
    },
    {
      chapter: 'One mole of methane',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'one mole of methane' }, reaction('me', { from: [{ t: 'C', label: 'C: 12.01' }, { t: 'H', n: 4, label: 'H: 1.01 each' }], to: [{ t: 'CH4', label: 'CH₄' }], foot: { after: '1 mol CH₄ = 16.05 g' } })],
      lines: [
        { say: 'Here is one carbon atom and four hydrogen atoms.', show: ['step', 'me'] },
        { say: 'Watch them join into a methane molecule, with a molar mass of sixteen point zero five grams per mole.', caption: 'Watch them join into a methane molecule, with a molar mass of 16.05 g/mol.', play: 'me.go' },
        { say: 'So sixteen point zero five grams of methane is one mole. Any other mass divided by that gives the amount in moles.', caption: 'So 16.05 g of methane is one mole. Any other mass divided by that gives the amount in moles.' },
      ],
    },
    {
      chapter: 'Two formulas',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'two formulas' },
        bridge,
        { kind: 'math', id: 'm', size: 'lg', lines: ['n = \\dfrac{m}{M} \\qquad\\qquad m = nM'] },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'Let the units decide', md: '$\\text{g} \\div \\text{g/mol} = \\text{mol}$, and $\\text{mol} \\times \\text{g/mol} = \\text{g}$. An answer in $\\text{mol/g}$ means the fraction is upside down.' },
      ],
      lines: [
        { say: 'The molar mass connects the mass you can weigh with the amount in moles.', show: ['step', 'f.m', 'f.n'] },
        { say: 'To go from grams to moles, divide by the molar mass: n equals m over capital M.', caption: 'To go from grams to moles, divide by the molar mass: n = m/M.', show: ['f.a1', 'm'], focus: 'f.a1' },
        { say: 'To go back from moles to grams, multiply: m equals n times capital M.', caption: 'To go back from moles to grams, multiply: m = nM.', show: 'f.a2', focus: 'f.a2' },
        { say: 'Let the units decide. Grams divided by grams per mole leaves moles, and moles times grams per mole leaves grams. If your answer comes out in moles per gram, the fraction is upside down.', show: 'tip' },
      ],
    },
    {
      chapter: 'From mass to moles',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'from mass to moles' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'How many moles are in $25.0\\ \\text{g}$ of sodium chloride, $\\ce{NaCl}$, to the nearest thousandth? The molar mass of sodium chloride is $58.44\\ \\text{g/mol}$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['n = \\dfrac{m}{M} = \\dfrac{25.0\\ \\text{g}}{58.44\\ \\text{g/mol}} = 0.4278\\ \\text{mol}', 'n \\approx \\good{0.428\\ \\text{mol}}'] },
      ],
      lines: [
        { say: 'How many moles are in twenty-five point zero grams of sodium chloride? Its molar mass is fifty-eight point four four grams per mole.', show: ['step', 'q'] },
        { say: 'Divide the mass by the molar mass. Twenty-five point zero over fifty-eight point four four is zero point four two seven eight moles. The grams cancel, leaving moles.', show: 'm.0', focus: 'm.0' },
        { say: 'To the nearest thousandth, zero point four two eight moles.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'From moles to mass',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'from moles to mass' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'What is the mass of $2.50\\ \\text{mol}$ of carbon dioxide, $\\ce{CO2}$, to the nearest whole number? The molar mass of carbon dioxide is $44.01\\ \\text{g/mol}$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['m = nM = 2.50\\ \\text{mol} \\times 44.01\\ \\text{g/mol} = 110.025\\ \\text{g}', 'm \\approx \\good{110\\ \\text{g}}'] },
      ],
      lines: [
        { say: 'What is the mass of two point five zero moles of carbon dye-oxide? Its molar mass is forty-four point zero one grams per mole.', caption: 'What is the mass of 2.50 mol of carbon dioxide? Its molar mass is 44.01 g/mol.', show: ['step', 'q'] },
        { say: 'Multiply the amount by the molar mass. Two point five zero times forty-four point zero one is one hundred ten point zero two five grams.', show: 'm.0', focus: 'm.0' },
        { say: 'To the nearest whole number, one hundred ten grams.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Molar mass first',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'molar mass first' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'A sample of sodium hydrogen carbonate, $\\ce{NaHCO3}$, has a mass of $12.5\\ \\text{g}$. Find the molar mass to the nearest hundredth, then the amount to the nearest thousandth. Use Na $22.99$, H $1.01$, C $12.01$ and O $16.00\\ \\text{g/mol}$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['M = 22.99 + 1.01 + 12.01 + 3(16.00) = \\good{84.01\\ \\text{g/mol}}', 'n = \\dfrac{12.5}{84.01} = 0.1488\\ \\text{mol} \\approx \\good{0.149\\ \\text{mol}}'] },
      ],
      lines: [
        { show: 'step', say: 'When the molar mass is not given, work it out first, keeping two decimal places, and only then divide.' },
        { say: 'A sample of sodium hydrogen carbonate, baking soda, has a mass of twelve point five grams. How many moles is that?', show: 'q' },
        { say: 'The molar mass: twenty-two point nine nine, plus one point zero one, plus twelve point zero one, plus three times sixteen: eighty-four point zero one grams per mole.', show: 'm.0', focus: 'm.0' },
        { say: 'Then twelve point five over eighty-four point zero one is zero point one four eight eight, or zero point one four nine moles.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How many moles are in $45.0\\ \\text{g}$ of water, $\\ce{H2O}$, to the nearest hundredth? The molar mass of water is $18.02\\ \\text{g/mol}$.',
          choices: ['$810.9\\ \\text{mol}$', '$0.40\\ \\text{mol}$', '$2.50\\ \\text{mol}$', '$26.98\\ \\text{mol}$'],
          answer: 2,
          working: '$n = \\dfrac{m}{M} = \\dfrac{45.0}{18.02} = 2.497\\ \\text{mol} \\approx 2.50\\ \\text{mol}$.',
        },
      ],
      lines: [
        { say: 'Your turn. How many moles are in forty-five point zero grams of water, to the nearest hundredth? The molar mass of water is eighteen point zero two grams per mole. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, two point five zero moles: forty-five point zero over eighteen point zero two is two point four nine seven. Choice A multiplies instead of dividing, and choice B divides the wrong way round, so its units would be moles per gram.', show: 'q.answer' },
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
            ['moles', '=', 'mass ÷ M'],
            ['grams', '=', 'moles × M'],
            ['no M given', '→', { text: 'work it out first', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. To get moles, divide the mass by the molar mass.', show: ['step', 'recap.0'] },
        { say: 'To get grams, multiply the moles by the molar mass.', show: 'recap.1' },
        { say: 'And if the molar mass is not given, work it out first.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the methane',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the methane', md: 'Molar mass first.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['M', '=', '12.01 + 4 × 1.01', '=', '16.05', '→', { text: '0.500 mol', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the methane. Work out the molar mass first: twelve point nought one for carbon, plus four times one point nought one, which is sixteen point nought five grams per mole.', show: ['end', 'ans.0'] },
        { say: 'Eight point nought two divided by sixteen point nought five is nought point five nought nought moles. In part four, you will turn moles into numbers of molecules and atoms. See you there!' },
      ],
    },
  ],
};

export default video;
