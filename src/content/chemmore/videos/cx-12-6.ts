import type { Explainer } from '@/video/script.ts';
import { peptideLink } from './lib/cx-molecules.ts';

const video: Explainer = {
  id: 'cx-12-6',
  lessonId: 'cx-12-6',
  title: 'Amino Acids, Proteins and DNA',
  style: 'paper',
  thumbnail: false,
  summary:
    'Amino acids are positive in acid, zwitterions at their isoelectric point and negative in alkali. They join by condensation into proteins through peptide links, and a protein’s primary, secondary and tertiary structures are held by peptide links, hydrogen bonds, ionic bonds and disulfide bridges. DNA has a phosphate–deoxyribose backbone with bases paired A–T and C–G by hydrogen bonds, and cisplatin binds to guanine to stop DNA being copied.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Amino acids, proteins and DNA', md: 'Twenty amino acids, four bases.', question: 'How do they build life?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['20 amino acids', '·', '4 bases']] },
      ],
      lines: [
        { say: 'Twenty amino acids, joined in different orders, make every protein in your body.', show: 'hook' },
        { say: 'Four bases, paired up, store the instructions for making them.', show: 'x' },
        { say: 'How do such small sets build so much?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will describe amino acids, proteins, D N A, and the drug cisplatin.' },
      ],
    },
    {
      chapter: 'Amino acids',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'amino acids' }, { kind: 'table', id: 't', head: ['Conditions', 'Form'], rows: [['acid', '$\\ce{H3N+CH(R)COOH}$'], ['isoelectric point', '$\\ce{H3N+CH(R)COO-}$, a zwitterion'], ['alkali', '$\\ce{H2NCH(R)COO-}$']] }],
      lines: [
        { show: 'step', say: 'An amino acid has an amine group and a carboxylic acid group on the same carbon, so it is both a base and an acid.' },
        { say: 'In acid, the amine group gains a hydrogen ion, and the amino acid is positive.', show: 't.0', focus: 't.0' },
        { say: 'At its isoelectric point, it is a zwitterion: it has a positive and a negative charge, but no overall charge.', show: 't.1', focus: 't.1' },
        { say: 'And in alkali, the acid group loses a hydrogen ion, so it is negative.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'Proteins',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'proteins' }, { kind: 'bullets', id: 'b', items: ['Peptide links, –CONH–, form by condensation', 'Primary: the sequence of amino acids', 'Secondary: α-helix or β-sheet, held by hydrogen bonds', 'Tertiary: the folded shape, with ionic bonds and disulfide bridges'] }],
      lines: [
        { say: 'Amino acids join by condensation, forming peptide links and losing water. Hydrolysis with hot hydrochloric acid breaks them again.', show: ['step', 'b.0'] },
        { say: 'The primary structure is the sequence of amino acids.', show: 'b.1' },
        { say: 'The secondary structure is a helix or a pleated sheet, held by hydrogen bonds between peptide links.', show: 'b.2' },
        { say: 'And the tertiary structure is the overall folded shape, held by hydrogen bonds, ionic bonds and disulfide bridges. An enzyme’s active site depends on that shape.', show: 'b.3' },
      ],
    },
    {
      chapter: 'A peptide link, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'a peptide link, up close' }, peptideLink('pp')],
      lines: [
        { say: 'Here are two glycine molecules, the simplest amino acid, with every atom drawn.', show: ['step', 'pp'] },
        { say: 'The O H of one carboxyl group and an H of the other’s amine group leave as water, and the carbon bonds to the nitrogen: a peptide link. Repeat that thousands of times, and you have a protein.', caption: 'The OH of one carboxyl group and an H of the other’s amine group leave as water, and the carbon bonds to the nitrogen: a peptide link. Repeat that thousands of times, and you have a protein.', play: 'pp.go' },
      ],
    },
    {
      chapter: 'DNA and cisplatin',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'DNA and cisplatin' }, { kind: 'bullets', id: 'b', items: ['Backbone: phosphate and 2-deoxyribose', 'A pairs with T: two hydrogen bonds', 'C pairs with G: three hydrogen bonds', 'Cisplatin binds to guanine and stops DNA copying'] }],
      lines: [
        { say: 'Each D N A strand has a backbone of alternating phosphate and sugar groups, with a base on each sugar.', caption: 'Each DNA strand has a backbone of alternating phosphate and sugar groups, with a base on each sugar.', show: ['step', 'b.0'] },
        { say: 'Two strands twist into a double helix, held by hydrogen bonds between bases. Adenine pairs with thymine, with two hydrogen bonds.', show: 'b.1' },
        { say: 'Cytosine pairs with guanine, with three.', show: 'b.2' },
        { say: 'The anticancer drug cisplatin binds to guanine bases, bending the D N A so it cannot be copied, which stops cancer cells dividing.', caption: 'The anticancer drug cisplatin binds to guanine bases, bending the DNA so it cannot be copied, which stops cancer cells dividing.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'One DNA strand reads ATGC. How many hydrogen bonds hold it to its partner strand?',
          choices: ['8', '10', '12', '4'],
          answer: 1,
          working: 'Two A–T pairs give $2 \\times 2 = 4$, and two C–G pairs give $2 \\times 3 = 6$: **10** in all.',
        },
      ],
      lines: [
        { say: 'Your turn. One D N A strand reads A, T, G, C. How many hydrogen bonds hold it to its partner strand? Pause the video and try it.', caption: 'Your turn. One DNA strand reads ATGC. How many hydrogen bonds hold it to its partner strand? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, ten. The two A T pairs give four hydrogen bonds, and the two C G pairs give six.', caption: 'The answer is B, 10. The two A–T pairs give four hydrogen bonds, and the two C–G pairs give six.', show: 'q.answer' },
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
            ['acid', '→', '+', '·', 'isoelectric', '→', 'zwitterion', '·', 'alkali', '→', '−'],
            ['condensation', '→', 'peptide links'],
            ['A–T', '2 H bonds', '·', 'C–G', '3'],
            ['cisplatin', '→', 'binds G', '→', { text: 'stops copying', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Amino acids are positive in acid, zwitterions at the isoelectric point, and negative in alkali.', show: ['step', 'recap.0'] },
        { say: 'They join by condensation into proteins through peptide links.', show: 'recap.1' },
        { say: 'In D N A, adenine and thymine share two hydrogen bonds, and cytosine and guanine share three.', caption: 'In DNA, adenine and thymine share two hydrogen bonds, and cytosine and guanine share three.', show: 'recap.2' },
        { say: 'And cisplatin binds to guanine, stopping D N A from being copied.', caption: 'And cisplatin binds to guanine, stopping DNA from being copied.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the body',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the body', md: 'Order is everything.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['sequence', '→', { text: 'the protein', on: true }]] },
      ],
      lines: [
        { say: 'Now back to your body. The order of amino acids decides each protein’s shape and job.', show: ['end', 'ans.0'] },
        { say: 'The order of bases in D N A stores that order, so a few small molecules can build a whole living thing.' },
      ],
    },
  ],
};

export default video;
