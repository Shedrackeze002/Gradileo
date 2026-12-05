import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { chromatogram, chromatographyTank } from './lib/c10-1-figures.ts';
import { chromatography } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-3-c',
  lessonId: 'c10-1-3',
  title: 'Separating Mixtures, Part 3: Paper Chromatography',
  style: 'paper',
  thumbnailTitle: 'Paper Chromatography',
  thumbnail: 'ch',
  summary:
    'Paper chromatography separates the dissolved substances in a mixture, such as the dyes in an ink. Spots go on a pencil baseline, the paper stands in a little solvent below the baseline, and the solvent carries each substance a different distance. A pure substance gives one spot; a mixture gives a spot for each substance.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Paper chromatography', md: 'A note is written in black ink.', question: 'How can we tell which pen wrote it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['note', '·', 'three black pens']] },
      ],
      lines: [
        { say: 'A forensic scientist wants to know which pen wrote a note.', show: 'hook' },
        { say: 'There are three black pens, and every ink looks exactly the same.', show: 'x' },
        { say: 'The colour gives nothing away. So how can we tell which pen wrote the note?', show: 'hook.question' },
        { say: 'By the end of this part, you will see how paper chromatography separates the dissolved substances in a mixture, and how to read the result.' },
      ],
    },
    {
      chapter: 'Setting up',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'setting up' }, figure('tk', [chromatographyTank()])],
      right: [
        {
          kind: 'bullets',
          id: 'steps',
          items: [
            'Draw a **pencil baseline** about $1\\ \\text{cm}$ above the bottom of the paper.',
            'Put a small spot of each sample on the baseline.',
            'Stand the paper in a little solvent, **below the baseline**, with a lid on.',
          ],
        },
      ],
      lines: [
        { show: 'step', say: 'Paper chromatography separates and identifies the dissolved substances in a mixture, such as the dyes in an ink or a food colouring.' },
        { say: 'First, a line called the baseline is drawn in pencil, about one centimetre above the bottom of a strip of chromatography paper. Pencil is used because graphite does not dissolve and run.', show: ['tk.paper', 'tk.paper-l', 'tk.baseline', 'tk.baseline-l', 'steps.0'] },
        { say: 'A small spot of each sample is placed on the baseline.', show: ['tk.spots', 'steps.1'], focus: 'tk.spots' },
        { say: 'The paper is stood in a container with a little solvent in the bottom, often water. The solvent must be below the baseline, or the spots would dissolve into it. A lid stops the solvent evaporating.', show: ['tk.tank', 'tk.lid-l', 'tk.solvent', 'tk.solvent-l', 'steps.2'], focus: 'tk.solvent' },
      ],
    },
    {
      chapter: 'Running it',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'running it' }, chromatography('ch', 460)],
      right: [
        { kind: 'callout', id: 'why', tone: 'key', title: 'Why the spots separate', md: 'Substances that **dissolve better** in the solvent, or **stick less** to the paper, travel further.' },
        { kind: 'text', id: 'front', size: 'md', align: 'left', md: 'Take the paper out before the solvent reaches the top, and mark the **solvent front** in pencil. The pattern of spots is a **chromatogram**.' },
      ],
      lines: [
        { say: 'Here are three strips: an ink, X, and two dyes, A and B, each spotted on its baseline.', show: ['step', 'ch', 'ch.labels'] },
        { say: 'Watch the solvent soak up the paper, carrying the dissolved substances with it. Substances that dissolve better in the solvent, or stick less to the paper, travel further, so the ink spreads out into separate spots.', show: 'why', play: 'ch.run', focus: 'ch.x' },
        { say: 'Before the solvent reaches the top, the paper is taken out, and the furthest point the solvent reached, called the solvent front, is marked in pencil.', show: 'front' },
        { say: 'The pattern of spots is called a chromatogram. Ink X gave two spots; dyes A and B gave one each.', focus: ['ch.x', 'ch.a', 'ch.b'] },
      ],
    },
    {
      chapter: 'Reading a chromatogram',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'reading a chromatogram' }, figure('cg', [chromatogram()])],
      right: [
        { kind: 'callout', id: 'rule', tone: 'key', title: 'One spot or more?', md: 'A **pure substance** gives **one** spot. A **mixture** gives a spot for **each** substance in it.' },
        { kind: 'bullets', id: 'read', items: ['Ink X gives two spots: a mixture.', 'Its lower spot is level with dye A, its upper spot with dye B.', 'So ink X contains dyes A and B.'] },
      ],
      lines: [
        { say: 'A pure substance gives one spot. A mixture gives a spot for each substance in it.', show: ['step', 'cg.paper', 'cg.baseline', 'cg.front', 'cg.names', 'cg.x-spots', 'cg.a-spot', 'cg.b-spot', 'rule'] },
        { say: 'Ink X gives two spots, so it is a mixture. Dye A and dye B each give one spot.', show: 'read.0', focus: 'cg.x-spots' },
        { say: 'The lower spot of ink X is level with the spot of dye A, and its upper spot is level with the spot of dye B.', show: 'read.1', focus: ['cg.x-spots', 'cg.a-spot', 'cg.b-spot'] },
        { say: 'So ink X is a mixture of dyes A and B. In part four, you will measure the spots, to make this kind of match exact.', show: 'read.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'In paper chromatography, why must the solvent in the container start **below** the baseline?',
          choices: ['Otherwise the spots would dissolve into the solvent in the container.', 'So that the solvent evaporates more slowly.', 'So that the pencil line does not run.', 'Because the solvent must never touch the paper.'],
          answer: 0,
          working: 'If the solvent covered the baseline, the samples would wash off into the solvent in the container instead of being carried up the paper. The solvent has to touch the paper, below the baseline, so that it can soak up the paper.',
        },
      ],
      lines: [
        { say: 'Your turn. In paper chromatography, why must the solvent in the container start below the baseline? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. If the solvent covered the baseline, the spots would dissolve into the solvent in the container, instead of being carried up the paper. Choice D is wrong: the solvent has to touch the paper, so that it can soak up the paper.', show: 'q.answer' },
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
            ['pencil baseline', '·', 'solvent below it'],
            ['solvent rises', '→', 'each dye moves a different distance'],
            ['pure', '→', 'one spot', '·', 'mixture', '→', { text: 'one spot each', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In paper chromatography, the spots go on a pencil baseline, and the solvent starts below it.', show: ['step', 'recap.0'] },
        { say: 'The solvent soaks up the paper, and carries each dissolved substance a different distance.', show: 'recap.1' },
        { say: 'A pure substance gives one spot, and a mixture gives a spot for each substance in it.', caption: 'A pure substance gives one spot, and a mixture gives a spot for each substance in it.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the note',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the note', md: 'Each ink leaves its own pattern of spots.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['note', '=', { text: 'same pattern as one pen', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the note. We put a dot of the note’s ink and a dot from each pen on one pencil baseline, and let the solvent rise.', show: ['end', 'ans.0'] },
        { say: 'Each black ink splits into its own pattern of coloured spots. The pen whose pattern matches the note’s spot for spot is the one that wrote it. In part four, you will measure the spots and work out R f values. See you there!' },
      ],
    },
  ],
};

export default video;
