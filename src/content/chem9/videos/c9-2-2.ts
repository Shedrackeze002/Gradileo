import type { Explainer } from '@/video/script.ts';
import { redox } from '../../chem30/videos/lib/c30-atoms.ts';

const video: Explainer = {
  id: 'c9-2-2',
  lessonId: 'c9-2-2',
  title: 'Formulas of Ionic Compounds',
  style: 'paper',
  thumbnail: 'poly',
  summary:
    'An ionic compound has no overall charge, so its total positive charge equals its total negative charge, using the fewest ions. Polyatomic ions such as hydroxide, nitrate, sulfate and carbonate are charged groups of atoms; when more than one is needed, the ion goes in brackets.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Formulas of ionic compounds', md: 'Salt is NaCl, but calcium chloride is CaCl₂.', question: 'Why two chlorines for calcium?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['NaCl', '·', 'CaCl₂']] },
      ],
      lines: [
        { say: 'An ionic compound has no overall charge, so its ions must come in just the right numbers.', show: 'hook' },
        { say: 'Salt is N a C l, one sodium for every chlorine. But calcium chloride is C a C l two.', show: 'x' },
        { say: 'Both contain chloride ions. So why does calcium need two of them?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to write the formula of any ionic compound.' },
      ],
    },
    {
      chapter: 'Magnesium meets chlorine',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'magnesium meets chlorine' }, redox('mc', [{ id: 'c1', symbol: 'Cl', protons: 17, name: 'chlorine', at: [4, 3.6], tone: 'good' }, { id: 'mg', symbol: 'Mg', protons: 12, name: 'magnesium', at: [10, 3.6], tone: 'opp' }, { id: 'c2', symbol: 'Cl', protons: 17, name: 'chlorine', at: [16, 3.6], tone: 'good' }], [{ from: 'mg', to: 'c1', n: 1 }, { from: 'mg', to: 'c2', n: 1 }])],
      lines: [
        { say: 'Here is a magnesium atom between two chlorine atoms. Magnesium has two outer electrons to give, but each chlorine atom needs only one more.', show: ['step', 'mc', 'mc.labels', 'mc.arrangement'] },
        { say: 'Watch the electrons move: one to each chlorine atom.', play: 'mc.give' },
        { say: 'Now there is one magnesium ion with a charge of two plus and two chloride ions with a charge of one minus each, so the charges cancel. That is why the formula is M g C l two.', caption: 'Now there is one Mg²⁺ ion and two Cl⁻ ions, so the charges cancel. That is why the formula is MgCl₂.', show: 'mc.charges' },
      ],
    },
    {
      chapter: 'Balancing the charges',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'balancing the charges' },
        { kind: 'callout', id: 'rule', tone: 'definition', title: 'The rule', md: 'Total **positive** charge = total **negative** charge. Use the **fewest** ions.' },
        { kind: 'math', id: 'ex', size: 'md', lines: ['\\text{Ca}^{2+} + 2\\,\\text{Cl}^{-} \\;\\rightarrow\\; \\ce{CaCl2}', '2\\,\\text{Al}^{3+} + 3\\,\\text{O}^{2-} \\;\\rightarrow\\; \\ce{Al2O3}'] },
      ],
      lines: [
        { say: 'The formula of an ionic compound shows the ratio of its ions. The total positive charge must equal the total negative charge, so the compound is neutral. And we always use the fewest ions that work.', show: ['step', 'rule'] },
        { say: 'Calcium forms C a two plus, a charge of plus two. Chloride is C l minus, so it takes two chloride ions to balance it. The formula is C a C l two.', show: 'ex.0' },
        { say: 'Aluminium oxide is harder. Aluminium is three plus and oxide is two minus. The lowest common multiple of three and two is six, so two aluminium ions give plus six, and three oxide ions give minus six. The formula is A l two O three.', show: 'ex.1' },
        { say: 'Always simplify. Magnesium two plus and oxide two minus make M g O, not M g two O two.' },
      ],
    },
    {
      chapter: 'Polyatomic ions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'polyatomic ions' },
        {
          kind: 'table',
          id: 'poly',
          head: ['Ion', 'Formula', 'Charge'],
          rows: [
            ['hydroxide', '$\\ce{OH-}$', '1−'],
            ['nitrate', '$\\ce{NO3-}$', '1−'],
            ['sulfate', '$\\ce{SO4^2-}$', '2−'],
            ['carbonate', '$\\ce{CO3^2-}$', '2−'],
            ['ammonium', '$\\ce{NH4+}$', '1+'],
          ],
        },
        { kind: 'math', id: 'caoh', size: 'md', lines: ['\\text{Ca}^{2+} + 2\\,\\ce{OH-} \\;\\rightarrow\\; \\ce{Ca(OH)2}'] },
      ],
      lines: [
        { say: 'A polyatomic ion is a group of atoms joined together that carries a charge as a whole. Hydroxide and nitrate are one minus, sulfate and carbonate are two minus, and ammonium is one plus.', show: ['step', 'poly'] },
        { say: 'We balance the charges in exactly the same way. Calcium two plus needs two hydroxide ions.', show: 'caoh' },
        { say: 'When you need more than one polyatomic ion, put it in brackets, with the number outside. So calcium hydroxide is C a, O H in brackets, two.' },
        { say: 'Never change the inside of a polyatomic ion. C a O H two without brackets would mean one oxygen and two hydrogens, which is wrong.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What is the formula of magnesium nitrate, made of $\\text{Mg}^{2+}$ and $\\ce{NO3-}$ ions?',
          choices: ['$\\ce{MgNO3}$', '$\\ce{Mg(NO3)2}$', '$\\ce{MgNO32}$', '$\\ce{Mg2NO3}$'],
          answer: 1,
          working: 'One $\\text{Mg}^{2+}$ needs two $\\ce{NO3-}$ ions, and two nitrate ions go in brackets.',
        },
      ],
      lines: [
        { say: 'Your turn. What is the formula of magnesium nitrate, made of M g two plus and nitrate ions? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. One magnesium two plus needs two nitrate ions, each one minus. Two nitrate ions go in brackets: M g, N O three in brackets, two.', show: 'q.answer' },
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
            ['total +', '=', 'total −'],
            ['fewest ions', '→', 'charges cancel'],
            ['OH⁻', '·', 'SO₄²⁻', '→', 'charged groups'],
            ['more than one', '→', { text: 'brackets', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In an ionic compound, the total positive charge equals the total negative charge.', show: ['step', 'recap.0'] },
        { say: 'Use the fewest ions that make the charges cancel, and simplify.', show: 'recap.1' },
        { say: 'Polyatomic ions, such as hydroxide and sulfate, are charged groups of atoms.', show: 'recap.2' },
        { say: 'And when you need more than one, put the polyatomic ion in brackets.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to calcium chloride',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to calcium chloride', md: 'Calcium ions carry a 2+ charge.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Ca²⁺', '+', 'Cl⁻', '+', 'Cl⁻', '=', { text: '0', on: true }]] },
      ],
      lines: [
        { say: 'Now back to calcium chloride. Sodium is in group one, so its ion is one plus, and one chloride ion balances it.', show: ['end', 'ans.0'] },
        { say: 'Calcium is in group two, so its ion is two plus, and it takes two chloride ions, each one minus, to cancel that charge. That is why the formula is C a C l two. Next, you will learn to name compounds from their formulas.' },
      ],
    },
  ],
};

export default video;
