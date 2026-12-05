import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';

const video: Explainer = {
  id: 'c9-2-3',
  lessonId: 'c9-2-3',
  title: 'Naming Compounds',
  style: 'paper',
  thumbnail: 'prefix',
  summary:
    'Ionic compounds are named with the positive ion first, then the negative ion, ending in -ide for a single element or keeping a polyatomic ion’s name, with no number prefixes. Covalent compounds use prefixes (mono, di, tri, tetra, penta) to count atoms, and the second element ends in -ide.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Naming compounds', md: 'CO and CO₂.', question: 'How can a name tell them apart?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['CO', '·', 'CO₂']] },
      ],
      lines: [
        { say: 'Every compound has a name that tells a chemist what is in it.', show: 'hook' },
        { say: 'C O is a deadly gas from faulty heaters, and C O two is the gas we breathe out.', show: 'x' },
        { say: 'Both are carbon and oxygen. So how can a name tell them apart?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the few simple rules that name thousands of ionic and covalent compounds.' },
      ],
    },
    {
      chapter: 'Sodium meets chlorine',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'sodium meets chlorine' }, reaction('nc', { from: [{ t: 'Na', n: 2 }, { t: 'Cl2' }], to: [{ t: 'NaCl', n: 2 }], counts: true })],
      lines: [
        { say: 'Here are two sodium atoms and one chlorine molecule.', show: ['step', 'nc'] },
        { say: 'Watch them react. Each sodium atom gives an electron to a chlorine atom, and they end up as sodium ions and chloride ions, held together as sodium chloride.', play: 'nc.go' },
        { say: 'Notice the name: the metal comes first and keeps its name, and chlorine becomes chloride.' },
      ],
    },
    {
      chapter: 'Naming ionic compounds',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'naming ionic compounds' },
        {
          kind: 'table',
          id: 'ionic',
          head: ['Formula', 'Name'],
          rows: [
            ['$\\ce{NaCl}$', 'sodium chloride'],
            ['$\\ce{K2S}$', 'potassium sulfide'],
            ['$\\ce{CaCO3}$', 'calcium carbonate'],
            ['$\\ce{CaCl2}$', 'calcium chloride, not "dichloride"'],
          ],
        },
        { kind: 'callout', id: 'ide', tone: 'mistake', title: '-ide or -ate?', md: '**-ide**: just the element (sulfide, $\\text{S}^{2-}$). **-ate**: the element with oxygen (sulfate, $\\ce{SO4^2-}$).' },
      ],
      lines: [
        { say: 'To name an ionic compound, name the positive ion first, usually the metal, unchanged. Then name the negative ion.', show: ['step', 'ionic'] },
        { say: 'A single non-metal ion ends in i d e. So N a C l is sodium chloride, and K two S is potassium sulfide.', show: ['ionic.0', 'ionic.1'], focus: 'ionic.1' },
        { say: 'A polyatomic ion keeps its own name, so C a C O three is calcium carbonate.', show: 'ionic.2', focus: 'ionic.2' },
        { say: 'The numbers in an ionic formula are not spoken in the name. C a C l two is just calcium chloride.', show: 'ionic.3', focus: 'ionic.3' },
        { say: 'Watch the ending. I d e means just the element: sulfide is sulfur alone. A t e means the element with oxygen: sulfate contains sulfur and oxygen.', show: 'ide' },
      ],
    },
    {
      chapter: 'Naming covalent compounds',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'naming covalent compounds' },
        {
          kind: 'table',
          id: 'prefix',
          head: ['Number', '1', '2', '3', '4', '5'],
          rows: [['Prefix', 'mono', 'di', 'tri', 'tetra', 'penta']],
        },
        {
          kind: 'table',
          id: 'cov',
          head: ['Formula', 'Name'],
          rows: [
            ['$\\ce{CO}$', 'carbon monoxide'],
            ['$\\ce{CO2}$', 'carbon dioxide'],
            ['$\\ce{PCl5}$', 'phosphorus pentachloride'],
          ],
        },
      ],
      lines: [
        { say: 'Two non-metals can join in more than one ratio. Carbon and oxygen make both C O and C O two. So covalent names use prefixes to count the atoms: mono, di, tri, tetra and penta mean one to five.', show: ['step', 'prefix'] },
        { say: 'The second element always takes a prefix and ends in i d e. C O is carbon monoxide, and C O two is carbon dioxide.', show: ['cov', 'cov.0', 'cov.1'], focus: 'cov.1' },
        { say: 'The first element takes a prefix only if there is more than one atom of it. So P C l five is phosphorus pentachloride, with no mono in front.', show: 'cov.2', focus: 'cov.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What is the formula of dinitrogen monoxide?',
          choices: ['$\\ce{N2O}$', '$\\ce{NO2}$', '$\\ce{N2O2}$', '$\\ce{NO}$'],
          answer: 0,
          working: '"Di" means 2 nitrogen atoms and "mono" means 1 oxygen atom.',
        },
      ],
      lines: [
        { say: 'Your turn. What is the formula of dinitrogen monoxide? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. Di means two nitrogen atoms, and mono means one oxygen atom: N two O.', show: 'q.answer' },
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
            ['ionic', '→', 'positive ion first'],
            ['single non-metal', '→', '-ide', '·', 'polyatomic', '→', 'own name'],
            ['covalent', '→', 'prefixes', '·', 'second ends -ide'],
            ['first element', '→', { text: 'never mono', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In an ionic name, the positive ion comes first, then the negative ion.', show: ['step', 'recap.0'] },
        { say: 'A single non-metal ion ends in i d e, and a polyatomic ion keeps its own name.', show: 'recap.1' },
        { say: 'Covalent names use prefixes to count the atoms, and the second element ends in i d e.', show: 'recap.2' },
        { say: 'And the first element never takes mono.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the two gases',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two gases', md: 'Prefixes count the oxygen atoms.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['CO', '→', 'carbon monoxide', '·', 'CO₂', '→', { text: 'carbon dioxide', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two gases. They are covalent, so prefixes count the atoms.', show: ['end', 'ans.0'] },
        { say: 'One oxygen gives carbon monoxide, and two give carbon dioxide. The carbon never takes mono, so a single word tells a chemist which gas is the dangerous one. Next, you will work out how heavy a compound’s formula is.' },
      ],
    },
  ],
};

export default video;
