import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { gift } from './lib/c30-2a-figures.ts';
import { redox } from './lib/c30-atoms.ts';

// An iron atom gives two electrons to a copper(II) ion: one is oxidised, the other reduced.
const nail = figure('g', [gift({ giver: '\\ce{Fe}', taker: '\\ce{Cu^2+}', giverAfter: '\\ce{Fe^2+}', takerAfter: '\\ce{Cu}', electrons: '\\ce{2e-}' })], 460);

const video: Explainer = {
  id: 'c30-2-1-b',
  lessonId: 'c30-2-1',
  title: 'Oxidation and Reduction, Part 2: Half-Reactions',
  style: 'paper',
  thumbnailTitle: 'Half-Reactions',
  thumbnail: 'g',
  summary:
    'A half-reaction shows the oxidation or the reduction part of a redox reaction with its electrons: products in an oxidation (Fe → Fe²⁺ + 2e⁻), reactants in a reduction (Cu²⁺ + 2e⁻ → Cu). Each half-reaction balances in atoms and in charge, and adding the two cancels the electrons.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Half-reactions', md: 'The electrons are hiding.', question: 'How do you make them show?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Fe', '+', 'Cu²⁺', '→', 'Fe²⁺', '+', 'Cu', '·', 'e⁻ ?']] },
      ],
      lines: [
        { say: 'In the iron nail reaction, two electrons move from each iron atom to a copper two ion.', show: 'hook' },
        { say: 'But no electron appears anywhere in the equation.', show: 'x' },
        { say: 'How do you make the electrons show?', show: 'hook.question' },
        { say: 'By the end of this part, you will write each half of the change separately, as a half-reaction.' },
      ],
    },
    {
      chapter: 'Two halves',
      layout: 'split',
      leftWidth: 480,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'two halves' }, nail],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Half-reaction', md: 'The **oxidation** or the **reduction** part of a redox reaction, with the electrons written as $\\ce{e-}$.' },
        {
          kind: 'table',
          id: 't',
          head: ['Half-reaction', 'Equation'],
          rows: [
            ['[[opp:Oxidation]]', '$\\ce{Fe(s) -> Fe^2+(aq) + 2e-}$'],
            ['[[adj:Reduction]]', '$\\ce{Cu^2+(aq) + 2e- -> Cu(s)}$'],
          ],
        },
      ],
      lines: [
        { say: 'A half-reaction shows either the oxidation or the reduction part of a redox reaction, with the electrons written in.', show: ['step', 'def', 'g.giver', 'g.taker', 'g.e'] },
        {
          say: 'Iron loses two electrons. So in the oxidation half-reaction, the electrons are products: iron gives iron two ions plus two electrons.',
          caption: 'Iron loses two electrons. So in the oxidation half-reaction, the electrons are products: Fe(s) → Fe²⁺(aq) + 2e⁻.',
          show: ['t.0', 'g.giver-after'],
          focus: ['t.0', 'g.giver-after'],
        },
        {
          say: 'Copper two ions gain two electrons. So in the reduction half-reaction, the electrons are reactants: copper two ions plus two electrons give copper.',
          caption: 'Copper(II) ions gain two electrons. So in the reduction half-reaction, the electrons are reactants: Cu²⁺(aq) + 2e⁻ → Cu(s).',
          show: ['t.1', 'g.taker-after'],
          focus: ['t.1', 'g.taker-after'],
        },
      ],
    },
    {
      chapter: 'Two halves, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'two halves, up close' },
        redox('nc', [
          { id: 'na', symbol: 'Na', protons: 11, name: 'sodium', at: [5, 3.6], tone: 'brand' },
          { id: 'cl', symbol: 'Cl', protons: 17, name: 'chlorine', at: [15, 3.6], tone: 'good' },
        ], [{ from: 'na', to: null, n: 1 }, { fill: 'cl', to: 18 }]),
      ],
      lines: [
        { say: 'Here are the two halves up close, with sodium and chlorine. First the oxidation half: watch the sodium atom lose its one outer electron. Then the reduction half: watch the chlorine atom take one electron into its outer shell.', show: ['step', 'nc', 'nc.labels', 'nc.arrangement'], play: 'nc.give' },
        { say: 'Sodium gives a sodium ion plus one electron, so in its half-reaction the electron is a product. Chlorine plus one electron gives a chloride ion, so in its half-reaction the electron is a reactant. Put the halves together, and the electron simply moves from sodium to chlorine.', caption: 'Na → Na⁺ + e⁻, so in its half-reaction the electron is a product. Cl + e⁻ → Cl⁻, so in its half-reaction the electron is a reactant. Put the halves together, and the electron simply moves from sodium to chlorine.', show: 'nc.charges' },
      ],
    },
    {
      chapter: 'Atoms and charge',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'atoms and charge' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: [
            '\\ce{Fe -> Fe^2+ + 2e-} \\qquad 0 = (+2) + (-2) \\ \\good{\\checkmark}',
            '\\ce{Cu^2+ + 2e- -> Cu} \\qquad (+2) + (-2) = 0 \\ \\good{\\checkmark}',
            '\\ce{Fe + Cu^2+ + $\\bad{\\cancel{2e^-}}$ -> Fe^2+ + Cu + $\\bad{\\cancel{2e^-}}$}',
            '\\ce{Fe + Cu^2+ -> Fe^2+ + Cu}',
          ],
        },
      ],
      lines: [
        { say: 'Each half-reaction balances, both in atoms and in charge. In the oxidation, the charge is zero on the left. On the right, plus two and minus two make zero.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'In the reduction, plus two and minus two make zero on the left, and the copper atom on the right has no charge.', show: 'm.1', focus: 'm.1' },
        { say: 'Now add the two half-reactions. Two electrons appear on each side, so they cancel.', show: 'm.2', focus: 'm.2' },
        { say: 'What is left is the redox equation you started with.', show: 'm.3', focus: 'm.3' },
      ],
    },
    {
      chapter: 'Chlorine and bromide',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'chlorine and bromide' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: [
            '\\ce{Cl2(g) + 2Br^-(aq) -> 2Cl^-(aq) + Br2(l)}',
            '\\opp{\\text{Oxidation: }} \\ce{2Br^-(aq) -> Br2(l) + 2e-}',
            '\\text{Charge: } {-2} \\qquad 0 + (-2) = {-2} \\ \\good{\\checkmark}',
            '\\adj{\\text{Reduction: }} \\ce{Cl2(g) + 2e- -> 2Cl^-(aq)}',
            '\\text{Charge: } {-2} \\qquad {-2} \\ \\good{\\checkmark}',
          ],
        },
      ],
      lines: [
        {
          say: 'Now chlorine gas is bubbled through sodium bromide solution. Chlorine plus two bromide ions gives two chloride ions plus bromine.',
          caption: 'Now chlorine gas is bubbled through sodium bromide solution. Cl₂(g) + 2Br⁻(aq) → 2Cl⁻(aq) + Br₂(l).',
          show: 'm.0',
        },
        {
          say: 'Bromide ions, each minus one, become bromine molecules, with no charge, so they lose electrons. It takes two bromide ions to make one bromine molecule: two bromide ions give bromine plus two electrons.',
          caption: 'Bromide ions, each −1, become bromine molecules, with no charge, so they lose electrons. It takes two bromide ions to make one Br₂ molecule: 2Br⁻(aq) → Br₂(l) + 2e⁻.',
          show: 'm.1',
          focus: 'm.1',
        },
        { say: 'Check the charge: minus two on the left, and minus two from the electrons on the right.', show: ['step', 'm.2'], focus: 'm.2' },
        {
          say: 'Chlorine molecules, with no charge, become chloride ions, each minus one, so they gain electrons: chlorine plus two electrons gives two chloride ions. Minus two on both sides.',
          caption: 'Chlorine molecules, with no charge, become chloride ions, each −1, so they gain electrons: Cl₂(g) + 2e⁻ → 2Cl⁻(aq). −2 on both sides.',
          show: ['m.3', 'm.4'],
          focus: ['m.3', 'm.4'],
        },
      ],
    },
    {
      chapter: 'Electrons on the wrong side',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'electrons on the wrong side' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Electrons on the wrong side', md: 'Zinc **loses** electrons, so they are **products**. Always check that the total charge is the same on both sides.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\bad{\\ce{Zn(s) + 2e- -> Zn^2+(aq)}} \\qquad {-2} \\ne {+2}', '\\good{\\ce{Zn(s) -> Zn^2+(aq) + 2e-}} \\qquad 0 = 0'] },
      ],
      lines: [
        { say: 'A common mistake: zinc plus two electrons gives zinc ions. The charge is minus two on the left and plus two on the right, so it does not balance.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Zinc loses electrons, so they are products, on the right: zinc gives zinc ions plus two electrons. Now the charge is zero on both sides.', show: ['m.1', 'oops'], focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A piece of zinc is placed in copper(II) sulfate solution: $\\ce{Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)}$. Which is the **reduction** half-reaction?',
          choices: ['$\\ce{Cu^2+(aq) -> Cu(s) + 2e-}$', '$\\ce{Zn(s) -> Zn^2+(aq) + 2e-}$', '$\\ce{Cu^2+(aq) + 2e- -> Cu(s)}$', '$\\ce{Zn^2+(aq) + 2e- -> Zn(s)}$'],
          answer: 2,
          working: 'The copper(II) ions gain two electrons, so the electrons are reactants: $\\ce{Cu^2+(aq) + 2e- -> Cu(s)}$. The charge is 0 on both sides.',
        },
      ],
      lines: [
        {
          say: 'Your turn. Zinc is placed in copper two sulfate solution, and forms zinc ions and copper. Which is the reduction half-reaction? Pause the video and try it.',
          caption: 'Your turn. Zinc is placed in copper(II) sulfate solution, and forms zinc ions and copper. Which is the reduction half-reaction? Pause the video and try it.',
          show: 'q',
          wait: 6,
        },
        {
          say: 'The answer is C. The copper two ions gain two electrons, so the electrons are reactants. Choice A has them on the wrong side: its charge is plus two on the left and minus two on the right. Choice B is the oxidation.',
          caption: 'The answer is C. The copper(II) ions gain two electrons, so the electrons are reactants. Choice A has them on the wrong side: its charge is +2 on the left and −2 on the right. Choice B is the oxidation.',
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
            ['half-reaction', '→', 'one change', '+', 'its e⁻'],
            ['oxidation', '→', 'e⁻ products', '·', 'reduction', '→', 'e⁻ reactants'],
            ['balance', '→', 'atoms and charge'],
            ['add', '→', { text: 'e⁻ cancel', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A half-reaction shows the oxidation or the reduction, with its electrons.', show: ['step', 'recap.0'] },
        { say: 'In an oxidation, the electrons are products. In a reduction, they are reactants.', show: 'recap.1' },
        { say: 'Each half-reaction balances in atoms and in charge, so check the charge every time.', show: 'recap.2' },
        { say: 'Adding the two cancels the electrons.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the iron nail',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the iron nail', md: 'Two halves, two electrons.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Fe', '→', 'Fe²⁺ + 2e⁻'], ['Cu²⁺ + 2e⁻', '→', { text: 'Cu', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the iron nail. Iron gives iron two ions plus two electrons, so the electrons are products of the oxidation.', show: ['end', 'ans.0'] },
        { say: 'Copper two ions plus two electrons give copper, so they are reactants in the reduction, and adding the halves cancels them. In part three, you will meet the oxidising agent and the reducing agent. See you there!', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
