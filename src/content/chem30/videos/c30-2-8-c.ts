import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { electrolytic } from './lib/c30-2b-figures.ts';
import { plating as platingCell } from './lib/c30-cells.ts';

// Silver-plating a spoon: the spoon is the cathode, a bar of silver the anode, in silver nitrate solution.
const plating = figure(
  'e',
  [electrolytic({ solution: '\\ce{AgNO3(aq)}', cathode: '\\text{spoon}\\ (-)', anode: '\\text{silver}\\ (+)', electrons: true, ions: { cation: '\\ce{Ag+}', anion: '\\ce{NO3^-}' }, products: { cathode: '\\ce{Ag}', anode: '\\ce{Ag+}' } })],
  500,
);

const video: Explainer = {
  id: 'c30-2-8-c',
  lessonId: 'c30-2-8',
  title: "Electrolytic Cells and Faraday's Law, Part 3: Electroplating and Faraday's Law",
  style: 'paper',
  thumbnailTitle: "Electroplating and Faraday's Law",
  thumbnail: 'e',
  summary:
    "In electroplating, the object is the cathode, the plating metal is the anode, and the electrolyte holds ions of the plating metal, so silver moves from the bar to the spoon while the solution's concentration stays the same. The charge passed is Q = It, with the time in seconds, and Faraday's law gives the amount of electrons, n = It/F, with F = 9.65 × 10⁴ C/mol: 2.50 A for 30.0 min moves 0.0466 mol of electrons.",
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Electroplating', md: 'Chromium taps, silver cutlery.', question: 'How much metal goes on?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['current', '×', 'time', '→', 'metal']] },
      ],
      lines: [
        { say: 'Chromium-plated taps and silver-plated cutlery are coated by electrolysis.', show: 'hook' },
        { say: 'Too little metal wears through, and too much is wasted.', show: 'x' },
        { say: 'How do you control how much metal goes on?', show: 'hook.question' },
        { say: 'By the end of this part, you will see how electroplating works, and use Faraday’s law to count electrons.' },
      ],
    },
    {
      chapter: 'Electroplating',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'electroplating' }, plating],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Electroplating', md: 'Coating an object with a thin layer of metal by electrolysis. The **object** is the cathode, the **plating metal** is the anode, and the electrolyte contains ions of the plating metal.' },
        { kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\adj{\\text{Cathode: }} \\ce{Ag+ + e- -> Ag}', '\\opp{\\text{Anode: }} \\ce{Ag -> Ag+ + e-}'] },
      ],
      lines: [
        {
          say: 'Electroplating uses electrolysis to coat an object with a thin layer of metal. To silver-plate a spoon, the spoon is the cathode, a bar of silver is the anode, and the electrolyte contains silver ions.',
          show: ['e.beaker', 'e.cathode', 'e.anode', 'e.supply', 'e.electrons', 'e.cat-ion', 'e.an-ion', 'def'],
        },
        { say: 'At the cathode, silver ions are reduced, and a layer of silver builds up on the spoon.', show: ['step', 'm.0', 'e.cat-product'], focus: ['m.0', 'e.cat-product'] },
        { say: 'The silver anode is not inert. Silver atoms are the strongest reducing agent present, so they are oxidised, and replace the silver ions plated onto the spoon.', show: ['m.1', 'e.an-product'], focus: ['m.1', 'e.an-product'] },
        { say: 'So the concentration of the solution stays the same, while silver moves from the bar to the spoon.', focus: 'e' },
      ],
    },
    {
      chapter: 'Silver plating, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'silver plating, up close' }, platingCell('sp', { seed: 1, metal: 'silver', object: 'spoon' })],
      lines: [
        { say: 'Here is silver plating up close. The spoon is the cathode on the left, and a bar of silver is the anode on the right, in silver nitrate solution. Watch the silver ions plate onto the spoon, and watch the silver bar as the current flows.', show: ['step', 'sp', 'sp.labels', 'sp.key', 'sp.tally'], play: 'sp.run' },
        { say: 'Silver ions take electrons at the spoon and build up a layer of silver. At the anode, silver atoms give up electrons and leave as new silver ions, replacing those used up. So silver moves from the bar to the spoon.' },
      ],
    },
    {
      chapter: 'Charge and the Faraday constant',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'charge and the Faraday constant' },
        { kind: 'math', id: 'q', size: 'lg', lines: ['Q = It'] },
        { kind: 'callout', id: 'f', tone: 'definition', title: 'Faraday constant', md: 'The charge of one mole of electrons: $F = 9.65 \\times 10^4\\ \\text{C/mol}$.' },
        { kind: 'callout', id: 'law', tone: 'key', title: 'Faraday’s law', md: 'The amount of electrons that passes through a cell is $n_{e^-} = \\dfrac{It}{F}$, with $I$ in amperes and $t$ in seconds. The half-reaction then gives the amount of product.' },
      ],
      lines: [
        { show: 'step', say: 'The more electrons pass through a cell, the more product forms. A current is a flow of charge: a current of one ampere carries one coulomb of charge each second.' },
        { say: 'So the charge, Q, is the current, I, times the time, t, in seconds.', show: 'q', focus: 'q' },
        { say: 'The Faraday constant, F, is the charge of one mole of electrons: nine point six five times ten to the fourth coulombs per mole.', show: 'f' },
        { say: 'Faraday’s law puts them together. The amount of electrons is I t over F, and the half-reaction then gives the amount of product.', show: 'law' },
      ],
    },
    {
      chapter: 'Moles of electrons',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'moles of electrons' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'A current of $2.50\\ \\text{A}$ flows through a cell for $30.0\\ \\text{min}$. What amount of electrons passes through it? Use $F = 9.65 \\times 10^4\\ \\text{C/mol}$.' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['t = 30.0 \\times 60 = 1800\\ \\text{s}', 'Q = It = 2.50 \\times 1800 = 4500\\ \\text{C}', 'n_{e^-} = \\dfrac{Q}{F} = \\dfrac{4500}{9.65 \\times 10^4} = \\good{0.0466\\ \\text{mol}}'],
        },
      ],
      lines: [
        { say: 'A current of two point five zero amperes flows through a cell for thirty point zero minutes. What amount of electrons passes through it?', show: ['step', 'q'] },
        { say: 'First, change the time to seconds. Thirty point zero times sixty is one thousand eight hundred seconds.', show: 'm.0', focus: 'm.0' },
        { say: 'The charge is two point five zero times one thousand eight hundred: four thousand five hundred coulombs.', show: 'm.1', focus: 'm.1' },
        { say: 'Divide by the Faraday constant: zero point zero four six six moles of electrons.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A current of $1.50\\ \\text{A}$ flows through an electrolytic cell for $20.0\\ \\text{min}$. Using $F = 9.65 \\times 10^4\\ \\text{C/mol}$, what amount of electrons passes through the cell?',
          choices: ['$0.0187\\ \\text{mol}$', '$3.11 \\times 10^{-4}\\ \\text{mol}$', '$0.0373\\ \\text{mol}$', '$1.80 \\times 10^{3}\\ \\text{mol}$'],
          answer: 0,
          working: '$t = 20.0 \\times 60 = 1200\\ \\text{s}$, $Q = 1.50 \\times 1200 = 1800\\ \\text{C}$, and $n_{e^-} = 1800 \\div (9.65 \\times 10^4) = 0.0187\\ \\text{mol}$.',
        },
      ],
      lines: [
        { say: 'Your turn. A current of one point five zero amperes flows through an electrolytic cell for twenty point zero minutes. What amount of electrons passes through the cell? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, zero point zero one eight seven moles. Twenty minutes is one thousand two hundred seconds, so the charge is one thousand eight hundred coulombs. Choice B leaves the time in minutes.', show: 'q.answer' },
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
            ['object', '→', 'cathode', '·', 'plating metal', '→', 'anode'],
            ['q = It', '·', 'F', '=', 'charge of 1 mol e⁻'],
            ['n(e⁻)', '=', { text: 'It ÷ F', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In electroplating, the object is the cathode, and the plating metal is the anode, in a solution of its ions.', show: ['step', 'recap.0'] },
        { say: 'The charge is the current times the time in seconds, and the Faraday constant is the charge of one mole of electrons.', show: 'recap.1' },
        { say: 'Faraday’s law gives the amount of electrons: I t over F.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the cutlery',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the cutlery', md: 'Count the electrons.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['current', '×', 'time', '÷', 'F', '→', { text: 'mol e⁻', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the cutlery. The current and the time give the charge that flowed.', show: ['end', 'ans.0'] },
        { say: 'Dividing by the Faraday constant counts the moles of electrons, and each electron plates one silver ion. In part four, you will turn electrons into a mass of metal, and work out plating times. See you there!' },
      ],
    },
  ],
};

export default video;
