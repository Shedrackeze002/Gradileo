import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { ionEq } from './lib/c20-4a-figures.ts';
import { precipitate } from './lib/c20-particles.ts';

// The total ionic equation for aluminium sulfate and barium nitrate, with strokes through the
// spectator ions (the group "x").
const total = figure(
  'te',
  [
    ionEq({
      rows: [
        [{ id: 'al', tex: '\\ce{2Al^3+(aq)}', strike: 'x' }, '+', { id: 'so4', tex: '\\ce{3SO4^2-(aq)}' }, '+', { id: 'ba', tex: '\\ce{3Ba^2+(aq)}' }, '+', { id: 'no3', tex: '\\ce{6NO3-(aq)}', strike: 'x' }],
        ['->', { id: 'baso4', tex: '\\ce{3BaSO4(s)}' }, '+', { id: 'al2', tex: '\\ce{2Al^3+(aq)}', strike: 'x' }, '+', { id: 'no32', tex: '\\ce{6NO3-(aq)}', strike: 'x' }],
      ],
    }),
  ],
  190,
);

const video: Explainer = {
  id: 'c20-4-2-c',
  lessonId: 'c20-4-2',
  title: 'Net Ionic Equations, Part 3: Lowest Terms, and Starting from Names',
  style: 'paper',
  thumbnailTitle: 'Lowest Terms, and Starting from Names',
  thumbnail: 'te',
  summary:
    'After the spectators are crossed out, divide out any common factor, so 3Ba²⁺ + 3SO₄²⁻ → 3BaSO₄ becomes Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s), and check the atoms and the charge: Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s). Given only names, the net ionic equation is the precipitate’s ions coming together in the ratio of its formula.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Net ionic equations', md: 'Iron(III) chloride meets sodium hydroxide.', question: 'What is the net ionic equation?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['FeCl₃', '+', 'NaOH', '→', 'brown solid']] },
      ],
      lines: [
        { say: 'Crossing out the spectators does not always finish the job.', show: 'hook' },
        { say: 'Iron three chloride and sodium hydroxide make a rusty brown precipitate of iron three hydroxide.', show: 'x' },
        { say: 'How many hydroxide ions does each iron ion need, and what is the net ionic equation?', show: 'hook.question' },
        { say: 'By the end of this part, you will write net ionic equations in lowest terms, and from names alone.' },
      ],
    },
    {
      chapter: 'Lowest terms',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'lowest terms' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Solutions of aluminium sulfate and barium nitrate are mixed: $\\ce{Al2(SO4)3(aq) + 3Ba(NO3)2(aq) -> 3BaSO4(s) + 2Al(NO3)3(aq)}$.' },
        total,
        { kind: 'math', id: 'n', size: 'md', lines: ['\\ce{3Ba^2+(aq) + 3SO4^2-(aq) -> 3BaSO4(s)}', '\\div 3\\text{:} \\quad \\ce{Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s)}'] },
      ],
      lines: [
        { say: 'Solutions of aluminium sulfate and barium nitrate are mixed, and barium sulfate precipitates.', show: ['step', 'q'] },
        { say: 'In the total ionic equation, aluminium sulfate gives two aluminium ions and three sulfate ions. Three units of barium nitrate give three barium ions and six nitrate ions.', show: ['te.row-0', 'te.row-1'] },
        { say: 'The aluminium ions and the nitrate ions are spectators. Cross them out.', show: 'te.x', focus: ['te.al', 'te.no3', 'te.al2', 'te.no32'] },
        { say: 'What is left: three barium ions plus three sulfate ions give three units of solid barium sulfate.', caption: 'What is left: 3Ba²⁺(aq) + 3SO₄²⁻(aq) → 3BaSO₄(s).', show: 'n.0', focus: 'n.0' },
        { say: 'Every coefficient divides by three, so divide them out. The barium ion plus the sulfate ion gives solid barium sulfate.', caption: 'Every coefficient divides by three, so divide them out: Ba²⁺(aq) + SO₄²⁻(aq) → BaSO₄(s).', show: 'n.1', focus: 'n.1' },
      ],
    },
    {
      chapter: 'Balance the net ionic equation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'balance the net ionic equation' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Balance the net ionic equation', md: 'Check the atoms and the charge. One $\\ce{OH-}$ cannot make a neutral solid with $\\ce{Fe^3+}$: it takes three.' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['\\ce{Fe^3+(aq) + OH-(aq) -> Fe(OH)3(s)} \\quad \\bad{\\times}', '\\ce{Fe^3+(aq) + 3OH-(aq) -> Fe(OH)3(s)} \\quad \\good{\\checkmark}', '\\text{Charge: } (3+) + 3(1-) = 0'],
        },
      ],
      lines: [
        { say: 'Always check the atoms and the charge. The iron three ion plus one hydroxide ion cannot give iron three hydroxide: the solid holds three hydroxide ions.', caption: 'Always check the atoms and the charge. Fe³⁺(aq) + OH⁻(aq) → Fe(OH)₃(s) is not balanced: the solid holds three hydroxide ions.', show: ['step', 'oops', 'm.0'], focus: 'm.0' },
        { say: 'One iron three ion needs three hydroxide ions to make a neutral solid. Plus three, and three times minus one, make zero.', caption: 'One Fe³⁺ ion needs three OH⁻ ions to make a neutral solid: Fe³⁺(aq) + 3OH⁻(aq) → Fe(OH)₃(s). (3+) + 3(1−) = 0.', show: ['m.1', 'm.2'], focus: ['m.1', 'm.2'] },
      ],
    },
    {
      chapter: 'Three hydroxide ions for each iron ion',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'three hydroxide ions for each iron ion' },
        precipitate(
          'fh',
          {
            cation: { name: 'iron(III) ion', tone: 'opp', size: 1.1 },
            anion: { name: 'hydroxide ion', tone: 'good' },
            withCation: { name: 'nitrate ion', tone: 'hyp', size: 1.1 },
            withAnion: { name: 'sodium ion', tone: 'brand' },
          },
          { ratio: 3, n: 3, label: 'iron(III) nitrate + sodium hydroxide', solid: 'iron(III) hydroxide', seed: 7 },
        ),
      ],
      lines: [
        { say: 'Watch iron three ions meet hydroxide ions. There are three times as many hydroxide ions, and three times as many sodium and nitrate ions to balance the charges.', show: ['step', 'fh', 'fh.labels', 'fh.key'], play: 'fh.mix' },
        { say: 'Each iron three ion picks up hydroxide ions one at a time. Only when it holds three is the unit neutral and complete, and then it sinks as solid iron three hydroxide.', focus: 'fh.p', show: 'fh.tally' },
        { say: 'That is why the net ionic equation needs a three in front of the hydroxide ion: one iron three ion takes three of them.', caption: 'That is why the net ionic equation needs a 3 in front of OH⁻: one Fe³⁺ ion takes three of them.', focus: 'fh.p' },
      ],
    },
    {
      chapter: 'Starting from names',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'starting from names' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Solutions of aluminium nitrate and sodium hydroxide are mixed, and aluminium hydroxide precipitates. Write the net ionic equation, and name the spectator ions.' },
        {
          kind: 'bullets',
          id: 'b',
          items: ['The precipitate is $\\ce{Al(OH)3}$: three $\\ce{OH-}$ for each $\\ce{Al^3+}$.', 'The other ions, $\\ce{Na+}$ and $\\ce{NO3-}$, stay dissolved as sodium nitrate: they are the spectators.'],
        },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{Al^3+(aq) + 3OH-(aq) -> Al(OH)3(s)}'] },
      ],
      lines: [
        { show: 'step', say: 'Often you are told only the names. You do not need the whole formula equation: the net ionic equation of a precipitation is the precipitate’s own ions coming together, in the ratio its formula shows.' },
        { say: 'Solutions of aluminium nitrate and sodium hydroxide are mixed, and aluminium hydroxide precipitates.', show: 'q' },
        { say: 'Aluminium hydroxide holds three hydroxide ions for each aluminium ion.', show: 'b.0', focus: 'b.0' },
        { say: 'So the net ionic equation is: the aluminium ion plus three hydroxide ions gives solid aluminium hydroxide.', caption: 'So the net ionic equation is Al³⁺(aq) + 3OH⁻(aq) → Al(OH)₃(s).', show: 'm', focus: 'm' },
        { say: 'The other ions, sodium and nitrate, stay dissolved as sodium nitrate. They are the spectators.', show: 'b.1', focus: 'b.1' },
      ],
    },
    {
      chapter: 'More precipitates',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'more precipitates' },
        {
          kind: 'table',
          id: 't',
          head: ['Solutions mixed', 'Net ionic equation'],
          rows: [
            ['copper(II) sulfate and sodium hydroxide', '$\\ce{Cu^2+(aq) + 2OH-(aq) -> Cu(OH)2(s)}$'],
            ['calcium chloride and sodium carbonate', '$\\ce{Ca^2+(aq) + CO3^2-(aq) -> CaCO3(s)}$'],
            ['lead(II) nitrate and sodium chloride', '$\\ce{Pb^2+(aq) + 2Cl-(aq) -> PbCl2(s)}$'],
          ],
        },
      ],
      lines: [
        { say: 'Here are three more. In each, the precipitate’s ions come together in the ratio of its formula: two hydroxide ions for copper two hydroxide, one carbonate ion for calcium carbonate, and two chloride ions for lead two chloride.', caption: 'Here are three more. In each, the precipitate’s ions come together in the ratio of its formula: two hydroxide ions for Cu(OH)₂, one carbonate ion for CaCO₃, and two chloride ions for PbCl₂.', show: ['step', 't'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Solutions of silver nitrate and potassium chromate are mixed, and silver chromate precipitates. The chromate ion is $\\ce{CrO4^2-}$. Which is the net ionic equation? (State symbols are left out.)',
          choices: ['$\\ce{Ag+ + CrO4^2- -> Ag2CrO4}$', '$\\ce{K+ + NO3- -> KNO3}$', '$\\ce{Ag2^2+ + CrO4^2- -> Ag2CrO4}$', '$\\ce{2Ag+ + CrO4^2- -> Ag2CrO4}$'],
          answer: 3,
          working: 'Silver chromate is $\\ce{Ag2CrO4}$: two $\\ce{Ag+}$ for each $\\ce{CrO4^2-}$. Net: $\\ce{2Ag+(aq) + CrO4^2-(aq) -> Ag2CrO4(s)}$. The spectators are $\\ce{K+}$ and $\\ce{NO3-}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Solutions of silver nitrate and potassium chromate are mixed, and silver chromate precipitates. The chromate ion has a charge of two minus. Which is the net ionic equation? Pause the video and try it.', caption: 'Your turn. Solutions of silver nitrate and potassium chromate are mixed, and silver chromate precipitates. The chromate ion is CrO₄²⁻. Which is the net ionic equation? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Silver chromate holds two silver ions for each chromate ion, so two silver ions react with one chromate ion. Choice A is not balanced, and choice C treats the two silver ions as one ion, but each silver ion is plus one.', show: 'q.answer' },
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
            ['common factor', '→', 'divide out'],
            ['check', '→', 'atoms and charge'],
            ['from names', '→', { text: 'ions in the formula ratio', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Divide out any common factor, so the net ionic equation is in lowest terms.', show: ['step', 'recap.0'] },
        { say: 'Check every net ionic equation for atoms and for charge.', show: 'recap.1' },
        { say: 'And from names, the precipitate’s ions come together in the ratio of its formula.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the brown solid',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the brown solid', md: 'Three hydroxides balance one iron(III).' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Fe³⁺ + 3OH⁻', '→', { text: 'Fe(OH)₃(s)', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the brown solid. Iron three is three plus and hydroxide is one minus, so each iron ion needs three hydroxide ions.', show: ['end', 'ans.0'] },
        { say: 'Sodium and chloride are spectators, so the net ionic equation is F e three plus, plus three O H minus, gives solid iron three hydroxide. Charge check: three plus and three minus make zero on each side. In part four, you will write the net ionic equation for a neutralisation. See you there!' },
      ],
    },
  ],
};

export default video;
