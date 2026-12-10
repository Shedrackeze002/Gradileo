import type { Explainer, ParticlesEl } from '@/video/script.ts';
import { ATOM } from '@/video/reactions.ts';

// Carbon monoxide and carbon dioxide as gases, side by side, so the molecules can be counted as
// they fly: one oxygen atom on each carbon, or two. The atoms carry their masses and attract only
// weakly, so the molecules stay a gas and do not chain together.
const C = { ...ATOM.C, mass: 12, bond: 0.03 };
const O = { ...ATOM.O, mass: 16, size: 0.9, bond: 0.03 };
const gases: ParticlesEl = {
  kind: 'particles',
  id: 'g',
  boxes: [
    { id: 'mo', state: 'gas', width: 8, height: 9, temp: 2.4, kinds: [C, O], molecules: [{ atoms: [0, 1], n: 6 }], label: 'carbon monoxide, CO' },
    { id: 'di', state: 'gas', width: 8, height: 9, temp: 2.4, kinds: [C, O], molecules: [{ atoms: [0, 1, 1], n: 4 }], label: 'carbon dioxide, CO₂' },
  ],
  clips: {},
  seed: 8,
  height: 440,
};

const video: Explainer = {
  id: 'c10-3-3-d',
  lessonId: 'c10-3-3',
  title: 'Covalent Bonds and Molecular Names, Part 4: Naming Molecular Compounds',
  style: 'paper',
  thumbnailTitle: 'Naming Molecular Compounds',
  thumbnail: 'g',
  summary:
    'Two non-metals can join in more than one way, so the name of a molecular compound counts its atoms with prefixes: mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6. The first element never takes mono, the second ends in -ide and always has a prefix, and mono + oxide = monoxide: CO is carbon monoxide and N2O4 dinitrogen tetraoxide. Prefixes turn back into subscripts: nitrogen trifluoride is NF3.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Naming molecular compounds', md: 'CO and CO₂ are both carbon and oxygen.', question: 'How does the name tell them apart?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['CO', '·', 'CO₂']] },
      ],
      lines: [
        { say: 'Carbon and oxygen make two very different gases: carbon dioxide, which you breathe out, and carbon monoxide, which is poisonous.', show: 'hook' },
        { say: 'Both are made of only carbon and oxygen.', show: 'x' },
        { say: 'Ionic names never count atoms, but these names must. So how does the name tell them apart?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to name compounds of two non-metals, and turn a name back into a formula.' },
      ],
    },
    {
      chapter: 'One oxygen or two',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'one oxygen or two' }, gases],
      lines: [
        { say: 'Here are both gases, as their molecules fly around. Every molecule on the left has one carbon atom joined to one oxygen atom: carbon monoxide, C O.', caption: 'Here are both gases, as their molecules fly around. Every molecule on the left has one carbon atom joined to one oxygen atom: carbon monoxide, CO.', show: ['step', 'g', 'g.labels'], focus: 'g.mo' },
        { say: 'Every molecule on the right has one carbon atom and two oxygen atoms: carbon dioxide, C O two.', caption: 'Every molecule on the right has one carbon atom and two oxygen atoms: carbon dioxide, CO₂.', focus: 'g.di' },
        { say: 'Same two elements, different molecules. So the name has to count the atoms: mono for one oxygen, and di for two.' },
      ],
    },
    {
      chapter: 'Counting prefixes',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'counting prefixes' },
        { kind: 'text', id: 'why', size: 'md', align: 'center', md: 'Carbon and oxygen make both $\\ce{CO}$ and $\\ce{CO2}$, so the name of a molecular compound **counts its atoms** with a **prefix**.' },
        { kind: 'table', id: 't', head: ['Number of atoms', '1', '2', '3', '4', '5', '6'], rows: [['Prefix', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa']] },
      ],
      lines: [
        { say: 'Ion charges fix the formula of an ionic compound, so its name counts nothing. But two non-metals can often join in more than one way, so the name of a molecular compound counts its atoms with a prefix: a word part in front of the name of an element.', show: ['step', 'why'] },
        { say: 'Mono means one, dye means two, tri three, tetra four, penta five, and hexa six.', caption: 'Mono means one, di means two, tri three, tetra four, penta five, and hexa six.', show: 't' },
      ],
    },
    {
      chapter: 'Three rules',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'three rules' },
        {
          kind: 'bullets',
          id: 'r',
          items: [
            'Name the **first** element in full. Add a prefix only for two or more atoms: **never** “mono”.',
            'Name the **second** element with **-ide**, always with a prefix, even “mono”.',
            '“mono” + “oxide” = **monoxide**.',
          ],
        },
      ],
      right: [{ kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\ce{CO}\\text{: carbon monoxide}', '\\ce{CCl4}\\text{: carbon tetrachloride}', '\\ce{N2O4}\\text{: dinitrogen tetraoxide}'] }],
      lines: [
        { say: 'Take the elements in the order the formula gives them. Name the first element in full, with a prefix only for two or more atoms: the first element never takes mono.', show: ['step', 'r.0'] },
        { say: 'Give the second element the ending of oxide or chloride, and always a prefix, even mono. When mono meets oxide, the two vowels run together: monoxide.', show: ['r.1', 'r.2'] },
        { say: 'So C O is carbon monoxide: one carbon atom, just carbon, and one oxygen atom, monoxide.', caption: 'So CO is carbon monoxide: one carbon atom, just carbon, and one oxygen atom, monoxide.', show: 'm.0', focus: 'm.0' },
        { say: 'C C L four has four chlorine atoms: carbon tetrachloride.', caption: 'CCl₄ has four chlorine atoms: carbon tetrachloride.', show: 'm.1', focus: 'm.1' },
        { say: 'And N two O four has two nitrogen atoms and four oxygen atoms: dye-nitrogen tetraoxide.', caption: 'And N₂O₄ has two nitrogen atoms and four oxygen atoms: dinitrogen tetraoxide.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'More names',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'more names' },
        {
          kind: 'table',
          id: 't',
          head: ['Formula', 'Name', 'Formula', 'Name'],
          rows: [
            ['$\\ce{CO2}$', 'carbon dioxide', '$\\ce{PCl3}$', 'phosphorus trichloride'],
            ['$\\ce{SO2}$', 'sulfur dioxide', '$\\ce{PCl5}$', 'phosphorus pentachloride'],
            ['$\\ce{SO3}$', 'sulfur trioxide', '$\\ce{SF6}$', 'sulfur hexafluoride'],
            ['$\\ce{NO2}$', 'nitrogen dioxide', '$\\ce{N2O}$', 'dinitrogen monoxide'],
            ['$\\ce{SiCl4}$', 'silicon tetrachloride', '$\\ce{P2O5}$', 'diphosphorus pentaoxide'],
          ],
        },
        { kind: 'callout', id: 'note', tone: 'tip', title: 'Two spellings', md: 'Many books drop the last vowel of the prefix before “oxide”: tetroxide, pentoxide. Both spellings are accepted.' },
      ],
      lines: [
        { say: 'Here are some more. Phosphorus trichloride and phosphorus pentachloride show why the prefix matters: three chlorine atoms, or five.', show: ['step', 't'], focus: ['t.0', 't.1'] },
        { say: 'Sulfur hexafluoride has six fluorine atoms, and dye-nitrogen monoxide has two nitrogen atoms and one oxygen atom.', caption: 'Sulfur hexafluoride has six fluorine atoms, and dinitrogen monoxide has two nitrogen atoms and one oxygen atom.', focus: ['t.2', 't.3'] },
                { say: 'Many books drop the last vowel of the prefix before oxide, as in dye-nitrogen tetroxide. Both spellings are accepted.', caption: 'Many books drop the last vowel of the prefix before oxide, as in dinitrogen tetroxide. Both spellings are accepted.', show: 'note', focus: 't' },
      ],
    },
    {
      chapter: 'From a name to a formula',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'from a name to a formula' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{nitrogen trifluoride} \\;\\Rightarrow\\; \\ce{NF3}', '\\text{dinitrogen pentaoxide} \\;\\Rightarrow\\; \\ce{N2O5}'] },
        { kind: 'text', id: 'keep', size: 'md', align: 'center', md: 'No charges to cancel, and **never simplify**: the formula gives the atoms in one molecule.' },
      ],
      lines: [
        { show: 'step', say: 'To write a formula from a name, turn each prefix back into a subscript. No prefix on the first element means one atom, and a one is never written.' },
        { say: 'Nitrogen trifluoride: no prefix, so one nitrogen atom, and tri, so three fluorine atoms. N F three.', caption: 'Nitrogen trifluoride: no prefix, so one nitrogen atom, and tri, so three fluorine atoms. NF₃.', show: 'm.0', focus: 'm.0' },
        { say: 'Dye-nitrogen pentaoxide: dye, so two nitrogen atoms, and penta, so five oxygen atoms. N two O five.', caption: 'Dinitrogen pentaoxide: di, so two nitrogen atoms, and penta, so five oxygen atoms. N₂O₅.', show: 'm.1', focus: 'm.1' },
        { say: 'There are no charges to cancel, and you must not simplify. The formula gives the actual atoms in one molecule.', show: 'keep' },
      ],
    },
    {
      chapter: 'Check the elements first',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'check the elements first' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Prefixes are for non-metal compounds only', md: 'A metal with a non-metal is ionic: $\\ce{CaCl2}$ is calcium chloride. Non-metals only: $\\ce{SCl2}$ is sulfur dichloride. And $\\ce{CO}$ is carbon monoxide, not monocarbon monoxide.' },
      ],
      lines: [
        { say: 'Check the elements before you name anything. A metal with a non-metal is ionic, and takes no prefixes: C A C L two is calcium chloride.', caption: 'Check the elements before you name anything. A metal with a non-metal is ionic, and takes no prefixes: CaCl₂ is calcium chloride.', show: ['step', 'oops'] },
        { say: 'Non-metals only means prefixes: S C L two is sulfur dye-chloride. And never put mono on the first element: C O is carbon monoxide, not monocarbon monoxide.', caption: 'Non-metals only means prefixes: SCl₂ is sulfur dichloride. And never put mono on the first element: CO is carbon monoxide, not monocarbon monoxide.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Name the molecular compound $\\ce{N2O3}$.',
          choices: ['nitrogen trioxide', 'dinitrogen trioxide', 'nitrogen oxide', 'dinitrogen monoxide'],
          answer: 1,
          working: 'Two nitrogen atoms: “dinitrogen”. Three oxygen atoms: “trioxide”.',
        },
      ],
      lines: [
        { say: 'Your turn. Name the molecular compound N two O three. Pause the video and try it.', caption: 'Your turn. Name the molecular compound N₂O₃. Pause the video and try it.', show: 'q', wait: 6 },
                { say: 'The answer is B, dye-nitrogen trioxide: two nitrogen atoms and three oxygen atoms. Choice A leaves out the prefix on the first element, which is needed for two or more atoms.', caption: 'The answer is B, dinitrogen trioxide: two nitrogen atoms and three oxygen atoms. Choice A leaves out the prefix on the first element, which is needed for two or more atoms.', show: 'q.answer' },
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
            ['mono', '·', 'di', '·', 'tri', '·', 'tetra', '·', 'penta', '·', 'hexa'],
            ['first', '→', 'never mono', '·', 'second', '→', '-ide + prefix'],
            ['mono + oxide', '→', 'monoxide'],
            ['prefixes', '→', 'subscripts', '·', { text: 'no simplifying', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Prefixes count the atoms in a molecular compound, from mono for one up to hexa for six.', show: ['step', 'recap.0'] },
        { say: 'The first element never takes mono, and the second changes its ending and always has a prefix.', show: 'recap.1' },
        { say: 'Mono and oxide make monoxide.', show: 'recap.2' },
        { say: 'And prefixes turn back into subscripts, with no simplifying.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the two gases',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two gases', md: 'Prefixes count the atoms.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['CO', '→', 'carbon monoxide', '·', 'CO₂', '→', { text: 'carbon dioxide', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two gases. Both are molecular, so prefixes count the oxygen atoms.', show: ['end', 'ans.0'] },
        { say: 'One oxygen gives carbon monoxide, and two give carbon dioxide. The carbon never takes mono, so the name alone tells you which gas is the poisonous one. That completes this lesson. Next, you will see how bonding explains the properties of substances.' },
      ],
    },
  ],
};

export default video;
