import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { arrow, labels, mol, plus, row, stack } from './lib/c10-4-figures.ts';
import { zincInAcid } from './lib/c10-particles.ts';

// Magnesium burning: two magnesium atoms and an oxygen molecule become two units of magnesium oxide.
const burn = row({ terms: [stack(mol('mg1', ['Mg']), mol('mg2', ['Mg'])), plus('p'), mol('o2', ['O', 'O']), arrow('arr'), stack(mol('mgo1', ['Mg', 'O']), mol('mgo2', ['Mg', 'O']))] });
const burnLabels = labels([
  { id: 'reactants', at: [(burn.mid.mg1 + burn.mid.o2) / 2, -1.3], tex: '\\text{reactants}', tone: 'adj' },
  { id: 'products', at: [burn.mid.mgo1, -1.3], tex: '\\text{products}', tone: 'good' },
]);

const video: Explainer = {
  id: 'c10-4-1',
  lessonId: 'c10-4-1',
  title: 'Word Equations and Conservation of Mass, Part 1: Reactants, Products and Word Equations',
  style: 'paper',
  thumbnailTitle: 'Reactants and Products',
  thumbnail: 'mg',
  summary:
    'In a chemical reaction the reactants are used up and new substances, the products, form, as the atoms are rearranged. A word equation names the reactants on the left of an arrow and the products on the right, and leaves out catalysts and energy.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Word equations', md: 'A match flares into flame, smoke and ash.', question: 'Has anything in it been destroyed?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['match head', '→', 'flame', '·', 'smoke', '·', 'ash']] },
      ],
      lines: [
        { say: 'Strike a match, and its head flares into flame, smoke and a little ash.', show: 'hook' },
        { say: 'A moment later the head is gone, and only a black stub is left.', show: 'x' },
        { say: 'It looks as if the match head has been destroyed. Has it?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to name the reactants and products of a reaction, and write a word equation.' },
      ],
    },
    {
      chapter: 'Reactants and products',
      layout: 'split',
      leftWidth: 640,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'reactants and products' }, figure('mg', [burn, burnLabels], 360)],
      right: [
        { kind: 'callout', id: 'rx', tone: 'definition', title: 'Chemical reaction', md: 'Substances change into **new substances** with different properties. The atoms are rearranged; none are made and none are destroyed.' },
        { kind: 'callout', id: 'rp', tone: 'definition', title: 'Reactants and products', md: 'The **reactants** are used up. The **products** are the new substances that form.' },
      ],
      lines: [
        { say: 'In a chemical reaction, substances change into new substances with different properties. The atoms are rearranged. None are made, and none are destroyed.', show: ['step', 'rx'] },
        { say: 'When magnesium ribbon burns, it reacts with oxygen from the air and leaves a white powder of magnesium oxide.', show: ['mg.mg1', 'mg.mg2', 'mg.p', 'mg.o2', 'mg.arr', 'mg.mgo1', 'mg.mgo2'] },
        { say: 'Magnesium and oxygen are the reactants: the substances you start with, which are used up.', show: ['rp', 'mg.reactants'], focus: ['mg.mg1', 'mg.mg2', 'mg.o2'] },
        { say: 'Magnesium oxide is the product: the new substance that forms. The same atoms are there at the end, in new partnerships.', show: 'mg.products', focus: ['mg.mgo1', 'mg.mgo2'] },
      ],
    },
    {
      chapter: 'Word equations',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'word equations' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Word equation', md: 'The **reactants** on the left of an arrow and the **products** on the right, with a $+$ between substances on the same side. The arrow reads “react to form”.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{reactants} \\rightarrow \\text{products}', '\\text{magnesium} + \\text{oxygen} \\rightarrow \\text{magnesium oxide}'] },
      ],
      lines: [
        { say: 'A word equation names the reactants on the left of an arrow, and the products on the right, with a plus sign between substances on the same side. The arrow reads: react to form.', show: ['step', 'def', 'm.0'], focus: 'm.0' },
        { say: 'So for burning magnesium, the word equation is magnesium plus oxygen gives magnesium oxide.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'A reaction up close',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'a reaction up close' }, zincInAcid('zn', 420)],
      right: [{ kind: 'callout', id: 'see', tone: 'tip', title: 'Used up, and new', md: 'The **zinc** and the **acid** are used up: the reactants. **Zinc chloride**, dissolved, and **hydrogen gas** are new: the products.' }],
      lines: [
        { say: 'Here is a reaction to watch before you write its equation. A piece of zinc sits in dilute hydrochloric acid.', show: ['step', 'zn', 'zn.labels'] },
        { say: 'Particles of the acid pull zinc atoms off into the solution, where they make zinc chloride. The hydrogen left behind pairs up into molecules of hydrogen gas, which bubble away.', play: 'zn.fizz', focus: 'zn.z' },
        { say: 'As it goes on, the zinc and the acid are used up: they are the reactants. Zinc chloride and hydrogen are new: they are the products.', show: 'see' },
      ],
    },
    {
      chapter: 'Zinc in acid',
      layout: 'split',
      leftWidth: 500,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'zinc in acid' },
        {
          kind: 'bullets',
          id: 'steps',
          items: ['**Find the reactants:** the substances used up.', '**Find the products:** the new substances.', '**Leave out** catalysts and energy.', '**Write** reactants → products.'],
        },
      ],
      right: [
        { kind: 'text', id: 'q', size: 'md', md: 'Zinc granules are dropped into dilute hydrochloric acid. They fizz as hydrogen gas bubbles off, and zinc chloride forms in the solution.' },
        { kind: 'table', id: 't', head: ['Reactants (used up)', 'Products (new)'], rows: [['zinc', 'zinc chloride'], ['hydrochloric acid', 'hydrogen']] },
        { kind: 'text', id: 'a', size: 'md', md: '**zinc + hydrochloric acid → zinc chloride + hydrogen**' },
      ],
      lines: [
        { say: 'To write a word equation from a description, find the reactants, which are used up, and the products, which are new.', show: ['step', 'steps.0', 'steps.1'] },
        { say: 'Leave out anything that is neither used up nor formed, such as a catalyst. Leave out energy too: heat and light are not substances.', show: ['steps.2', 'steps.3'] },
        { say: 'Zinc granules are dropped into dilute hydrochloric acid. They fizz as hydrogen bubbles off, and zinc chloride forms in the solution.', show: 'q' },
        { say: 'Zinc and hydrochloric acid are used up, so they are the reactants. Zinc chloride and hydrogen are new, so they are the products.', show: ['t.0', 't.1'], focus: 't' },
        { say: 'So zinc plus hydrochloric acid gives zinc chloride plus hydrogen.', show: 'a' },
      ],
    },
    {
      chapter: 'Heat and catalysts',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'heat and catalysts' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{copper(II) carbonate} \\rightarrow \\text{copper(II) oxide} + \\text{carbon dioxide}'] },
        { kind: 'callout', id: 'cat', tone: 'mistake', title: 'A catalyst is not a reactant', md: 'Manganese(IV) oxide speeds up the breakdown of hydrogen peroxide but is still there, unchanged, at the end. The word equation is **hydrogen peroxide → water + oxygen**.' },
      ],
      lines: [
        { say: 'When green copper two carbonate is heated, it breaks down into black copper two oxide and carbon dioxide. Heat is not a substance, so there is one reactant.', caption: 'When green copper(II) carbonate is heated, it breaks down into black copper(II) oxide and carbon dioxide. Heat is not a substance, so there is one reactant.', show: ['step', 'm'] },
        { say: 'A catalyst is left out as well. Manganese four oxide speeds up the breakdown of hydrogen peroxide, but it is still there, unchanged, at the end.', caption: 'A catalyst is left out as well. Manganese(IV) oxide speeds up the breakdown of hydrogen peroxide, but it is still there, unchanged, at the end.', show: 'cat' },
        { say: 'So it is neither a reactant nor a product: hydrogen peroxide gives water plus oxygen. Some books write a catalyst above the arrow, but never as a reactant.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'An iron nail is placed in copper(II) sulfate solution. A coating of copper forms on the nail, and iron(II) sulfate forms in the solution. Which word equation describes the reaction?',
          choices: [
            'iron(II) sulfate + copper → iron + copper(II) sulfate',
            'iron + copper(II) sulfate → iron(II) sulfide + copper',
            'iron + copper(II) sulfate → iron(II) sulfate + copper',
            'iron + copper(II) sulfate + copper → iron(II) sulfate',
          ],
          answer: 2,
          working: 'Used up: iron and copper(II) sulfate, on the left. New: iron(II) sulfate and copper, on the right.',
        },
      ],
      lines: [
        { say: 'Your turn. An iron nail is placed in copper two sulfate solution. Copper coats the nail, and iron two sulfate forms. Which word equation describes the reaction? Pause the video and try it.', caption: 'Your turn. An iron nail is placed in copper(II) sulfate solution. Copper coats the nail, and iron(II) sulfate forms. Which word equation describes the reaction? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. Iron and copper two sulfate are used up, so they go on the left. Iron two sulfate and copper are new, so they go on the right. Choice A has the arrow the wrong way round.', caption: 'The answer is C. Iron and copper(II) sulfate are used up, so they go on the left. Iron(II) sulfate and copper are new, so they go on the right. Choice A has the arrow the wrong way round.', show: 'q.answer' },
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
            ['atoms', '→', 'rearranged', '·', 'reactants used', '·', 'products form'],
            ['reactants', '→', 'products'],
            ['catalysts and energy', '→', { text: 'left out', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a reaction, atoms are rearranged into new substances. The reactants are used up, and the products form.', show: ['step', 'recap.0'] },
        { say: 'A word equation puts the reactants on the left of the arrow and the products on the right.', show: 'recap.1' },
        { say: 'Leave out catalysts and energy.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the match',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the match', md: 'Every atom is still there.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['match head + oxygen', '→', 'new substances', '·', { text: 'same atoms', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the match. Nothing was destroyed. The match head reacted with oxygen in the air, and its atoms joined new partners.', show: ['end', 'ans.0'] },
        { say: 'They left as smoke, gases and ash, which are the products. Every atom that was in the match head is still there, just rearranged. In part two, you will identify products with simple tests. See you there!' },
      ],
    },
  ],
};

export default video;
