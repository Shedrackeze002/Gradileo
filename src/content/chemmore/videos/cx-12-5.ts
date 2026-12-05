import type { Explainer } from '@/video/script.ts';
import { ammoniaAndWater } from '../../chem30/videos/lib/c30-protons.ts';

const video: Explainer = {
  id: 'cx-12-5',
  lessonId: 'cx-12-5',
  title: 'Amines',
  style: 'paper',
  thumbnail: false,
  summary:
    'Amines are primary, secondary or tertiary by the number of carbons on the nitrogen, and quaternary ammonium ions have four. The nitrogen lone pair makes them bases: alkyl amines are stronger than ammonia, and phenylamine is weaker because its lone pair is delocalised into the ring. Halogenoalkanes and excess ammonia give a mixture of amines, reducing a nitrile gives only the primary amine, and nitrobenzene is reduced to phenylamine with tin and hydrochloric acid.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Amines', md: 'Ammonia with carbon groups.', question: 'Are they still bases?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['NH₃', '→', 'CH₃NH₂', '→', '(CH₃)₂NH']] },
      ],
      lines: [
        { say: 'Amines are what you get when the hydrogens of ammonia are swapped for carbon groups.', show: 'hook' },
        { say: 'They keep ammonia’s lone pair.', show: 'x' },
        { say: 'So are they still bases, and how strong?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will classify amines, compare their base strength, and see how they are made.' },
      ],
    },
    {
      chapter: 'Classifying amines',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'classifying amines' }, { kind: 'table', id: 't', head: ['Type', 'Carbons on the N', 'Example'], rows: [['primary', '1', '$\\ce{CH3CH2NH2}$'], ['secondary', '2', '$\\ce{(CH3)2NH}$'], ['tertiary', '3', '$\\ce{(CH3)3N}$'], ['quaternary ion', '4', '$\\ce{(CH3)4N+}$']] }],
      lines: [
        { say: 'An amine is primary, secondary or tertiary by the number of carbons bonded to the nitrogen.', show: ['step', 't.0', 't.1', 't.2'] },
        { say: 'A quaternary ammonium ion has four. With a long carbon chain, these are cationic surfactants, used in fabric softeners and hair conditioners.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Base strength',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'base strength' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CH3CH2NH2 + HCl -> CH3CH2NH3+Cl-}', '\\text{methylamine} > \\text{ammonia} > \\text{phenylamine}'] },
      ],
      lines: [
        { say: 'The lone pair on the nitrogen accepts a hydrogen ion, so amines are bases.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'The more available the lone pair, the stronger the base. Alkyl groups push electron density onto the nitrogen, so alkyl amines are stronger bases than ammonia.', show: 'm.1', focus: 'm.1' },
        { say: 'In phenylamine, the lone pair is partly drawn into the benzene ring, so it is a weaker base than ammonia.' },
      ],
    },
    {
      chapter: 'A lone pair takes a proton',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'a lone pair takes a proton' }, ammoniaAndWater('pt')],
      lines: [
        { say: 'Here is the simplest base of this kind, ammonia, meeting water.', show: ['step', 'pt'] },
        { say: 'The nitrogen’s lone pair takes a hydrogen ion from a water molecule, leaving a hydroxide ion. Amines do the same, and the more available the lone pair, the more readily it happens.', play: 'pt.go' },
      ],
    },
    {
      chapter: 'Making amines',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'making amines' }, { kind: 'bullets', id: 'b', items: ['Halogenoalkane + excess $\\ce{NH3}$: a mixture of amines', 'Nitrile + $\\ce{H2}$/Ni or $\\ce{LiAlH4}$: only the primary amine', 'Nitrobenzene + Sn and conc. HCl, then NaOH: phenylamine'] }],
      lines: [
        { say: 'Heating a halogenoalkane with excess ammonia gives an amine, but the amine can react again, so you get a mixture.', show: ['step', 'b.0'] },
        { say: 'Reducing a nitrile, with hydrogen and a nickel catalyst, gives only the primary amine, so it is a better route to a pure product.', show: 'b.1' },
        { say: 'And aromatic amines are made by reducing nitrobenzene with tin and concentrated hydrochloric acid, then adding sodium hydroxide.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which is the strongest base?',
          choices: ['Phenylamine', 'Ammonia', 'Ethylamine', 'Water'],
          answer: 2,
          working: 'The ethyl group pushes electron density onto the nitrogen, so its lone pair is the **most available**.',
        },
      ],
      lines: [
        { say: 'Your turn. Which is the strongest base? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, ethylamine. Its ethyl group pushes electrons onto the nitrogen, making the lone pair most available.', show: 'q.answer' },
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
            ['1° · 2° · 3°', '→', 'C on the N'],
            ['N lone pair', '→', 'base'],
            ['alkyl amines', '>', 'NH₃', '>', 'phenylamine'],
            ['reduce nitrile', '→', { text: 'pure 1° amine', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Primary, secondary and tertiary amines have one, two or three carbons on the nitrogen.', show: ['step', 'recap.0'] },
        { say: 'The lone pair on the nitrogen makes amines bases.', show: 'recap.1' },
        { say: 'Alkyl amines are stronger bases than ammonia, and phenylamine is weaker.', show: 'recap.2' },
        { say: 'And reducing a nitrile gives a pure primary amine.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the amines',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the amines', md: 'The lone pair decides.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['more available pair', '→', { text: 'stronger base', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the amines. Alkyl groups push electrons onto the nitrogen, so its lone pair grabs protons more readily.', show: ['end', 'ans.0'] },
        { say: 'In phenylamine the pair spreads into the ring, so it is a weaker base than ammonia.' },
      ],
    },
  ],
};

export default video;
