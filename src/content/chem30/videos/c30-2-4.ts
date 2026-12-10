import type { Explainer } from '@/video/script.ts';
import { displacement } from '../../chemmore/videos/lib/cx-particles.ts';
import { figure } from '@/video/solids.ts';
import { breathTube } from './lib/c30-2a-figures.ts';

// A breath tester's tube of orange dichromate crystals, turning green where the breath goes in.
const tube = figure('b', [breathTube()], 300);

const video: Explainer = {
  id: 'c30-2-4',
  lessonId: 'c30-2-4',
  title: 'Balancing Redox Equations, Part 1: Balancing a Half-Reaction',
  style: 'paper',
  thumbnailTitle: 'Balancing a Half-Reaction',
  thumbnail: 'b',
  summary:
    'To balance a half-reaction in acidic solution, balance the atoms other than O and H, then oxygen with H₂O, hydrogen with H⁺, and charge with electrons on the more positive side: MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O. The number of electrons equals the change in oxidation number, which makes a quick check.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Balancing a half-reaction', md: 'An old breath tester.', question: 'Orange to green: how do you balance it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Cr₂O₇²⁻', '(orange)', '→', 'Cr³⁺', '(green)']] },
      ],
      lines: [
        { say: 'Early breath-alcohol testers held orange crystals of potassium dye-chromate.', show: 'hook' },
        { say: 'Ethanol in the breath reduced the orange ions to green chromium three ions.', show: 'x' },
        { say: 'How do you balance a change like that, with oxygen, hydrogen and charge all out of step?', show: 'hook.question' },
        { say: 'By the end of this part, you will balance a half-reaction in acidic solution.' },
      ],
    },
    {
      chapter: 'Electrons changing hands',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'electrons changing hands' }, displacement('dp', { seed: 3 })],
      lines: [
        { say: 'Here is iron in copper two sulfate solution on the left, and copper in iron two sulfate solution on the right.', caption: 'Here is iron in copper(II) sulfate solution on the left, and copper in iron(II) sulfate solution on the right.', show: ['step', 'dp', 'dp.labels', 'dp.key'] },
        { say: 'On the left, iron atoms give electrons to copper ions. Copper builds up, and iron goes into the solution.', show: 'dp.tally', play: 'dp.go' },
        { say: 'Every redox reaction is two halves: one loses electrons, and the other gains them. We balance each half on its own first.' },
      ],
    },
    {
      chapter: 'The breath tester',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'the breath tester' }, tube, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{2Cr2O7^2- + 3C2H5OH + 16H+}', '\\ce{-> 4Cr^3+ + 3CH3COOH + 11H2O}'] }],
      lines: [
        { say: 'The further the green colour spread along the tube, the more alcohol there was.', show: ['step', 'b.tube', 'b.orange', 'b.orange-l', 'b.breath', 'b.green', 'b.green-l'] },
        { say: 'The balanced equation has coefficients like two, three, sixteen and eleven. No one finds those by trial and error.', show: 'm' },
      ],
    },
    {
      chapter: 'Six steps',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'six steps' },
        { kind: 'text', id: 'acid', size: 'md', align: 'center', md: 'An acidic solution holds plenty of $\\ce{H2O}$ and $\\ce{H+}$.' },
        {
          kind: 'bullets',
          id: 's',
          items: [
            '**1. Skeleton:** the species with the element whose oxidation number changes.',
            '**2. Balance the atoms** other than O and H.',
            '**3. Balance oxygen** by adding $\\ce{H2O}$.',
            '**4. Balance hydrogen** by adding $\\ce{H+}$.',
            '**5. Balance charge** with electrons on the more positive side.',
            '**6. Check** the atoms and the total charge.',
          ],
        },
      ],
      lines: [
        { say: 'In acidic solution there is plenty of water and plenty of hydrogen ions, so either can be added to a half-reaction as needed. Follow six steps in order.', show: ['step', 'acid'] },
        { say: 'One: write the skeleton, the reactant and product that contain the element changing oxidation number.', show: 's.0' },
        { say: 'Two: balance the atoms other than oxygen and hydrogen, with coefficients.', show: 's.1' },
        { say: 'Three: balance oxygen by adding water to the side that needs oxygen. Four: balance hydrogen by adding hydrogen ions to the side that needs hydrogen.', show: ['s.2', 's.3'] },
        { say: 'Five: balance charge by adding electrons to the side with the more positive total. Six: check the atoms and the charge.', show: ['s.4', 's.5'] },
      ],
    },
    {
      chapter: 'Permanganate',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'permanganate' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Balance $\\ce{MnO4- -> Mn^2+}$ in acidic solution.' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: [
            '\\ce{MnO4- -> Mn^2+ + 4H2O}',
            '\\ce{MnO4- + 8H+ -> Mn^2+ + 4H2O}',
            '\\text{Charge: } {-1} + 8 = {+7} \\qquad {+2}',
            '\\ce{MnO4- + 8H+ + 5e- -> Mn^2+ + 4H2O}',
          ],
        },
      ],
      lines: [
        {
          say: 'Balance permanganate ions giving manganese two ions, in acidic solution. Manganese is already balanced: one on each side.',
          caption: 'Balance permanganate ions giving manganese(II) ions, MnO₄⁻ → Mn²⁺, in acidic solution. Manganese is already balanced: one on each side.',
          show: 'q',
        },
        { say: 'Oxygen: four on the left, none on the right. Add four water molecules to the right.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Hydrogen: now there are eight on the right. Add eight hydrogen ions to the left.', show: 'm.1', focus: 'm.1' },
        { say: 'Charge: minus one plus eight is plus seven on the left, and plus two on the right.', show: 'm.2', focus: 'm.2' },
        { say: 'Add five electrons to the left, the more positive side. Plus seven minus five is plus two, so the charge balances. The electrons are gained, so this is a reduction.', show: 'm.3', focus: 'm.3' },
      ],
    },
    {
      chapter: 'A quick check',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a quick check' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{Mn}\\text{: } {+7} \\text{ in } \\ce{MnO4-} \\to {+2} \\text{ in } \\ce{Mn^2+}', '\\text{a drop of } 5 \\;\\Rightarrow\\; \\ce{5e-} \\text{ gained} \\ \\good{\\checkmark}'] },
      ],
      lines: [
        { say: 'The number of electrons always matches the change in oxidation number. Manganese is plus seven in permanganate, and plus two in the manganese two ion.', caption: 'The number of electrons always matches the change in oxidation number. Manganese is +7 in permanganate, and +2 in the manganese(II) ion.', show: ['step', 'm.0'] },
        { say: 'It drops by five, and five electrons are gained. That makes a quick check on your work.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Balance $\\ce{NO3- -> NO}$ in acidic solution: $\\ce{NO3-} + \\square\\,\\ce{H+} + \\square\\,\\ce{e-} \\longrightarrow \\ce{NO} + \\square\\,\\ce{H2O}$. Which numbers go in the boxes, in order?',
          choices: ['$2,\\ 1,\\ 1$', '$4,\\ 5,\\ 2$', '$4,\\ 3,\\ 2$', '$6,\\ 3,\\ 3$'],
          answer: 2,
          working: 'Oxygen: add $\\ce{2H2O}$ to the right. Hydrogen: add $\\ce{4H+}$ to the left. Charge: $-1 + 4 = +3$ on the left and 0 on the right, so add 3 electrons to the left. Check: nitrogen goes from $+5$ to $+2$, a drop of 3.',
        },
      ],
      lines: [
        { say: 'Your turn. Balance nitrate ions giving nitrogen monoxide, in acidic solution. Which numbers go in the boxes? Pause the video and try it.', caption: 'Your turn. Balance NO₃⁻ → NO in acidic solution. Which numbers go in the boxes? Pause the video and try it.', show: 'q', wait: 6 },
        {
          say: 'The answer is C. Two waters on the right balance oxygen, four hydrogen ions on the left balance hydrogen, and three electrons bring plus three down to zero. Nitrogen drops from plus five to plus two: three electrons. Choice B leaves a charge of minus two on the left.',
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
            ['atoms', '→', 'O with H₂O', '→', 'H with H⁺', '→', 'e⁻'],
            ['e⁻', '→', 'more positive side'],
            ['number of e⁻', '=', { text: 'change in ox. no.', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Balance the atoms other than oxygen and hydrogen, then oxygen with water, hydrogen with hydrogen ions, and charge with electrons.', show: ['step', 'recap.0'] },
        { say: 'Electrons go on the more positive side: on the left for a reduction, and on the right for an oxidation.', show: 'recap.1' },
        { say: 'Their number equals the change in oxidation number.', caption: 'Their number equals the change in oxidation number.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the breath tester',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the breath tester', md: 'Six steps balance it.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['steps in order', '→', { text: 'balanced half', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the breath tester. Water balances the oxygen, hydrogen ions balance the hydrogen, and electrons balance the charge.', show: ['end', 'ans.0'] },
        { say: 'Done in that order, even a colourful change like this one balances every time. In part two, you will balance dye-chromate, and an oxidation. See you there!' },
      ],
    },
  ],
};

export default video;
