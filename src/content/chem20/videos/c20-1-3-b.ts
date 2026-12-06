import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';

const video: Explainer = {
  id: 'c20-1-3-b',
  lessonId: 'c20-1-3',
  title: 'Molecular Compounds and Acids, Part 2: Naming with Prefixes',
  style: 'paper',
  thumbnailTitle: 'Naming with Prefixes',
  thumbnail: false,
  summary:
    'Two non-metals can join in several ways, so a molecular compound’s name counts its atoms with prefixes: mono 1, di 2, tri 3, tetra 4, penta 5, hexa 6, hepta 7, octa 8, nona 9, deca 10. The first element never takes mono, the second ends in -ide and always has a prefix, and mono + oxide = monoxide: CO is carbon monoxide, CO2 carbon dioxide and N2O4 dinitrogen tetraoxide. Ionic compounds never take prefixes.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Naming molecular compounds', md: 'NO, NO₂, N₂O and N₂O₄.', question: 'How can four compounds of the same two elements get different names?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['NO', '·', 'NO₂', '·', 'N₂O', '·', 'N₂O₄']] },
      ],
      lines: [
        { say: 'Nitrogen and oxygen alone make at least four different compounds.', show: 'hook' },
        { say: 'A name like nitrogen oxide cannot tell them apart.', show: 'x' },
        { say: 'So how can four compounds of the same two elements get four different names?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to name molecular compounds with prefixes that count their atoms.' },
      ],
    },
    {
      chapter: 'Two nitrogen oxides',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'two nitrogen oxides' }, reaction('no', { from: [{ t: 'NO2', n: 2, label: 'nitrogen dioxide' }], to: [{ t: 'N2O4', label: 'dinitrogen tetroxide' }], counts: true, foot: { after: 'di = 2, tetra = 4' } })],
      lines: [
        { say: 'Here are two molecules of nitrogen dioxide: one nitrogen atom and two oxygen atoms each.', show: ['step', 'no'] },
        { say: 'Watch them pair up into one bigger molecule, with two nitrogen atoms and four oxygen atoms.', play: 'no.go' },
        { say: 'Its name counts them: di for two nitrogens and tetra for four oxygens, so it is dinitrogen tetroxide. In molecular compounds, prefixes tell you how many of each atom there are.' },
      ],
    },
    {
      chapter: 'Prefixes count atoms',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'prefixes count atoms' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{NO} \\qquad \\ce{NO2} \\qquad \\ce{N2O} \\qquad \\ce{N2O4}'] },
        {
          kind: 'table',
          id: 't',
          head: ['Prefix', 'Atoms', 'Prefix', 'Atoms'],
          rows: [
            ['mono', '1', 'hexa', '6'],
            ['di', '2', 'hepta', '7'],
            ['tri', '3', 'octa', '8'],
            ['tetra', '4', 'nona', '9'],
            ['penta', '5', 'deca', '10'],
          ],
        },
      ],
      lines: [
        { say: 'Ion charges fix the formula of an ionic compound, so its name does not need to count atoms. Non-metals are different: the same two elements can often join in several ways. Nitrogen and oxygen make all four of these.', show: ['step', 'm'] },
        { say: 'So a molecular compound’s name counts its atoms with a prefix, a word part placed in front of an element’s name.' },
        { say: 'Mono means one, dye two, tri three, tetra four, penta five, hexa six, hepta seven, octa eight, nona nine, and deca ten.', caption: 'Mono means one, di two, tri three, tetra four, penta five, hexa six, hepta seven, octa eight, nona nine, and deca ten.', show: 't' },
      ],
    },
    {
      chapter: 'Three rules',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'three rules' },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            'The first element takes a prefix only for two or more atoms: **never** "mono".',
            'The second element ends in **-ide**, always with a prefix, even "mono".',
            '"Mono" + "oxide" merge: **monoxide**.',
          ],
        },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CO}\\text{: carbon monoxide} \\qquad \\ce{CO2}\\text{: carbon dioxide}', '\\ce{N2O4}\\text{: dinitrogen tetraoxide}'] },
      ],
      lines: [
        { say: 'To name a compound of two non-metals, take the elements in the order the formula gives them. Name the first element, with a prefix only for two or more atoms. The first element never takes mono.', show: ['step', 'b.0'], focus: 'b.0' },
        { say: 'Name the second element with its ending changed, as in oxide, chloride or sulfide, and always give it a prefix, even mono.', show: 'b.1', focus: 'b.1' },
        { say: 'When mono meets oxide, they merge into monoxide.', show: 'b.2', focus: 'b.2' },
        { say: 'So C O, with one carbon and one oxygen atom, is carbon monoxide. C O two is carbon dioxide.', caption: 'So CO, with one carbon and one oxygen atom, is carbon monoxide. CO₂ is carbon dioxide.', show: 'm.0', focus: 'm.0' },
        { say: 'And N two O four has two nitrogen atoms and four oxygen atoms: dye-nitrogen tetraoxide.', caption: 'And N₂O₄ has two nitrogen atoms and four oxygen atoms: dinitrogen tetraoxide.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'More examples',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'more examples' },
        {
          kind: 'table',
          id: 't',
          head: ['Formula', 'Name', 'Formula', 'Name'],
          rows: [
            ['$\\ce{NO2}$', 'nitrogen dioxide', '$\\ce{PCl3}$', 'phosphorus trichloride'],
            ['$\\ce{N2O}$', 'dinitrogen monoxide', '$\\ce{PCl5}$', 'phosphorus pentachloride'],
            ['$\\ce{SO3}$', 'sulfur trioxide', '$\\ce{SF6}$', 'sulfur hexafluoride'],
            ['$\\ce{OF2}$', 'oxygen difluoride', '$\\ce{Cl2O7}$', 'dichlorine heptaoxide'],
          ],
        },
        { kind: 'callout', id: 'note', tone: 'tip', title: 'Shortened spellings', md: 'Gradileo writes the prefixes in full before "oxide": dinitrogen tetraoxide. Many books drop the last vowel: dinitrogen tetr**o**xide. Both are accepted.' },
      ],
      lines: [
        { say: 'Here are some more. Phosphorus trichloride and phosphorus pentachloride show why the prefix matters: three chlorine atoms, or five.', show: ['step', 't'], focus: ['t.0', 't.1'] },
        { say: 'Sulfur hexafluoride has six fluorine atoms, and dye-nitrogen monoxide has two nitrogen atoms and one oxygen atom.', caption: 'Sulfur hexafluoride has six fluorine atoms, and dinitrogen monoxide has two nitrogen atoms and one oxygen atom.', focus: ['t.1', 't.2'] },
        { say: 'Here, the prefixes are written in full before oxide. Many books drop the prefix’s last vowel instead, as in dye-nitrogen tetroxide. Both spellings are accepted.', caption: 'Here, the prefixes are written in full before oxide. Many books drop the prefix’s last vowel instead, as in dinitrogen tetroxide. Both spellings are accepted.', show: 'note', focus: 't' },
      ],
    },
    {
      chapter: 'Molecular names only',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'molecular names only' }, { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Prefixes belong to molecular compounds only', md: '"Monocarbon monoxide" is wrong: the first element never takes "mono". And ionic compounds never take prefixes: $\\ce{MgCl2}$ is magnesium chloride. A metal (or ammonium) means ionic naming; non-metals only means prefixes.' }],
      lines: [
        { say: 'Two mistakes to avoid. Monocarbon monoxide is wrong, because the first element never takes mono.', show: ['step', 'oops'] },
        { say: 'And ionic compounds never take prefixes. M G C L two is magnesium chloride, not magnesium dye-chloride.', caption: 'And ionic compounds never take prefixes. MgCl₂ is magnesium chloride, not magnesium dichloride.' },
        { say: 'So check first. A metal, or ammonium, means ionic naming. Non-metals only means prefixes.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Name the molecular compound $\\ce{Cl2O7}$.',
          choices: ['chlorine heptaoxide', 'dichlorine oxide', 'dichlorine heptaoxide', 'heptaoxygen dichloride'],
          answer: 2,
          working: 'Two chlorine atoms: dichlorine. Seven oxygen atoms: heptaoxide.',
        },
      ],
      lines: [
        { say: 'Your turn. Name the molecular compound C L two O seven. Pause the video and try it.', caption: 'Your turn. Name the molecular compound Cl₂O₇. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, dye-chlorine heptaoxide. Two chlorine atoms make dye-chlorine, and seven oxygen atoms make heptaoxide. Choice A leaves out the prefix on the first element, which is needed for two or more atoms.', caption: 'The answer is C, dichlorine heptaoxide. Two chlorine atoms make dichlorine, and seven oxygen atoms make heptaoxide. Choice A leaves out the prefix on the first element, which is needed for two or more atoms.', show: 'q.answer' },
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
            ['prefixes', '→', 'count atoms'],
            ['first', '→', 'no mono', '·', 'second', '→', '-ide + prefix'],
            ['mono + oxide', '→', 'monoxide'],
            ['prefixes', '→', { text: 'molecular only', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a molecular compound, prefixes count the atoms of each element.', show: ['step', 'recap.0'] },
        { say: 'The first element never takes mono, and the second element changes its ending and always takes a prefix.', show: 'recap.1' },
        { say: 'Mono and oxide merge into monoxide.', show: 'recap.2' },
        { say: 'And prefixes are for molecular compounds only.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the four oxides',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the four oxides', md: 'Prefixes count every atom.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['NO₂', '→', 'nitrogen dioxide', '·', 'N₂O₄', '→', { text: 'dinitrogen tetroxide', on: true }]] },
      ],
      lines: [
        { say: 'Now back to our four compounds. N O is nitrogen monoxide and N O two is nitrogen dioxide.', show: ['end', 'ans.0'] },
        { say: 'N two O is dinitrogen monoxide, and N two O four is dinitrogen tetroxide. The prefixes count the atoms of each element. In part three, you will turn names back into formulas, and meet compounds known by common names. See you there!' },
      ],
    },
  ],
};

export default video;
