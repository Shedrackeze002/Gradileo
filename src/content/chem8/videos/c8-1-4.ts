import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';

const video: Explainer = {
  id: 'c8-1-4',
  lessonId: 'c8-1-4',
  title: 'Chemical Formulas',
  style: 'paper',
  thumbnail: 'f',
  summary:
    'A chemical formula uses symbols for the elements and small numbers called subscripts for the number of atoms; no number means one. Each capital letter starts a new symbol. A subscript after a bracket multiplies everything inside it, and a number in front of a formula counts whole units.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Chemical formulas', md: 'Ca(OH)₂', question: 'How many atoms does this formula show?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Ca', '·', '(OH)', '·', '₂']] },
      ],
      lines: [
        { say: 'Chemists do not write two hydrogen atoms joined to one oxygen atom every time they mean water. They write H two O.', show: 'hook' },
        { say: 'Here is a harder one, calcium hydroxide, written C a, then O H in brackets, with a small two after the bracket.', show: 'x' },
        { say: 'Brackets make counting trickier. So how many atoms does this formula show?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to read a chemical formula, and count the atoms it shows, even with brackets.' },
      ],
    },
    {
      chapter: 'Atoms joining, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'atoms joining, up close' }, reaction('fj', { from: [{ t: 'C' }, { t: 'O', n: 3, label: '3 O' }, { t: 'H', n: 2, label: '2 H' }], to: [{ t: 'CO2' }, { t: 'H2O' }], counts: true })],
      lines: [
        { say: 'Here are some loose atoms: one carbon atom, three oxygen atoms and two hydrogen atoms.', show: ['step', 'fj'] },
        { say: 'Watch them join up. One carbon and two oxygens make a molecule of carbon dioxide, C O two. One oxygen and two hydrogens make a molecule of water, H two O.', caption: 'Watch them join up. One carbon and two oxygens make a molecule of carbon dioxide, CO₂. One oxygen and two hydrogens make a molecule of water, H₂O.', play: 'fj.go' },
        { say: 'A formula says which atoms are in one molecule, and the small number after a symbol says how many of that atom there are.' },
      ],
    },
    {
      chapter: 'What a formula tells you',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'what a formula tells you' },
        { kind: 'math', id: 'f', size: 'lg', lines: ['\\ce{H2O}: \\ 2\\ \\text{hydrogen}, \\ 1\\ \\text{oxygen}', '\\ce{CaCO3}: \\ \\text{Ca, C, O}'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'The number belongs to the symbol before it', md: 'In $\\ce{CO2}$ there is one carbon atom and two oxygen atoms.' },
      ],
      lines: [
        { say: 'A chemical formula shows the elements in a substance, using their symbols. Small numbers written after a symbol, called subscripts, show how many atoms of that element there are. No number means one atom.', show: ['step', 'f.0'], focus: 'f.0' },
        { say: 'So H two O has two hydrogen atoms and one oxygen atom.' },
        { say: 'To find the elements, read the symbols, remembering that each capital letter starts a new one. In calcium carbonate, C a C O three, the symbols are C a, C and O: calcium, carbon and oxygen.', show: 'f.1', focus: 'f.1' },
        { say: 'Take care with what each number belongs to. In C O two, the two belongs to the oxygen, not the carbon: there is one carbon atom and two oxygen atoms.', show: 'oops' },
      ],
    },
    {
      chapter: 'Counting atoms',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'counting atoms' },
        { kind: 'math', id: 'c', size: 'lg', lines: ['\\ce{C6H12O6}: \\ 6 + 12 + 6 = 24', '\\ce{Mg(NO3)2}: \\ 3 \\times 2 = 6\\ \\text{oxygen}', '\\ce{3H2O}: \\ 3 \\times 2 = 6\\ \\text{hydrogen}'] },
      ],
      lines: [
        { say: 'Glucose is C six H twelve O six. That shows six carbon atoms, twelve hydrogen atoms and six oxygen atoms, so twenty-four atoms altogether.', show: ['step', 'c.0'], focus: 'c.0' },
        { say: 'A subscript after a bracket multiplies everything inside it. In magnesium nitrate, there are three oxygen atoms inside the bracket, and the two after the bracket doubles them, so three times two gives six oxygen atoms.', show: 'c.1', focus: 'c.1' },
        { say: 'A big number in front of a formula counts whole units. Three H two O means three water molecules, so there are three times two, or six, hydrogen atoms.', show: 'c.2', focus: 'c.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How many hydrogen atoms does the formula $\\ce{Ca(OH)2}$ show?',
          choices: ['1', '3', '4', '2'],
          answer: 3,
          working: 'There is 1 hydrogen atom inside the bracket, and the 2 after the bracket doubles it: 1 × 2 = 2.',
        },
      ],
      lines: [
        { say: 'Your turn. How many hydrogen atoms does the formula of calcium hydroxide show? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, two. There is one hydrogen atom inside the bracket, and the two after the bracket doubles everything inside it.', show: 'q.answer' },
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
            ['symbols', '+', 'subscripts'],
            ['no number', '=', 'one atom', '·', 'capital', '→', 'new symbol'],
            ['(OH)₂', '→', { text: 'double everything inside', on: true }],
            ['2H₂O', '→', 'two whole units'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A formula uses symbols for the elements and subscripts for the number of atoms.', show: ['step', 'recap.0'] },
        { say: 'No number means one atom, and each capital letter starts a new symbol.', show: 'recap.1' },
        { say: 'A subscript after a bracket multiplies everything inside the bracket.', show: 'recap.2' },
        { say: 'And a number in front of a formula counts whole units.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the formula',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the formula', md: 'The 2 after the bracket doubles O and H.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Ca 1', '+', 'O 2', '+', 'H 2', '=', { text: '5 atoms', on: true }]] },
      ],
      lines: [
        { say: 'Now back to calcium hydroxide. There is one calcium atom, because no number means one.', show: ['end', 'ans.0'] },
        { say: 'The two after the bracket doubles everything inside, so there are two oxygen atoms and two hydrogen atoms. That makes five atoms in all. Next, you will see how the elements are organized in the periodic table.' },
      ],
    },
  ],
};

export default video;
