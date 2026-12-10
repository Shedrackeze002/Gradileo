import type { Explainer } from '@/video/script.ts';
import { aqueous } from '../../chem30/videos/lib/c30-cells.ts';

const video: Explainer = {
  id: 'cx-1-4',
  lessonId: 'cx-1-4',
  title: 'Electrolysis of Solutions and Half Equations',
  style: 'paper',
  thumbnailTitle: 'Electrolysis and Half Equations',
  thumbnail: false,
  summary:
    'Electrolysis breaks down a molten or dissolved ionic compound with an electric current. In a solution, hydrogen forms at the cathode unless the metal is less reactive than hydrogen, and oxygen forms at the anode unless halide ions are present. Half equations show the electrons gained at the cathode and lost at the anode.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Electrolysis', md: 'Molten lead bromide and salty water.', question: 'Why no sodium?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['PbBr₂(l)', '→', 'Pb + Br₂'], ['NaCl(aq)', '→', 'no Na']] },
      ],
      lines: [
        { say: 'Pass an electric current through molten lead two bromide, and it comes apart into lead and bromine.', show: 'hook' },
        { say: 'Do the same with salty water, and you get no sodium at all.', show: 'x' },
        { say: 'Why does the water change the result?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will predict the products at each electrode, and write half equations.' },
      ],
    },
    {
      chapter: 'Electrolysis',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'electrolysis' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Electrolysis', md: 'Breaking down an ionic compound by passing an electric current through it. The compound must be **molten or dissolved**, so that its ions are free to move.' },
        { kind: 'callout', id: 'el', tone: 'definition', title: 'Cathode and anode', md: 'The **cathode** is the negative electrode: positive ions move to it. The **anode** is the positive electrode: negative ions move to it.' },
      ],
      lines: [
        { say: 'Electrolysis is the breaking down of an ionic compound by passing an electric current through it. The compound must be molten or dissolved, so that its ions are free to move.', show: ['step', 'def'] },
        { say: 'The cathode is the negative electrode, and the anode is the positive electrode. Opposite charges attract, so positive ions move to the cathode, and negative ions move to the anode.', show: 'el', focus: 'el' },
        { say: 'A molten compound has only two kinds of ion. So molten zinc chloride gives zinc metal at the cathode, and chlorine gas at the anode.' },
      ],
    },
    {
      chapter: 'Electrolysis of a solution',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'electrolysis of a solution' },
        {
          kind: 'table',
          id: 't',
          head: ['Electrode', 'What forms'],
          rows: [
            ['Cathode (negative)', '**Hydrogen**, unless the metal is less reactive than hydrogen. Then the **metal** forms.'],
            ['Anode (positive)', '**Oxygen**, unless chloride, bromide or iodide ions are present. Then the **halogen** forms.'],
          ],
        },
      ],
      lines: [
        { show: 'step', say: 'Water itself breaks up very slightly into hydrogen ions and hydroxide ions. So in a solution, two kinds of ion compete at each electrode, and two rules settle which one wins.', caption: 'Water itself breaks up very slightly into H⁺ and OH⁻ ions. So in a solution, two kinds of ion compete at each electrode, and two rules settle which one wins.' },
        { say: 'At the cathode, hydrogen forms, unless the metal is less reactive than hydrogen, like copper or silver. Then the metal forms.', show: 't.0', focus: 't.0' },
        { say: 'At the anode, oxygen forms, unless the solution contains chloride, bromide or iodide ions. Then the halogen forms.', show: 't.1', focus: 't.1' },
      ],
    },
    {
      chapter: 'Two solutions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'two solutions' },
        {
          kind: 'table',
          id: 't',
          head: ['Solution', 'At the cathode', 'At the anode'],
          rows: [['Sodium chloride', 'Hydrogen', 'Chlorine'], ['Copper(II) sulfate', 'Copper', 'Oxygen']],
        },
        { kind: 'callout', id: 'm', tone: 'mistake', title: 'Molten or dissolved?', md: '**Molten** sodium chloride gives sodium at the cathode. Sodium chloride **solution** gives hydrogen.' },
      ],
      lines: [
        { say: 'Take sodium chloride solution. Sodium is more reactive than hydrogen, so hydrogen forms at the cathode. Chloride ions are present, so chlorine forms at the anode. Sodium hydroxide solution is left behind.', show: ['step', 't.0'] },
        { say: 'Now copper two sulfate solution. Copper is less reactive than hydrogen, so copper coats the cathode. There are no halide ions, so oxygen forms at the anode.', caption: 'Now copper(II) sulfate solution. Copper is less reactive than hydrogen, so copper coats the cathode. There are no halide ions, so oxygen forms at the anode.', show: 't.1', focus: 't.1' },
        { say: 'Always check whether the compound is molten or dissolved. Molten sodium chloride gives sodium at the cathode, but the solution gives hydrogen.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Sodium chloride solution, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'sodium chloride solution, up close' }, aqueous('na', 'sodium chloride', { seed: 2 })],
      lines: [
        { say: 'Here is sodium chloride solution up close, with the cathode on the left and the anode on the right. Besides the sodium ions and chloride ions, there are water molecules, and water can give up hydrogen too. Watch which particles change at each electrode once the current flows.', show: ['step', 'na', 'na.labels', 'na.key'], play: 'na.run' },
        { say: 'The sodium ions gather at the cathode, but they do not change. Water gives up hydrogen there instead, and the hydrogen bubbles away. At the anode, chloride ions give up electrons, and the chlorine atoms pair up into chlorine gas.' },
      ],
    },
    {
      chapter: 'Copper(II) sulfate solution, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'copper(II) sulfate solution, up close' }, aqueous('cu', 'copper sulfate', { seed: 2 })],
      lines: [
        { say: 'And here is copper two sulfate solution, again with the cathode on the left and the anode on the right. This time there are copper ions instead of sodium ions, and sulfate ions instead of chloride ions. Watch the cathode closely, and the bubbles that form at the anode.', caption: 'And here is copper(II) sulfate solution, again with the cathode on the left and the anode on the right. This time there are copper ions instead of sodium ions, and sulfate ions instead of chloride ions. Watch the cathode closely, and the bubbles that form at the anode.', show: ['step', 'cu', 'cu.labels', 'cu.key'], play: 'cu.run' },
        { say: 'This time the copper ions win at the cathode: they take electrons and coat it with copper. With no halide ions, water gives up oxygen at the anode, and the oxygen bubbles away.' },
      ],
    },
    {
      chapter: 'Half equations',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'half equations' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Half equation', md: 'An equation for what happens at **one electrode**, with the electrons, $\\ce{e-}$, written in.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{Pb^2+ + 2e- -> Pb}', '\\ce{2Br- -> Br2 + 2e-}'] },
      ],
      lines: [
        { say: 'A half equation shows what happens at one electrode, with the electrons written in.', show: ['step', 'def'] },
        { say: 'At the cathode, a lead ion gains two electrons and becomes a lead atom. Gaining electrons is reduction, so reduction happens at the cathode.', caption: 'At the cathode: Pb²⁺ + 2e⁻ → Pb. Gaining electrons is reduction, so reduction happens at the cathode.', show: 'm.0', focus: 'm.0' },
        { say: 'At the anode, two bromide ions lose two electrons and become a bromine molecule. Losing electrons is oxidation, so oxidation happens at the anode.', caption: 'At the anode: 2Br⁻ → Br₂ + 2e⁻. Losing electrons is oxidation, so oxidation happens at the anode.', show: 'm.1', focus: 'm.1' },
        { say: 'A half equation must balance twice: the same atoms on both sides, and the same total charge on both sides.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How many electrons balance this half equation? $\\ce{Al^3+ + n e- -> Al}$',
          choices: ['1', '2', '4', '3'],
          answer: 3,
          working: 'The right-hand side has no charge. The ion is 3+, so 3 electrons bring the left-hand side to zero.',
        },
      ],
      lines: [
        { say: 'Your turn. An aluminium ion, with a charge of three plus, becomes an aluminium atom at the cathode. How many electrons does it gain? Pause the video and try it.', caption: 'Your turn. How many electrons balance Al³⁺ + n e⁻ → Al? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, three. The right-hand side has no charge, and the ion is three plus, so three electrons bring the left-hand side to zero.', show: 'q.answer' },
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
            ['+ ions', '→', 'cathode, reduced', '·', '− ions', '→', 'anode, oxidised'],
            ['cathode', '→', 'H₂', '·', 'unless below H'],
            ['anode', '→', 'O₂', '·', 'unless halide'],
            ['half equation', '→', { text: 'atoms and charge', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Positive ions go to the cathode and are reduced. Negative ions go to the anode and are oxidised.', show: ['step', 'recap.0'] },
        { say: 'In a solution, hydrogen forms at the cathode, unless the metal is less reactive than hydrogen.', show: 'recap.1' },
        { say: 'Oxygen forms at the anode, unless halide ions are present.', show: 'recap.2' },
        { say: 'And a half equation shows the electrons, with the atoms and the charge both balanced.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the salty water',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the salty water', md: 'Hydrogen wins at the cathode.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['cathode', '→', 'H₂', '·', 'anode', '→', { text: 'Cl₂', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the salty water. Sodium is more reactive than hydrogen, so hydrogen gas forms at the cathode instead.', show: ['end', 'ans.0'] },
        { say: 'Chloride ions are present, so chlorine forms at the anode.' },
      ],
    },
  ],
};

export default video;
