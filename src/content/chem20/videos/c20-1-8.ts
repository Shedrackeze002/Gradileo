import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { link, pointer, water } from './lib/c20-1b-figures.ts';
import { boilingWater } from './lib/c20-particles.ts';

// Three water molecules: covalent bonds inside each, and dashed attractions between them.
const between = figure('m', [
  link({ id: 'f1', from: 'w1-H1', to: 'w2-O' }),
  link({ id: 'f2', from: 'w1-H2', to: 'w3-O' }),
  water({ name: 'w1', at: [0, 1.2], group: 'mol' }),
  water({ name: 'w2', at: [-2.1, -1.5], turn: -40, group: 'mol' }),
  water({ name: 'w3', at: [2.1, -1.5], turn: 40, group: 'mol' }),
  pointer({ id: 'intra', from: [-0.6, 0.8], to: [-2.3, 2.3], tex: '\\begin{gathered}\\text{covalent bond}\\\\ \\text{(intramolecular)}\\end{gathered}', place: 'above' }),
  pointer({ id: 'inter', from: [1.55, -0.6], to: [2.6, 1.3], tex: '\\begin{gathered}\\text{intermolecular}\\\\ \\text{force}\\end{gathered}', place: 'above', tone: 'good' }),
]);

// Water boiling, simulated: the molecules fly apart from one another, but each stays whole.
const steam = boilingWater('bw', 420);

const video: Explainer = {
  id: 'c20-1-8',
  lessonId: 'c20-1-8',
  title: 'Intermolecular Forces, Part 1: Forces Between Molecules',
  style: 'paper',
  thumbnailTitle: 'Forces Between Molecules',
  thumbnail: 'm',
  summary:
    'Intramolecular bonds are the covalent bonds inside a molecule; intermolecular forces are the much weaker attractions between molecules. Boiling overcomes only the intermolecular forces, so steam is still made of whole H2O molecules, and the stronger the forces, the higher the boiling point.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Intermolecular forces', md: 'Methane boils at −162 °C. Water boils at 100 °C.', question: 'Why, when they are the same size?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['CH₄', '→', '−162 °C', '·', 'H₂O', '→', '100 °C']] },
      ],
      lines: [
        { say: 'At room temperature, methane is a gas. It boils at about minus one hundred and sixty-two degrees Celsius.', show: 'hook' },
        { say: 'Water is a liquid that boils at one hundred degrees.', show: 'x' },
        { say: 'Yet the two molecules are about the same size, each with ten electrons. Why such a difference?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the difference between bonds inside molecules and forces between them, and what boiling overcomes.' },
      ],
    },
    {
      chapter: 'Inside and between',
      layout: 'split',
      leftWidth: 580,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'inside and between' }, between],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['**Intramolecular** bonds: the covalent bonds that hold the atoms together *inside* each molecule.', '**Intermolecular forces**: attractions that act *between* neighbouring molecules.'],
        },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Intermolecular force', md: 'An attraction between neighbouring molecules, much weaker than the covalent bonds inside them.' },
      ],
      lines: [
        { say: 'Two different kinds of attraction hold a molecular substance together.', show: ['step', 'm.w1-mol', 'm.w2-mol', 'm.w3-mol'] },
        { say: 'Intramolecular bonds are the covalent bonds that hold the atoms together inside each molecule.', show: ['m.intra', 'b.0'], focus: ['m.intra', 'b.0'] },
        { say: 'Intermolecular forces are attractions that act between neighbouring molecules.', show: ['m.f1', 'm.f2', 'm.inter', 'b.1'], focus: ['m.f1', 'm.f2', 'b.1'] },
        { say: 'An intermolecular force is much weaker than the covalent bonds inside the molecules.', show: 'def' },
      ],
    },
    {
      chapter: 'What boiling overcomes',
      layout: 'split',
      leftWidth: 580,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'what boiling overcomes' }, steam],
      right: [
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Boiling does not break molecules apart', md: 'When water boils, its molecules do **not** split into hydrogen and oxygen. Only the attractions *between* the molecules are overcome.' },
      ],
      lines: [
        { say: 'When water boils, its molecules move apart from one another, but each molecule stays whole. Steam is still made of H two O molecules.', caption: 'When water boils, its molecules move apart from one another, but each molecule stays whole. Steam is still made of H₂O molecules.', show: ['step', 'bw', 'bw.labels', 'bw.thermo'], play: 'bw.boil' },
        { say: 'Boiling overcomes only the intermolecular forces. Breaking all the oxygen–hydrogen bonds in some water would take more than twenty times as much energy as boiling it.' },
        { say: 'So when water boils, its molecules do not split into hydrogen and oxygen. Only the attractions between the molecules are overcome. The bonds inside them stay as they were.', show: 'oops' },
      ],
    },
    {
      chapter: 'Boiling point',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'boiling point' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Boiling point', md: 'The temperature at which bubbles of a liquid’s gas form throughout the liquid. **Stronger** intermolecular forces mean a **higher** boiling point.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{CH4}\\text{: about } {-162}\\ ^\\circ\\text{C} \\qquad \\ce{H2O}\\text{: } 100\\ ^\\circ\\text{C}'] },
        { kind: 'text', id: 'note', size: 'md', align: 'center', md: 'Boiling points in this lesson are for normal air pressure.' },
      ],
      lines: [
        { say: 'The boiling point of a liquid is the temperature at which bubbles of its gas form throughout the liquid.', show: ['step', 'def'] },
        { say: 'The stronger the intermolecular forces, the more energy the molecules need to escape from one another, so the higher the boiling point.' },
        { say: 'So the forces between water molecules must be much stronger than those between methane molecules. The boiling points in this lesson are all for normal air pressure.', show: ['m', 'note'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'When liquid bromine, $\\ce{Br2}$, boils, what is overcome?',
          choices: ['The covalent bonds inside the $\\ce{Br2}$ molecules', 'Both the bonds inside the molecules and the forces between them', 'The ionic bonds between bromide ions', 'The intermolecular forces between $\\ce{Br2}$ molecules'],
          answer: 3,
          working: 'Boiling moves the molecules apart, but each $\\ce{Br2}$ molecule stays whole: bromine gas is still made of $\\ce{Br2}$ molecules. Only the intermolecular forces are overcome.',
        },
      ],
      lines: [
        { say: 'Your turn. When liquid bromine boils, what is overcome? Pause the video and try it.', caption: 'Your turn. When liquid bromine, Br₂, boils, what is overcome? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D: the intermolecular forces between the bromine molecules. The molecules move apart, but each one stays whole. Choice A, breaking the bonds inside the molecules, is the common mistake.', show: 'q.answer' },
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
            ['intramolecular', '→', 'inside', '·', 'intermolecular', '→', 'between, weaker'],
            ['boiling', '→', 'only between', '·', 'molecules stay whole'],
            ['stronger forces', '→', { text: 'higher boiling point', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Intramolecular bonds hold the atoms together inside a molecule. Intermolecular forces act between molecules, and are much weaker.', show: ['step', 'recap.0'] },
        { say: 'Boiling overcomes only the intermolecular forces, so the molecules stay whole.', show: 'recap.1' },
        { say: 'And the stronger the forces, the higher the boiling point.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the two molecules',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two molecules', md: 'Water’s molecules hold each other more strongly.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['water', '→', { text: 'stronger forces between molecules', on: true }]] },
      ],
      lines: [
        { say: 'Now back to methane and water. Boiling does not break any molecule apart. It only pulls whole molecules away from each other.', show: ['end', 'ans.0'] },
        { say: 'Water boils so much higher because its molecules attract each other much more strongly. Over the next parts, you will see exactly which forces do that. In part two, you will meet the first two of these forces. See you there!' },
      ],
    },
  ],
};

export default video;
