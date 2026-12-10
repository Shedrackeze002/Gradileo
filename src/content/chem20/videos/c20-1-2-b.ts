import type { Explainer, MoleculesEl } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { balls, tag } from './lib/c20-1a-figures.ts';

// The sulfate ion as a ball model: one sulfur atom bonded to four oxygen atoms, in brackets with 2−.
const sulfate = figure(
  'so4',
  [
    balls({
      atoms: [
        { id: 's', symbol: 'S', at: [0, 0], r: 0.6, tone: 'theta' },
        { id: 'o1', symbol: 'O', at: [0, 1.5], tone: 'bad' },
        { id: 'o2', symbol: 'O', at: [1.5, 0], tone: 'bad' },
        { id: 'o3', symbol: 'O', at: [0, -1.5], tone: 'bad' },
        { id: 'o4', symbol: 'O', at: [-1.5, 0], tone: 'bad' },
      ],
      bonds: [
        ['s', 'o1'],
        ['s', 'o2'],
        ['s', 'o3'],
        ['s', 'o4'],
      ],
      charge: '2{-}',
      half: [2.3, 2.3],
    }),
    tag('name', [0, -3.1], '\\text{sulfate, }\\ce{SO4^2-}', { tone: 'muted' }),
  ],
  480,
);

// Calcium hydroxide as balls and sticks (src/video/molecules.ts): in the clip `go` two hydroxide
// ions, each an oxygen and a hydrogen atom bonded together, drift in to a calcium ion and stay whole.
const caOH2: MoleculesEl = {
  kind: 'molecules',
  id: 'ch',
  atoms: { Ca: { el: 'Ca', tone: 'opp' }, O1: 'O', H1: 'H', O2: 'O', H2: 'H' },
  stages: {
    apart: {
      at: { Ca: [5.5, 2.6], O1: [1.6, 1.6], H1: [0.8, 1.0], O2: [9.4, 1.6], H2: [10.2, 1.0] },
      bonds: 'O1-H1 O2-H2',
      charges: { Ca: 2, O1: -1, O2: -1 },
      names: [
        { text: 'calcium ion', at: [5.5, 3.9], tone: 'opp' },
        { text: 'hydroxide ion', at: [1.4, 2.8] },
        { text: 'hydroxide ion', at: [9.6, 2.8] },
      ],
    },
    together: {
      at: { Ca: [5.5, 2.6], O1: [4.0, 2.6], H1: [3.2, 2.0], O2: [7.0, 2.6], H2: [7.8, 2.0] },
      bonds: 'O1-H1 O2-H2',
      charges: { Ca: 2, O1: -1, O2: -1 },
      names: [{ text: 'calcium hydroxide: one Ca²⁺ and two whole OH⁻ ions', at: [5.5, 4.1] }],
    },
  },
  start: 'apart',
  clips: { go: { phases: [{ dur: 0.6 }, { dur: 2.8, to: 'together' }, { dur: 1 }] } },
  span: [11, 4.8],
  poster: 'go',
  height: 380,
};

const video: Explainer = {
  id: 'c20-1-2-b',
  lessonId: 'c20-1-2',
  title: 'Ionic Compounds, Part 2: Polyatomic Ions',
  style: 'paper',
  thumbnailTitle: 'Polyatomic Ions',
  thumbnail: 'so4',
  summary:
    'A polyatomic ion, such as sulfate (SO4 2-) or ammonium (NH4+), is a group of bonded atoms with an overall charge that acts as one ion. An -ate ion has one more oxygen than the -ite ion, and adding hydrogen makes the charge one less negative. When a formula needs more than one polyatomic ion, it goes in brackets: Ca(OH)2 and (NH4)3PO4; never change the subscripts inside the ion.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Polyatomic ions', md: 'Baking soda is NaHCO₃.', question: 'Which part of it is one ion?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Na', '·', 'H', '·', 'C', '·', 'O₃']] },
      ],
      lines: [
        { say: 'Baking soda, chalk and plaster are all ionic compounds.', show: 'hook' },
        { say: 'Baking soda is N a H C O three: five symbols, but only two ions.', show: 'x' },
        { say: 'So which part of the formula is a single ion?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the common polyatomic ions, the patterns in their names, and when to use brackets.' },
      ],
    },
    {
      chapter: 'Ions made of several atoms',
      layout: 'split',
      leftWidth: 500,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'ions made of several atoms' }, sulfate],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Polyatomic ion', md: 'A group of bonded atoms that has an overall charge and **acts as one ion**. Sulfate, $\\ce{SO4^2-}$, is one sulfur atom and four oxygen atoms with a combined charge of 2−.' }],
      lines: [
        { say: 'Some ions are made of several atoms bonded together. The whole group carries the charge and stays together, so it is treated as a single ion.', show: ['step', 'so4.model'] },
        { say: 'This is called a polyatomic ion: a group of bonded atoms that has an overall charge and acts as one ion.', show: 'def' },
        { say: 'Sulfate, S O four, two minus, is one sulfur atom and four oxygen atoms, with a combined charge of two minus.', caption: 'Sulfate, SO₄²⁻, is one sulfur atom and four oxygen atoms, with a combined charge of 2−.', show: ['so4.bracket', 'so4.name'], focus: 'so4.bracket' },
      ],
    },
    {
      chapter: 'Some common ones',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'some common ones' },
        {
          kind: 'table',
          id: 't',
          head: ['Name', 'Formula', 'Name', 'Formula'],
          rows: [
            ['ammonium', '$\\ce{NH4+}$', 'carbonate', '$\\ce{CO3^2-}$'],
            ['hydroxide', '$\\ce{OH-}$', 'hydrogen carbonate', '$\\ce{HCO3-}$'],
            ['nitrate', '$\\ce{NO3-}$', 'sulfate', '$\\ce{SO4^2-}$'],
            ['nitrite', '$\\ce{NO2-}$', 'sulfite', '$\\ce{SO3^2-}$'],
            ['acetate', '$\\ce{CH3COO-}$', 'phosphate', '$\\ce{PO4^3-}$'],
          ],
        },
      ],
      lines: [
        { say: 'Here are some of the most common; the lesson lists more. Learn each one with its charge: most are one minus, some two minus, and phosphate three minus.', show: ['step', 't'] },
        { say: 'Ammonium, N H four plus, is the only positive one. It takes the place of a metal ion, so its compounds are ionic even without a metal.', caption: 'Ammonium, NH₄⁺, is the only positive one. It takes the place of a metal ion, so its compounds are ionic even without a metal.', focus: 't.0' },
      ],
    },
    {
      chapter: 'Patterns in the names',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'patterns in the names' },
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          lines: [
            '\\text{nitrate } \\ce{NO3-} \\quad \\text{nitrite } \\ce{NO2-} \\qquad \\text{sulfate } \\ce{SO4^2-} \\quad \\text{sulfite } \\ce{SO3^2-}',
            '\\text{perchlorate } \\ce{ClO4-} \\qquad \\text{chlorate } \\ce{ClO3-}',
            '\\text{chlorite } \\ce{ClO2-} \\qquad \\text{hypochlorite } \\ce{ClO-}',
            '\\ce{CO3^2-} \\rightarrow \\ce{HCO3-} \\qquad \\ce{PO4^3-} \\rightarrow \\ce{HPO4^2-} \\rightarrow \\ce{H2PO4-}',
          ],
        },
      ],
      lines: [
        { say: 'The names follow patterns. A name ending like nitrate has one more oxygen atom than the matching name ending like nitrite. Nitrate has three oxygens and nitrite two; sulfate has four, and sulfite three.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'In the chlorine family, perchlorate has one more oxygen than chlorate, and hypochlorite has one fewer than chlorite.', show: ['m.1', 'm.2'], focus: ['m.1', 'm.2'] },
        { say: 'Adding hydrogen adds one H and makes the charge one less negative. Carbonate, two minus, becomes hydrogen carbonate, one minus. Phosphate becomes hydrogen phosphate, then dye-hydrogen phosphate.', caption: 'Adding hydrogen adds one H and makes the charge one less negative. Carbonate, 2−, becomes hydrogen carbonate, 1−. Phosphate becomes hydrogen phosphate, then dihydrogen phosphate.', show: 'm.3', focus: 'm.3' },
      ],
    },
    {
      chapter: 'Calcium hydroxide, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'calcium hydroxide, up close' }, caOH2],
      lines: [
        { say: 'Here is calcium hydroxide, up close: a calcium ion, two plus, and two hydroxide ions, each one minus. Each hydroxide ion is an oxygen atom and a hydrogen atom, bonded together.', caption: 'Here is calcium hydroxide, up close: a calcium ion, 2+, and two hydroxide ions, each 1−. Each hydroxide ion is an oxygen atom and a hydrogen atom, bonded together.', show: ['step', 'ch'] },
        { say: 'It takes two hydroxide ions to balance the calcium ion’s two plus, and each one comes in whole. That is why the formula keeps O H together, in brackets, with a two after them.', caption: 'It takes two hydroxide ions to balance the calcium ion’s 2+, and each one comes in whole. That is why the formula keeps OH together, in brackets, with a 2 after them.', play: 'ch.go' },
      ],
    },
    {
      chapter: 'Brackets for more than one',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 5, label: 'brackets for more than one' }, { kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\ce{Ca^2+} + 2\\ \\ce{OH-} \\;\\Rightarrow\\; \\ce{Ca(OH)2}', '\\text{one ion: } \\ce{NaOH},\\ \\ce{CaCO3}', '\\ce{NH4+},\\ \\ce{PO4^3-}\\text{: LCM } 3', '3\\ \\ce{NH4+} \\text{ give } 3{+} \\;\\Rightarrow\\; \\ce{(NH4)3PO4}'] }],
      right: [{ kind: 'callout', id: 'oops', tone: 'mistake', title: 'Keep the ion whole', md: '$\\ce{CaOH2}$ would mean one oxygen and two hydrogen atoms, not two hydroxide ions. Never change the subscripts **inside** a polyatomic ion.' }],
      lines: [
        { say: 'When a formula needs more than one of a polyatomic ion, put the ion in brackets with the number after them, as in calcium hydroxide.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'With only one polyatomic ion, leave the brackets out, as in sodium hydroxide and calcium carbonate.', show: 'm.1', focus: 'm.1' },
        { say: 'Now ammonium phosphate. Ammonium is one plus, and phosphate three minus. The lowest common multiple is three.', show: 'm.2', focus: 'm.2' },
        { say: 'Three ammonium ions give three plus, which cancels one phosphate ion. There is more than one ammonium ion, so it goes in brackets, with a three after it.', show: 'm.3', focus: 'm.3' },
        { say: 'Keep each ion whole. C A O H two would mean one oxygen and two hydrogen atoms, not two hydroxide ions.', caption: 'Keep each ion whole. CaOH₂ would mean one oxygen and two hydrogen atoms, not two hydroxide ions.', show: 'oops' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Aluminium forms $\\ce{Al^3+}$, and sulfate is $\\ce{SO4^2-}$. What is the formula of aluminium sulfate?',
          choices: ['$\\ce{Al2(SO4)3}$', '$\\ce{Al3(SO4)2}$', '$\\ce{AlSO4}$', '$\\ce{Al2S3O12}$'],
          answer: 0,
          working: 'The LCM of $3$ and $2$ is $6$: two $\\ce{Al^3+}$ give 6+ and three $\\ce{SO4^2-}$ give 6−. More than one sulfate, so it goes in brackets.',
        },
      ],
      lines: [
        { say: 'Your turn. Aluminium forms a three plus ion, and sulfate is two minus. What is the formula of aluminium sulfate? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. Two aluminium ions give six plus, and three sulfate ions, in brackets, give six minus. Choice D has the right atoms, but it breaks the sulfate ions apart.', show: 'q.answer' },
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
            ['polyatomic ion', '→', 'one charge', '·', 'acts as one'],
            ['-ate', '→', 'one more O than', '-ite', '·', '+H', '→', 'one less −'],
            ['more than one', '→', 'brackets'],
            ['inside subscripts', '→', { text: 'never change', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A polyatomic ion is a group of bonded atoms with an overall charge, and it acts as one ion.', show: ['step', 'recap.0'] },
        { say: 'A name ending like nitrate means one more oxygen than one ending like nitrite, and adding hydrogen makes the charge one less negative.', show: 'recap.1' },
        { say: 'When a formula needs more than one polyatomic ion, put it in brackets.', show: 'recap.2' },
        { say: 'And never change the subscripts inside the ion.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to baking soda',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to baking soda', md: 'HCO₃⁻ is one ion.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Na⁺', '+', { text: 'HCO₃⁻', on: true }, '→', 'sodium hydrogen carbonate']] },
      ],
      lines: [
        { say: 'Now back to baking soda. The sodium is a one plus ion, and the rest, H C O three, is one polyatomic ion with a single one minus charge.', show: ['end', 'ans.0'] },
        { say: 'It is carbonate with a hydrogen added, which makes its charge one less negative. Its name is the hydrogen carbonate ion. In part three, you will name ionic compounds. See you there!' },
      ],
    },
  ],
};

export default video;
