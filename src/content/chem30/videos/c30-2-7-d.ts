import type { Explainer } from '@/video/script.ts';
import { displacement } from '../../chemmore/videos/lib/cx-particles.ts';
import { figure } from '@/video/solids.ts';
import { potentials } from './lib/c30-2b-figures.ts';

// Copper in acid on a scale of reduction potentials: from the anode (copper) to the cathode
// (hydrogen) is down, so the potential is negative.
const copper = figure(
  's',
  [
    potentials({
      min: -0.25,
      max: 0.5,
      per: 8,
      points: [
        { id: 'cu', value: 0.34, tex: '\\ce{Cu^2+/Cu}\\quad {+0.34}\\ \\text{V}', tone: 'opp' },
        { id: 'h', value: 0, tex: '\\ce{H+/H2}\\quad {0.00}\\ \\text{V}', tone: 'adj' },
      ],
      spans: [{ id: 'e', from: 0.34, to: 0, tex: '{-0.34}\\ \\text{V}', tone: 'bad' }],
    }),
  ],
  520,
);

// Permanganate and chloride: from the anode (chloride) up to the cathode (permanganate), positive.
const chlorine = figure(
  's',
  [
    potentials({
      min: 1.25,
      max: 1.6,
      step: 0.05,
      per: 16,
      points: [
        { id: 'mn', value: 1.51, tex: '\\ce{MnO4^-/Mn^2+}\\quad {+1.51}\\ \\text{V}', tone: 'adj' },
        { id: 'cl', value: 1.36, tex: '\\ce{Cl2/Cl-}\\quad {+1.36}\\ \\text{V}', tone: 'opp' },
      ],
      spans: [{ id: 'e', from: 1.36, to: 1.51, tex: '+0.15\\ \\text{V}', tone: 'good' }],
      room: 6.2,
    }),
  ],
  520,
);

const video: Explainer = {
  id: 'c30-2-7-d',
  lessonId: 'c30-2-7',
  title: 'Standard Cell Potentials, Part 4: Potentials and Spontaneity',
  style: 'paper',
  thumbnailTitle: 'Potentials and Spontaneity',
  thumbnail: 's',
  summary:
    'Any redox reaction can be treated as a cell: the species reduced is at the cathode, the species oxidised at the anode, and E° = E°cathode − E°anode. A reaction is spontaneous when E° is positive and non-spontaneous when it is negative: copper in acid gives −0.34 V, so copper does not dissolve in hydrochloric acid, while permanganate and chloride give +0.15 V, which is why permanganate titrations use sulfuric acid. Standard potentials describe a cell at the start, at 1.0 mol/L.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Spontaneity from potentials', md: 'Copper in acid, permanganate and chloride.', question: 'Will they react?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Cu + HCl', '?', '·', 'MnO₄⁻ + Cl⁻', '?']] },
      ],
      lines: [
        { say: 'Does copper dissolve in hydrochloric acid?', show: 'hook' },
        { say: 'Can permanganate attack chloride ions?', show: 'x' },
        { say: 'Can one number answer both, without building a cell?', show: 'hook.question' },
        { say: 'By the end of this part, you will use the sign of a potential to decide whether a redox reaction is spontaneous.' },
      ],
    },
    {
      chapter: 'Which way does it go?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'which way does it go?' }, displacement('dp', { seed: 3 })],
      lines: [
        { say: 'Here is iron in copper two sulfate solution on the left, and copper in iron two sulfate solution on the right.', caption: 'Here is iron in copper(II) sulfate solution on the left, and copper in iron(II) sulfate solution on the right.', show: ['step', 'dp', 'dp.labels', 'dp.key'] },
        { say: 'Only the left one reacts.', show: 'dp.tally', play: 'dp.go' },
        { say: 'Written as a cell, the left reaction has a positive potential, and it happens by itself. The reverse has a negative one, and it does not.' },
      ],
    },
    {
      chapter: 'Any reaction as a cell',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'any reaction as a cell' },
        {
          kind: 'text',
          id: 't',
          size: 'md',
          align: 'center',
          md: 'For the reaction **as written**: the species reduced is at the [[adj:cathode]], the species oxidised is at the [[opp:anode]], and $E^\\circ = E^\\circ_\\text{cathode} - E^\\circ_\\text{anode}$.',
        },
        {
          kind: 'callout',
          id: 'def',
          tone: 'key',
          title: 'Spontaneity from the cell potential',
          md: 'A redox reaction is **spontaneous** when its $E^\\circ$ is **positive**. When $E^\\circ$ is **negative**, it is non-spontaneous: its reverse is the spontaneous one, and it runs only if energy is supplied, as in an electrolytic cell.',
        },
      ],
      lines: [
        { say: 'Any redox reaction can be treated as a cell, whether or not anyone builds one. For the reaction as written, the species reduced is at the cathode, and the species oxidised is at the anode.', show: ['step', 't'] },
        { say: 'A redox reaction is spontaneous when its E naught is positive.', show: 'def' },
        { say: 'When E naught is negative, the reaction is non-spontaneous. Its reverse is the spontaneous one, and it runs only if energy is supplied, as in the electrolytic cells of the next lesson.' },
        { say: 'This is the rule you already know, in numbers. An oxidising agent above the reducing agent in the table means a higher cathode potential, and a positive difference.' },
      ],
    },
    {
      chapter: 'Copper in acid',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'copper in acid' }, copper],
      right: [
        {
          kind: 'text',
          id: 'q',
          size: 'md',
          md: 'Is $\\ce{Cu(s) + 2H+(aq) -> Cu^2+(aq) + H2(g)}$ spontaneous? Use $E^\\circ = +0.34\\ \\text{V}$ for $\\ce{Cu^2+/Cu}$ and $0.00\\ \\text{V}$ for $\\ce{H+/H2}$.',
        },
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          align: 'left',
          lines: ['\\adj{\\text{Cathode: }} \\ce{H+} \\quad \\opp{\\text{Anode: }} \\ce{Cu}', 'E^\\circ = 0.00 - (+0.34)', '= \\bad{-0.34\\ \\text{V}}'],
        },
        { kind: 'text', id: 'v', size: 'md', md: 'Negative, so **non-spontaneous**: copper does not dissolve in acids such as hydrochloric acid.' },
      ],
      lines: [
        { say: 'Is the reaction of copper with hydrogen ions spontaneous? As written, hydrogen ions are reduced, so they are at the cathode, and copper is oxidised at the anode.', show: ['step', 'q', 'm.0', 's.axis', 's.cu', 's.h'], focus: 'm.0' },
        { say: 'Zero point zero zero, minus plus zero point three four, is negative zero point three four volts. On the scale, the cathode is below the anode.', show: ['m.1', 'm.2', 's.e'], focus: ['m.2', 's.e'] },
        { say: 'The potential is negative, so the reaction is non-spontaneous. Copper does not dissolve in acids such as hydrochloric acid.', show: 'v' },
      ],
    },
    {
      chapter: 'Permanganate and chloride',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'permanganate and chloride' }, chlorine],
      right: [
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          align: 'left',
          lines: [
            '\\ce{2MnO4^- + 10Cl^- + 16H+}',
            '\\qquad \\ce{-> 2Mn^2+ + 5Cl2 + 8H2O}',
            '\\adj{\\text{Cathode: }} \\ce{MnO4^-} \\quad \\opp{\\text{Anode: }} \\ce{Cl^-}',
            'E^\\circ = +1.51 - (+1.36)',
            '= \\good{+0.15\\ \\text{V}}',
          ],
        },
        { kind: 'text', id: 'v', size: 'md', md: 'Positive, so **spontaneous**: permanganate titrations are acidified with sulfuric acid, not hydrochloric acid.' },
      ],
      lines: [
        { say: 'Now permanganate and chloride ions, in acid. Permanganate is reduced, at plus one point five one volts, and chloride ions are oxidised, at plus one point three six volts.', show: ['step', 'm.0', 'm.1', 'm.2', 's.axis', 's.mn', 's.cl'], focus: 'm.2' },
        { say: 'Plus one point five one, minus plus one point three six, is plus zero point one five volts. This time the cathode is above the anode.', show: ['m.3', 'm.4', 's.e'], focus: ['m.4', 's.e'] },
        { say: 'The potential is positive, so the reaction is spontaneous. That is why permanganate titrations are acidified with sulfuric acid, not hydrochloric acid.', show: 'v' },
      ],
    },
    {
      chapter: 'Not standard conditions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'not standard conditions' },
        {
          kind: 'callout',
          id: 'note',
          tone: 'tip',
          title: 'Not standard conditions',
          md: 'Real cells rarely run at standard conditions. As a battery is used, the concentrations in it change and its voltage slowly falls. Standard potentials describe the start, with every solution at $1.0\\ \\text{mol/L}$.',
        },
      ],
      lines: [
        { say: 'One last note. Real cells rarely run at standard conditions.', show: ['step', 'note'] },
        { say: 'As a battery is used, the concentrations in it change, and its voltage slowly falls. Standard potentials describe the start, with every solution at one point zero moles per litre.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Consider $\\ce{2Ag(s) + Cu^2+(aq) -> 2Ag+(aq) + Cu(s)}$. Use $E^\\circ = +0.80\\ \\text{V}$ for $\\ce{Ag+/Ag}$ and $+0.34\\ \\text{V}$ for $\\ce{Cu^2+/Cu}$. What is $E^\\circ$ for the reaction, and is it spontaneous?',
          choices: ['$E^\\circ = +0.46\\ \\text{V}$, spontaneous', '$E^\\circ = +0.46\\ \\text{V}$, non-spontaneous', '$E^\\circ = -0.46\\ \\text{V}$, non-spontaneous', '$E^\\circ = -0.46\\ \\text{V}$, spontaneous'],
          answer: 2,
          working: 'Copper(II) ions are reduced (cathode) and silver is oxidised (anode): $E^\\circ = +0.34 - (+0.80) = -0.46\\ \\text{V}$, so the reaction is non-spontaneous.',
        },
      ],
      lines: [
        {
          say: 'Your turn. Silver metal and copper two ions react to give silver ions and copper, with the potentials shown. What is E naught for the reaction, and is it spontaneous? Pause the video and try it.',
          caption: 'Your turn. Silver metal and copper(II) ions react to give silver ions and copper, with the potentials shown. What is E° for the reaction, and is it spontaneous? Pause the video and try it.',
          show: 'q',
          wait: 6,
        },
        {
          say: 'The answer is C, negative zero point four six volts, so it is non-spontaneous. Copper two ions are reduced, so copper is the cathode: zero point three four minus zero point eight zero. Choice A swaps the cathode and the anode.',
          caption: 'The answer is C, −0.46 volts, so it is non-spontaneous. Copper(II) ions are reduced, so copper is the cathode: 0.34 − 0.80. Choice A swaps the cathode and the anode.',
          show: 'q.answer',
        },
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
            ['E°', '=', 'cathode − anode', '·', 'as written'],
            ['+', '→', 'spontaneous', '·', '−', '→', 'needs energy'],
            ['standard E°', '→', { text: 'the start', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. For a reaction as written, E naught is the cathode potential minus the anode potential, with the species reduced at the cathode.', show: ['step', 'recap.0'] },
        { say: 'A positive potential means spontaneous. A negative one means non-spontaneous: the reaction runs only with energy supplied.', show: 'recap.1' },
        { say: 'And standard potentials describe the start, at one point zero moles per litre.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the two questions',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two questions', md: 'One sign each.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Cu + H⁺', '→', 'E° < 0'], ['MnO₄⁻ + Cl⁻', '→', { text: 'E° > 0', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two questions. Copper in acid gives a negative potential, so copper does not dissolve.', show: ['end', 'ans.0'] },
        { say: 'Permanganate and chloride give a positive one, so permanganate does attack chloride, which is why it is acidified with sulfuric acid instead. That completes this lesson. Next, you will use electricity to drive reactions that are not spontaneous. See you there!', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
