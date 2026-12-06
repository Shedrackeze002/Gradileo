import type { Explainer } from '@/video/script.ts';
import { air, ironSulfur } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-2-b',
  lessonId: 'c10-1-2',
  title: 'Pure Substances and Mixtures, Part 2: Mixtures',
  style: 'paper',
  thumbnailTitle: 'Mixtures',
  thumbnail: 'fe',
  summary:
    'A mixture contains substances that are not chemically joined: each keeps its own properties, they can be in any proportions, and physical methods separate them. Air is a mixture of gases. Iron and sulfur stirred together make a mixture; heated, they make the compound iron sulfide.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Mixtures', md: 'Iron and sulfur, stirred, then heated.', question: 'Which one is the mixture?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['stirred', '→', 'grey-yellow', '·', 'heated', '→', 'black']] },
      ],
      lines: [
        { say: 'Stir iron filings into sulfur powder, and you get a grey-yellow powder.', show: 'hook' },
        { say: 'Heat them together, and they glow and turn into a black solid.', show: 'x' },
        { say: 'One of these is a mixture and the other is a compound. Which is which, and how can we tell?', show: 'hook.question' },
        { say: 'By the end of this part, you will know what makes a mixture, and how a mixture differs from a compound.' },
      ],
    },
    {
      chapter: 'What a mixture is',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'what a mixture is' }, air('air', 440)],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Mixture', md: 'Two or more substances **not chemically joined**. Each keeps its own properties, they can be in **any proportions**, and **physical methods** can separate them.' },
        { kind: 'text', id: 'dry', size: 'md', md: 'Dry air by volume: about $78\\%$ nitrogen, $21\\%$ oxygen, $1\\%$ argon and other gases.' },
      ],
      lines: [
        { say: 'A mixture contains two or more substances that are not chemically joined.', show: ['step', 'def'] },
        { say: 'Each substance keeps its own properties, the substances can be present in any proportions, and physical methods can separate them, such as filtering, evaporating, or using a magnet.' },
        { say: 'Air is a mixture of gases. Nitrogen molecules, oxygen molecules and argon atoms move about among each other, but they are not joined to each other.', show: ['air', 'air.labels'] },
        { say: 'The composition of air varies a little from place to place, but dry air is about seventy-eight percent nitrogen, twenty-one percent oxygen, and one percent argon and other gases, by volume.', show: 'dry' },
      ],
    },
    {
      chapter: 'Iron and sulfur',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'iron and sulfur' }, ironSulfur('fe', 380)],
      lines: [
        { say: 'Iron and sulfur show the difference. Stirred together, they make a grey-yellow mixture: pink iron grains among yellow sulfur grains.', show: ['step', 'fe', 'fe.labels'], focus: 'fe.m' },
        { say: 'Heated together, they react to form a black solid, iron sulfide, F e S. This is a compound, a new substance, shown here in purple. In it, every iron atom is joined to a sulfur atom.', caption: 'Heated together, they react to form a black solid, iron sulfide, FeS. This is a compound, a new substance, shown here in purple. In it, every iron atom is joined to a sulfur atom.', focus: 'fe.c' },
        { say: 'Now hold a magnet over both. The iron in the mixture is still magnetic, so the magnet pulls it out. The magnet does not attract the iron sulfide, and no physical method can separate it.', play: 'fe.magnet' },
      ],
    },
    {
      chapter: 'Mixture or compound',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'mixture or compound' },
        {
          kind: 'table',
          id: 't',
          head: ['', 'Mixture of iron and sulfur', 'Compound, iron sulfide'],
          rows: [
            ['Chemically joined?', 'no', 'yes'],
            ['Proportions', 'any', 'fixed: one $\\ce{Fe}$ for each $\\ce{S}$'],
            ['Properties', 'those of iron and sulfur', 'new properties of its own'],
            ['Separated by', 'a magnet', 'only a chemical reaction'],
          ],
        },
      ],
      lines: [
        { say: 'Here is the difference side by side. In the mixture, the elements are not joined, and they can be in any proportions. In the compound, they are joined in a fixed ratio: one iron atom for each sulfur atom.', show: ['step', 't'], focus: ['t.0', 't.1'] },
        { say: 'The mixture has the properties of iron and sulfur, and a magnet separates it. The compound has new properties, and only a chemical reaction can break it down.', focus: ['t.2', 't.3'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Grey iron filings and yellow sulfur powder are stirred together. A magnet held over the powder pulls out the iron filings. What is the grey-yellow powder?',
          choices: [
            'A compound: the iron and the sulfur have joined together.',
            'A mixture: the iron and sulfur keep their own properties and can be separated physically.',
            'An element: it contains only one kind of atom.',
            'A pure substance: it looks the same all the way through.',
          ],
          answer: 1,
          working: 'The iron is still magnetic, so it has kept its own properties, and a magnet separates it without any chemical reaction. So the powder is a mixture.',
        },
      ],
      lines: [
        { say: 'Your turn. Grey iron filings and yellow sulfur powder are stirred together. A magnet held over the powder pulls out the iron filings. What is the grey-yellow powder? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, a mixture. The iron is still magnetic, so it has kept its own properties, and a magnet separates it without any chemical reaction. Choice A would need heating: the compound, iron sulfide, is not magnetic.', show: 'q.answer' },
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
            ['mixture', '→', 'not joined', '·', 'any proportions', '·', 'separable'],
            ['mixture', '→', 'own properties', '·', 'compound', '→', 'new ones'],
            ['stirred', '→', 'mixture', '·', 'heated', '→', { text: 'iron sulfide', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A mixture contains substances that are not chemically joined. They keep their own properties, can be in any proportions, and can be separated by physical methods.', show: ['step', 'recap.0'] },
        { say: 'Each substance in a mixture keeps its own properties, while a compound has new properties of its own.', show: 'recap.1' },
        { say: 'Iron and sulfur stirred together make a mixture. Heated together, they make a compound, iron sulfide.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the iron and sulfur',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the iron and sulfur', md: 'A magnet tells them apart.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['grey-yellow', '→', 'magnet works', '→', { text: 'mixture', on: true }], ['black solid', '→', 'magnet fails', '→', 'compound']] },
      ],
      lines: [
        { say: 'Now back to the iron and sulfur. Hold a magnet over the grey-yellow powder, and the iron jumps out, because each substance in a mixture keeps its own properties.', show: ['end', 'ans.0'] },
        { say: 'The black solid ignores the magnet. Heating made the atoms join into iron sulfide, a compound with new properties of its own. In part three, you will sort mixtures into two kinds. See you there!', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
