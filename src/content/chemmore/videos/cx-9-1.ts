import type { Explainer } from '@/video/script.ts';
import { electrophilicAddition, nucleophilicSubstitution } from './lib/cx-molecules.ts';

const video: Explainer = {
  id: 'cx-9-1',
  lessonId: 'cx-9-1',
  title: 'Reaction Mechanisms with Curly Arrows',
  style: 'paper',
  thumbnail: false,
  summary:
    'A mechanism shows which bonds break and form, with curly arrows for moving electron pairs. Nucleophiles donate electron pairs, electrophiles accept them, and radicals have an unpaired electron. The four first-year mechanisms are free-radical substitution, nucleophilic substitution, elimination and electrophilic addition, where the more stable carbocation gives the major product.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Reaction mechanisms', md: 'An equation shows start and end.', question: 'What happens in between?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['reactants', '→', '?', '→', 'products']] },
      ],
      lines: [
        { say: 'An equation shows what goes in and what comes out.', show: 'hook' },
        { say: 'A mechanism tells the story in between.', show: 'x' },
        { say: 'Which bonds break, which form, and where do the electrons go?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will meet four mechanisms, and draw them with curly arrows.' },
      ],
    },
    {
      chapter: 'The cast',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the cast' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Curly arrow', md: 'The movement of a **pair of electrons**, from a lone pair or a bond to an atom or a new bond.' },
        { kind: 'bullets', id: 'b', items: ['Nucleophile: an electron pair donor, such as $\\ce{OH-}$', 'Electrophile: an electron pair acceptor, such as $\\ce{H+}$', 'Free radical: an unpaired electron, such as $\\ce{Cl^.}$'] },
      ],
      lines: [
        { say: 'A curly arrow shows a pair of electrons moving. It starts at a lone pair or a bond, and points to where the pair goes.', show: ['step', 'def'] },
        { say: 'A nucleophile donates an electron pair. It attacks a slightly positive carbon.', show: 'b.0' },
        { say: 'An electrophile accepts an electron pair. It is attacked by the electrons of a double bond.', show: 'b.1' },
        { say: 'And a free radical has an unpaired electron.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Four mechanisms',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'four mechanisms' },
        { kind: 'table', id: 't', head: ['Mechanism', 'Example'], rows: [['Free-radical substitution', 'methane + chlorine, in UV light'], ['Nucleophilic substitution', 'bromoethane + aqueous NaOH → ethanol'], ['Elimination', '2-bromopropane + hot KOH in ethanol → propene'], ['Electrophilic addition', 'ethene + HBr → bromoethane']] },
      ],
      lines: [
        { say: 'In free-radical substitution, ultraviolet light splits chlorine into radicals. They react with methane in a chain of propagation steps, until two radicals meet and the chain ends.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'In nucleophilic substitution, the hydroxide ion attacks the slightly positive carbon of a halogenoalkane, and the bromide ion leaves.', show: 't.1', focus: 't.1' },
        { say: 'In elimination, the same hydroxide ion, hot and in ethanol, acts as a base. It removes a hydrogen ion, and a double bond forms.', show: 't.2', focus: 't.2' },
        { say: 'In electrophilic addition, the double bond attacks the hydrogen of H B r. That leaves a carbocation, which the bromide ion then attacks.', caption: 'In electrophilic addition, the double bond attacks the hydrogen of HBr. That leaves a carbocation, which the bromide ion then attacks.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Nucleophilic substitution, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'nucleophilic substitution, up close' }, nucleophilicSubstitution('ns')],
      lines: [
        { say: 'Here is nucleophilic substitution up close. The carbon bonded to bromine is slightly positive, because bromine pulls the bond’s electrons towards itself. The hydroxide ion has a lone pair to give.', show: ['step', 'ns'], play: 'ns.attack' },
        { say: 'The curly arrows show what happens. One goes from the oxygen’s lone pair to the carbon, making a new bond. The other goes from the carbon to bromine bond to the bromine, which leaves with both electrons as a bromide ion.', play: 'ns.swap' },
      ],
    },
    {
      chapter: 'Electrophilic addition, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'electrophilic addition, up close' }, electrophilicAddition('ea')],
      lines: [
        { say: 'Now electrophilic addition up close. The double bond is rich in electrons. Watch the first two curly arrows: one from the double bond to the hydrogen of H B r, and one from the hydrogen to bromine bond to the bromine.', caption: 'Now electrophilic addition up close. The double bond is rich in electrons. Watch the first two curly arrows: one from the double bond to the hydrogen of HBr, and one from the H–Br bond to the bromine.', show: ['step', 'ea'], play: 'ea.first' },
        { say: 'The hydrogen joins one carbon, and the other carbon is left with a positive charge: a carbocation. The bromide ion uses a lone pair to attack it.' },
        { say: 'That makes the last bond, and the product is bromoethane.', play: 'ea.second' },
      ],
    },
    {
      chapter: 'The major product',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'the major product' }, { kind: 'callout', id: 'k', tone: 'key', title: 'Carbocation stability', md: 'tertiary > secondary > primary. The more stable carbocation gives the **major product**: propene + HBr gives mainly 2-bromopropane.' }],
      lines: [
        { say: 'With propene, two different carbocations are possible. Alkyl groups push electron density towards the positive carbon, so a carbocation with more of them is more stable.', show: ['step', 'k'] },
        { say: 'The more stable, secondary carbocation forms more often, so the major product is two bromopropane.', caption: 'The more stable, secondary carbocation forms more often, so the major product is 2-bromopropane.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: '1-bromopropane is heated with potassium hydroxide dissolved in ethanol. What is the mechanism?',
          choices: ['Nucleophilic substitution', 'Electrophilic addition', 'Elimination', 'Free-radical substitution'],
          answer: 2,
          working: 'Hot hydroxide in **ethanol** acts as a **base**, removing $\\ce{H+}$ to form propene: elimination.',
        },
      ],
      lines: [
        { say: 'Your turn. One bromopropane is heated with potassium hydroxide dissolved in ethanol. What is the mechanism? Pause the video and try it.', caption: 'Your turn. 1-bromopropane is heated with potassium hydroxide dissolved in ethanol. What is the mechanism? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, elimination. In hot ethanol, the hydroxide ion acts as a base, and propene forms.', show: 'q.answer' },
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
            ['curly arrow', '→', 'an electron pair'],
            ['nucleophile', '→', 'donates', '·', 'electrophile', '→', 'accepts'],
            ['aqueous OH⁻', '→', 'substitutes', '·', 'hot ethanolic', '→', 'eliminates'],
            ['stable carbocation', '→', { text: 'major product', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Curly arrows show pairs of electrons moving.', show: ['step', 'recap.0'] },
        { say: 'Nucleophiles donate electron pairs, and electrophiles accept them.', show: 'recap.1' },
        { say: 'Aqueous hydroxide substitutes, while hot hydroxide in ethanol eliminates.', show: 'recap.2' },
        { say: 'And in electrophilic addition, the more stable carbocation gives the major product.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the equation',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the equation', md: 'Arrows fill in the story.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['curly arrows', '→', { text: 'the story', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the equation. Curly arrows show each pair of electrons moving from where it starts to where it ends.', show: ['end', 'ans.0'] },
        { say: 'Read in order, they tell the whole story the equation leaves out.' },
      ],
    },
  ],
};

export default video;
