import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';

const video: Explainer = {
  id: 'cx-3-2',
  lessonId: 'cx-3-2',
  title: 'Atom Economy',
  style: 'paper',
  thumbnail: false,
  summary:
    'Atom economy is the percentage of the mass of the reactants that ends up in the desired product: the total relative formula mass of the desired product divided by that of all the reactants, times 100. It comes from the balanced equation alone, while percentage yield comes from what is actually collected.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Atom economy', md: 'A perfect reaction, half wasted.', question: 'How can that be?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['100% yield', '+', '50% waste', '?']] },
      ],
      lines: [
        { say: 'A factory can run a reaction perfectly, losing not one gram.', show: 'hook' },
        { say: 'It can still turn half of what it buys into waste.', show: 'x' },
        { say: 'How can a perfect reaction waste so much?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will calculate atom economy, and see how it differs from yield.' },
      ],
    },
    {
      chapter: 'Where the atoms end up',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'where the atoms end up' }, reaction('lm', { from: [{ t: 'CaCO3' }], to: [{ t: 'CaO', label: 'CaO, wanted', tone: 'good' }, { t: 'CO2', label: 'CO₂, waste', tone: 'bad' }], foot: { after: '56.08 of every 100.09 mass units end up in lime' } })],
      lines: [
        { say: 'Here is one unit of calcium carbonate, limestone. Heated, it breaks down to make lime, calcium oxide.', show: ['step', 'lm'] },
        { say: 'Watch where the atoms go. The calcium and one oxygen end up in the lime we want, but a carbon and two oxygens leave as carbon dioxide, a waste product.', play: 'lm.go' },
        { say: 'Only fifty-six point zero eight of every one hundred point zero nine mass units end up in the product, so the atom economy is about fifty-six percent.', caption: 'Only 56.08 of every 100.09 mass units end up in the product, so the atom economy is about 56%.' },
      ],
    },
    {
      chapter: 'What atom economy measures',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'what atom economy measures' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Atom economy', md: 'The **percentage of the mass of the reactants** that ends up in the **desired product**. It is worked out from the balanced equation alone.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{atom economy} = \\dfrac{\\text{total } M_r \\text{ of the desired product}}{\\text{total } M_r \\text{ of all the reactants}} \\times 100\\%'] },
      ],
      lines: [
        { say: 'The atom economy of a reaction is the percentage of the mass of the reactants that ends up in the desired product. It is worked out from the balanced equation alone.', show: ['step', 'def'] },
        { say: 'Divide the total relative formula mass of the desired product by the total for all the reactants, and multiply by one hundred.', caption: 'Divide the total relative formula mass of the desired product by the total for all the reactants, and multiply by 100.', show: 'm', focus: 'm' },
        { say: 'A reaction with only one product has an atom economy of one hundred percent, because every atom of the reactants ends up in that product.', caption: 'A reaction with only one product has an atom economy of 100%, because every atom of the reactants ends up in that product.' },
      ],
    },
    {
      chapter: 'Calculating it',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'calculating it' },
        { kind: 'math', id: 'eq', size: 'lg', lines: ['\\ce{CH4 + H2O -> CO + 3H2}'] },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{reactants} = 16 + 18 = 34', '\\text{hydrogen} = 3 \\times 2 = 6', '\\dfrac{6}{34} \\times 100 = 17.6\\%'] },
      ],
      lines: [
        { say: 'Hydrogen is made from methane and steam. The other product is carbon monoxide. What is the atom economy for making hydrogen?', caption: 'Hydrogen is made from methane and steam: CH₄ + H₂O → CO + 3H₂. What is the atom economy for making hydrogen?', show: ['step', 'eq'] },
        { say: 'Methane has a relative formula mass of sixteen, and water eighteen, so the reactants total thirty-four.', caption: 'Methane has a relative formula mass of 16, and water 18, so the reactants total 34.', show: 'm.0', focus: 'm.0' },
        { say: 'The equation makes three molecules of hydrogen, each with a mass of two, so the desired product totals six.', caption: 'The equation makes 3H₂, each with a mass of 2, so the desired product totals 6.', show: 'm.1', focus: 'm.1' },
        { say: 'Six over thirty-four, times one hundred, is seventeen point six percent. The rest of the mass leaves as carbon monoxide.', caption: '6 ÷ 34 × 100 = 17.6%. The rest of the mass leaves as carbon monoxide.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Count the big numbers', md: 'In $\\ce{2PbO + C -> 2Pb + CO2}$, the lead counts as $2 \\times 207 = 414$, not $207$.' }],
      lines: [
        { say: 'The commonest slip is to forget the number in front of a formula. When an equation makes two atoms of lead, the lead counts as two times two hundred seven, which is four hundred fourteen.', caption: 'The commonest slip is to forget the number in front of a formula. In 2PbO + C → 2Pb + CO₂, the lead counts as 2 × 207 = 414.', show: ['step', 'm'] },
      ],
    },
    {
      chapter: 'Atom economy and yield',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'atom economy and yield' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Percentage yield', md: 'The mass of product **actually collected**, as a percentage of the greatest mass that could have been made.' },
        {
          kind: 'table',
          id: 't',
          head: ['', 'Atom economy', 'Percentage yield'],
          rows: [['Found from', 'The balanced equation', 'Measurements in an experiment'], ['Raised by', 'Choosing a different reaction', 'Carrying out the reaction more carefully']],
        },
      ],
      lines: [
        { say: 'Percentage yield is a different measure. It compares the mass of product actually collected with the greatest mass that could have been made.', show: ['step', 'def'] },
        { say: 'Atom economy is fixed by the equation. Yield depends on how the reaction is carried out, because product is lost when a reaction does not finish, or when the product is separated.', show: 't.0', focus: 't.0' },
        { say: 'So you raise the atom economy by choosing a different reaction, or by finding a use for the other products. You raise the yield by carrying out the reaction more carefully.', show: 't.1', focus: 't.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'In $\\ce{2PbO + C -> 2Pb + CO2}$ the reactants total 458 and the lead totals 414. What is the atom economy for making lead?',
          choices: ['90.4%', '45.2%', '9.6%', '110.6%'],
          answer: 0,
          working: '$\\dfrac{414}{458} \\times 100 = 90.4\\%$',
        },
      ],
      lines: [
        { say: 'Your turn. Lead is extracted by heating lead two oxide with carbon. The reactants have a total relative formula mass of four hundred fifty-eight, and the lead has a total of four hundred fourteen. What is the atom economy for making lead? Pause the video and try it.', caption: 'Your turn. In 2PbO + C → 2Pb + CO₂, the reactants total 458, and the lead totals 414. What is the atom economy for making lead? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, ninety point four percent. Four hundred fourteen over four hundred fifty-eight, times one hundred. Choice B uses only one atom of lead.', caption: 'The answer is A, 90.4%. That is 414 ÷ 458 × 100. Choice B uses only one atom of lead.', show: 'q.answer' },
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
            ['atom economy', '=', 'Mr(product) ÷ Mr(reactants)', '× 100'],
            ['count', '→', 'the coefficients'],
            ['one product', '→', '100%'],
            ['equation', '→', 'economy', '·', 'collected', '→', { text: 'yield', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Atom economy is the total relative formula mass of the desired product, over the total for all the reactants, times one hundred.', caption: 'So, to recap. Atom economy is the total relative formula mass of the desired product, over the total for all the reactants, times 100.', show: ['step', 'recap.0'] },
        { say: 'Count the numbers in front of the formulae.', show: 'recap.1' },
        { say: 'A reaction with one product has an atom economy of one hundred percent.', caption: 'A reaction with one product has an atom economy of 100%.', show: 'recap.2' },
        { say: 'And atom economy comes from the equation, while yield comes from what is actually collected. A higher atom economy means less waste.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the factory',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the factory', md: 'The by-products are the waste.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['unwanted products', '→', { text: 'low atom economy', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the factory. Even with every gram collected, the atoms that end up in unwanted by-products are wasted.', show: ['end', 'ans.0'] },
        { say: 'Only a reaction with a high atom economy makes most of what it buys into product.' },
      ],
    },
  ],
};

export default video;
