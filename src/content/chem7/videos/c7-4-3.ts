import type { Explainer, ParticleBox, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts): each dye is a few particles in the
// dot of ink, and as the solvent soaks up the paper it carries each dye up at its own pace (`rise`,
// a fraction of the solvent's own speed), so they spread out into separate spots.

const DYE_A = { n: 4, size: 0.8, bond: 1.5, heavy: 0, rise: 0.3, tone: 'hyp', name: 'dye A' } as const;
const DYE_B = { n: 4, size: 0.8, bond: 1.5, heavy: 0, rise: 0.68, tone: 'good', name: 'dye B' } as const;

/** A strip of chromatography paper with a dot of these dyes on its start line. */
const strip = (id: string, label: string, kinds: ParticleBox['kinds']): ParticleBox => ({ id, state: 'solid', width: 4, height: 12, temp: 0.005, paper: true, cross: 0, kinds, label });

const paper: ParticlesEl = {
  kind: 'particles',
  id: 'ch',
  boxes: [strip('x', 'ink X', [{ ...DYE_A }, { ...DYE_B }]), strip('a', 'dye A', [{ ...DYE_A }]), strip('b', 'dye B', [{ ...DYE_B }])],
  clips: { run: { phases: [{ dur: 1, run: { x: 1, a: 1, b: 1 } }, { dur: 11 }] } },
  height: 460,
};

const video: Explainer = {
  id: 'c7-4-3',
  lessonId: 'c7-4-3',
  title: 'Chromatography and Choosing a Method',
  style: 'paper',
  thumbnail: 'ch',
  summary:
    'Paper chromatography separates the dyes in an ink: the solvent carries the dyes up the paper at different speeds. Each spot is one dye, and a pure dye gives one spot. Draw the start line in pencil and keep the ink dot above the solvent. Choose a separation method by asking whether the solid is dissolved and which part you want to keep; some mixtures need several steps.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Chromatography', md: 'A note is written in black ink. Three pens are suspects.', question: 'Which pen wrote the note?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['note', '·', 'pen A', '·', 'pen B', '·', 'pen C']] },
      ],
      lines: [
        { say: 'The black ink in a felt-tip pen looks like one colour, but it is often a mixture of several dyes.', show: 'hook' },
        { say: 'Forensic scientists find a note written in black ink, and three black pens are suspects.', show: 'x' },
        { say: 'All three inks look exactly the same. So which pen wrote the note?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to run and read a chromatogram, and choose the right separation method for any mixture.' },
      ],
    },
    {
      chapter: 'Paper chromatography',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'paper chromatography' }, paper],
      right: [
        {
          kind: 'bullets',
          id: 'steps',
          items: [
            'Draw a **pencil** start line, and put a dot of ink on it.',
            'Dip the bottom edge in a **solvent**, with the dot **above** it.',
            'The solvent rises and carries the dyes at **different speeds**.',
          ],
        },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Pencil, not pen', md: 'Pencil does not dissolve. A pen line would run up the paper and add extra spots.' },
      ],
      lines: [
        { say: 'Paper chromatography separates the dyes in a mixture such as ink. First, draw a start line in pencil near the bottom of a strip of paper, and put a small dot of ink on it. Here are three strips: ink X, and two pure dyes, A and B.', show: ['step', 'ch', 'ch.labels', 'steps.0'] },
        { say: 'Then dip the bottom edge in a solvent, such as water, with the dot above the solvent, or the ink would just wash off into it.', show: 'steps.1' },
        { say: 'Watch the solvent soak up the paper. It carries the dyes with it, but different dyes travel at different speeds, so the ink spreads out into separate spots.', play: 'ch.run', show: 'steps.2', focus: 'ch.x' },
        { say: 'The line is drawn in pencil because pencil does not dissolve. A line in pen would run up the paper and add extra spots.', show: 'oops' },
      ],
    },
    {
      chapter: 'Reading a chromatogram',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'reading a chromatogram' },
        { kind: 'callout', id: 'read', tone: 'key', title: 'Reading the spots', md: 'Each spot is **one dye**. A pure dye gives **one** spot. Two inks match if they give exactly the **same spots** at the same heights.' },
        { kind: 'table', id: 't', head: ['Sample', 'Spots at'], rows: [['ink X', '3 cm and 7 cm'], ['dye A', '3 cm'], ['dye B', '7 cm']] },
      ],
      lines: [
        { say: 'The finished paper is called a chromatogram. Each spot is a different dye, so a pure dye gives only one spot, and an ink that gives three spots is a mixture of three dyes.', show: ['step', 'read'] },
        { say: 'Ink X gives two spots, at three and seven centimetres, so it contains two dyes.', show: 't', focus: 't.0' },
        { say: 'Dye A has a spot at three centimetres, and dye B has one at seven. So ink X is a mixture of dyes A and B.', focus: ['t.1', 't.2'] },
      ],
    },
    {
      chapter: 'Choosing a method',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'choosing a method' },
        {
          kind: 'table',
          id: 'choose',
          head: ['To separate…', 'Use'],
          rows: [
            ['pieces of different sizes', 'sieving'],
            ['a magnetic metal from other solids', 'a magnet'],
            ['an insoluble solid from a liquid', 'filtration'],
            ['a dissolved solid, keeping the solid', 'evaporation'],
            ['a pure liquid from a solution', 'distillation'],
            ['the dyes in an ink', 'chromatography'],
          ],
        },
      ],
      lines: [
        { say: 'To choose a method, ask two questions. Is the solid dissolved or not? And which part do you want to keep?', show: ['step', 'choose'] },
        { say: 'Solids of different sizes are sieved, and magnetic metals are pulled out with a magnet. An insoluble solid is filtered from a liquid.', focus: ['choose.0', 'choose.1', 'choose.2'] },
        { say: 'To get back a dissolved solid, evaporate. To keep the liquid as well, distil. And to separate dyes, use chromatography.', focus: ['choose.3', 'choose.4', 'choose.5'] },
        { say: 'Some mixtures need several steps. To get dry salt from salt and sand, add water and stir so the salt dissolves, filter off the sand, then evaporate the filtrate.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'You want to keep both the salt and the water from salt water. Which method should you use?',
          choices: ['Evaporation', 'Filtration', 'Chromatography', 'Distillation'],
          answer: 3,
          working: 'Evaporation loses the water to the air, and filtration cannot catch dissolved salt. Distillation keeps the salt in the flask and collects the water.',
        },
      ],
      lines: [
        { say: 'Your turn. You want to keep both the salt and the water from salt water. Which method should you use? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, distillation. Evaporation would lose the water to the air, but distillation keeps the salt in the flask and collects the water.', show: 'q.answer' },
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
            ['dyes', '→', 'travel at different speeds'],
            ['one spot', '=', 'one dye', '·', 'pure', '→', 'one spot'],
            ['start line', '→', 'pencil', '·', 'dot above the solvent'],
            ['dissolved?', '·', 'which part to keep?'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Chromatography separates dyes, which travel up the paper at different speeds.', show: ['step', 'recap.0'] },
        { say: 'Each spot is one dye, and a pure dye gives only one spot.', show: 'recap.1' },
        { say: 'Draw the start line in pencil, and keep the ink dot above the solvent.', show: 'recap.2' },
        { say: 'And to choose a method, ask whether the solid is dissolved, and which part you want to keep.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the note',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the note', md: 'The matching pen gives the same spots at the same heights.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['note', '=', { text: 'same spots as pen B', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the note. We put a dot of the note’s ink and a dot from each pen on one start line, and let the solvent rise.', show: ['end', 'ans.0'] },
        { say: 'Each ink splits into its own pattern of dyes. Here pen B’s spots match the note’s, colour for colour and height for height, so pen B wrote it. That completes Grade 7 Chemistry. Well done!' },
      ],
    },
  ],
};

export default video;
