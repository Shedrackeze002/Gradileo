import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts). In the mixture, iron and sulfur are
// separate grains and the iron is magnetic; in iron sulfide each iron atom is bonded to a sulfur
// atom, and the compound is not magnetic, so a magnet over the boxes pulls only the loose iron.

/** Grains of a powder: they barely stick, and settle on the floor. */
const GRAIN = { bond: 0.4, heavy: 2 } as const;

const magnet: ParticlesEl = {
  kind: 'particles',
  id: 'm',
  boxes: [
    {
      id: 'mix',
      state: 'liquid',
      width: 11,
      height: 9,
      temp: 0.15,
      cross: 0.3,
      kinds: [{ n: 10, ...GRAIN, magnetic: true, tone: 'hyp', name: 'iron' }, { n: 12, ...GRAIN, tone: 'theta', name: 'sulfur' }],
      label: 'iron and sulfur: a mixture',
    },
    {
      id: 'cmp',
      state: 'liquid',
      width: 11,
      height: 9,
      temp: 0.15,
      kinds: [{ n: 0, ...GRAIN, tone: 'hyp', name: 'iron' }, { n: 0, ...GRAIN, tone: 'theta', name: 'sulfur' }],
      molecules: [{ atoms: [0, 1], n: 10 }],
      label: 'iron sulfide: a compound',
    },
  ],
  clips: { go: { phases: [{ dur: 2, magnet: { mix: 1, cmp: 1 } }, { dur: 7 }] } },
  key: true,
  height: 420,
};

const video: Explainer = {
  id: 'c8-1-3',
  lessonId: 'c8-1-3',
  title: 'Elements, Compounds and Mixtures',
  style: 'paper',
  thumbnailTitle: 'Compounds and Mixtures',
  thumbnail: 'cmp',
  summary:
    'An element has one kind of atom, a compound has elements chemically joined, and a mixture has substances that are not joined. In a mixture each part keeps its properties, can be in any amount, and can be separated physically. A compound has new properties and fixed proportions, and only a chemical reaction can split it.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Compounds and mixtures', md: 'Iron and sulfur, stirred together, then heated.', question: 'Can a magnet still pull out the iron?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['iron', '+', 'sulfur', '→', 'stir', '→', 'heat']] },
      ],
      lines: [
        { say: 'Iron filings are grey and magnetic, and sulfur is a yellow powder.', show: 'hook' },
        { say: 'Stir them together, and a magnet can still pull the iron out.', show: 'x' },
        { say: 'Now heat the mixture until it glows, and let it cool into a black solid. Can a magnet still pull out the iron?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to tell elements, compounds and mixtures apart.' },
      ],
    },
    {
      chapter: 'Three kinds of matter',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'three kinds of matter' },
        {
          kind: 'table',
          id: 'kinds',
          head: ['Kind', 'What it contains', 'Examples'],
          rows: [
            ['element', 'one kind of atom', 'oxygen, iron, gold'],
            ['compound', 'elements chemically joined', 'water, sodium chloride'],
            ['mixture', 'substances not joined', 'air, sea water, brass'],
          ],
        },
      ],
      lines: [
        { say: 'An element contains only one kind of atom, like oxygen, iron or gold.', show: ['step', 'kinds', 'kinds.0'], focus: 'kinds.0' },
        { say: 'A compound contains two or more elements chemically joined, like water or sodium chloride.', show: 'kinds.1', focus: 'kinds.1' },
        { say: 'And a mixture contains two or more substances that are not chemically joined, like air or sea water. Elements and compounds are pure substances, but mixtures are not.', show: 'kinds.2', focus: 'kinds.2' },
        { say: 'Brass is copper and zinc melted and stirred together. The two metals are mixed, not joined, and the amounts can vary, so brass is a mixture.' },
      ],
    },
    {
      chapter: 'Compounds and mixtures compared',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'compounds and mixtures compared' },
        {
          kind: 'table',
          id: 'cmp',
          head: ['', 'Iron and sulfur mixture', 'Iron sulfide'],
          rows: [
            ['made by', 'stirring together', 'heating: a reaction'],
            ['properties', 'iron still magnetic', 'new black solid'],
            ['proportions', 'any amounts', 'always fixed'],
            ['separating', 'a magnet', 'another reaction'],
          ],
        },
      ],
      lines: [
        { say: 'Here is the iron and sulfur story in a table. The mixture is made just by stirring, but the compound, iron sulfide, needs heating to start a chemical reaction.', show: ['step', 'cmp', 'cmp.0'], focus: 'cmp.0' },
        { say: 'In the mixture, each part keeps its own properties: the iron is still grey and magnetic. The compound is a new black solid with properties of its own.', show: 'cmp.1', focus: 'cmp.1' },
        { say: 'A mixture can have any amount of each part. But in a compound the elements are always joined in the same proportions. Every water molecule is two hydrogen atoms to one oxygen atom.', show: 'cmp.2', focus: 'cmp.2' },
        { say: 'Finally, a mixture is easy to separate, here with a magnet. A compound can only be split by another chemical reaction.', show: 'cmp.3', focus: 'cmp.3' },
      ],
    },
    {
      chapter: 'A magnet, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'a magnet, up close' }, magnet],
      lines: [
        { say: 'Let’s test both with a magnet, up close. On the left, grains of iron and sulfur are just stirred together. On the right, in iron sulfide, every iron atom is joined to a sulfur atom.', show: ['step', 'm', 'm.labels', 'm.key'] },
        { say: 'Here comes the magnet. In the mixture, the iron is still magnetic, so the iron grains jump up out of the sulfur.', play: 'm.go', focus: 'm.mix' },
        { say: 'In the compound, nothing moves. The iron is chemically joined to sulfur, and iron sulfide is not magnetic, so a magnet cannot separate it.', focus: 'm.cmp' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A grey-and-yellow powder is tested with a magnet, and grey specks are pulled out. What is the powder?',
          choices: ['a compound of iron and sulfur', 'a mixture of iron and sulfur', 'a single element', 'a compound that is magnetic'],
          answer: 1,
          working: 'The iron still has its own property, magnetism, so it is not joined. In a compound the iron would no longer be magnetic.',
        },
      ],
      lines: [
        { say: 'Your turn. A grey and yellow powder is tested with a magnet, and grey specks are pulled out. What is the powder? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, a mixture. The iron still has its own property, magnetism, so it cannot be chemically joined. In a compound the iron would no longer be magnetic.', show: 'q.answer' },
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
            ['element', '·', 'compound', '·', 'mixture'],
            ['mixture', '→', 'parts keep properties', '·', 'any amount'],
            ['compound', '→', 'new properties', '·', 'fixed proportions'],
            ['make or split a compound', '→', { text: 'a reaction', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. An element has one kind of atom, a compound has elements chemically joined, and a mixture has substances that are not joined.', show: ['step', 'recap.0'] },
        { say: 'In a mixture, each part keeps its properties and can be in any amount.', show: 'recap.1' },
        { say: 'A compound has new properties and fixed proportions.', show: 'recap.2' },
        { say: 'And making or splitting a compound needs a chemical reaction.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the magnet',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the magnet', md: 'Heating made a compound, iron sulfide.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['stirred', '→', 'mixture', '→', 'magnet works'], ['heated', '→', 'iron sulfide', '→', { text: 'magnet fails', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the magnet. Stirred together, iron and sulfur are a mixture, so the iron keeps its properties and the magnet pulls it out.', show: ['end', 'ans.0'] },
        { say: 'Heating made them react into a compound, iron sulfide, with new properties of its own. The iron is chemically joined to the sulfur, so no magnet can sort it out. Next, you will learn to read chemical formulas.', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
