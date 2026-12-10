import type { Explainer } from '@/video/script.ts';
import { oxideInWater } from './lib/cx-molecules.ts';

const video: Explainer = {
  id: 'cx-11-1',
  lessonId: 'cx-11-1',
  title: 'Period 3 Elements and Their Oxides',
  style: 'paper',
  thumbnail: false,
  summary:
    'Sodium reacts vigorously with cold water and magnesium only slowly, though magnesium burns in steam. The oxides of sodium, magnesium and aluminium are ionic, silicon dioxide is giant covalent, and the phosphorus and sulfur oxides are simple molecules. Ionic oxides are basic, the simple covalent oxides form acids, silicon dioxide is acidic, and aluminium oxide is amphoteric, reacting with both acids and bases.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Period 3 oxides', md: 'From a basic oxide to an acidic one.', question: 'What changes across the period?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Na₂O', '→', 'basic', '·', '…', '·', 'SO₃', '→', 'acidic']] },
      ],
      lines: [
        { say: 'Across Period three, the elements change from a soft metal to a yellow non-metal.', show: 'hook' },
        { say: 'Their oxides change too, from strongly basic to strongly acidic.', show: 'x' },
        { say: 'What causes that change?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will link the Period three oxides to their structure and bonding.' },
      ],
    },
    {
      chapter: 'With water and oxygen',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'with water and oxygen' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{2Na + 2H2O -> 2NaOH + H2}', '\\ce{Mg + H2O(g) -> MgO + H2}'] }],
      lines: [
        { say: 'Sodium reacts vigorously with cold water, giving a strongly alkaline solution.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Magnesium reacts only very slowly with cold water, but burns in steam with a bright white light, giving its oxide.', show: 'm.1', focus: 'm.1' },
        { say: 'In oxygen, sodium burns with a yellow-orange flame, magnesium and aluminium with white flames, and sulfur with a blue flame.' },
      ],
    },
    {
      chapter: 'Structure and pH',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'structure and pH' }, { kind: 'table', id: 't', head: ['Oxide', 'Structure', 'With water'], rows: [['$\\ce{Na2O}$, $\\ce{MgO}$', 'ionic', 'alkaline: pH 14 and 9'], ['$\\ce{Al2O3}$, $\\ce{SiO2}$', 'ionic; giant covalent', 'insoluble: pH 7'], ['$\\ce{P4O10}$, $\\ce{SO2}$, $\\ce{SO3}$', 'simple molecular', 'acidic: pH 0 to 3']] }],
      lines: [
        { say: 'Sodium and magnesium oxides are ionic. Their oxide ions react with water to make hydroxide ions, so they are basic.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Aluminium oxide and silicon dioxide do not dissolve, so the water stays neutral.', show: 't.1', focus: 't.1' },
        { say: 'The phosphorus and sulfur oxides are simple molecules. They react with water to make acids, such as phosphoric and sulfuric acid.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'An ionic oxide in water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'an ionic oxide in water' }, oxideInWater('ox')],
      lines: [
        { say: 'Here is why sodium oxide gives an alkaline solution. Its oxide ion meets a water molecule.', show: ['step', 'ox'] },
        { say: 'The oxide ion takes a hydrogen ion from the water, and both become hydroxide ions. So the solution is alkaline.', play: 'ox.go' },
      ],
    },
    {
      chapter: 'Amphoteric aluminium oxide',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'amphoteric aluminium oxide' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{Al2O3 + 6HCl -> 2AlCl3 + 3H2O}', '\\ce{Al2O3 + 2NaOH + 3H2O -> 2NaAl(OH)4}'] }],
      lines: [
        { say: 'Aluminium oxide is amphoteric. It reacts with acids, like a base.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'And it reacts with sodium hydroxide, like an acid, forming the aluminate ion.', show: 'm.1', focus: 'm.1' },
        { say: 'Silicon dioxide is insoluble, but it is still acidic: it reacts with hot, concentrated sodium hydroxide.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Insoluble is not neutral', md: '$\\ce{SiO2}$ and $\\ce{Al2O3}$ give pH 7 only because they do not dissolve. Their reactions show their real character.' }],
      lines: [{ say: 'A common mistake is to call silicon dioxide and aluminium oxide neutral. They give pH seven only because they do not dissolve.', caption: 'A common mistake is to call silicon dioxide and aluminium oxide neutral. They give pH 7 only because they do not dissolve.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which Period 3 oxide reacts with both hydrochloric acid and sodium hydroxide?',
          choices: ['Magnesium oxide', 'Aluminium oxide', 'Sulfur dioxide', 'Sodium oxide'],
          answer: 1,
          working: 'Aluminium oxide is **amphoteric**: it acts as a base with acids and as an acid with bases.',
        },
      ],
      lines: [
        { say: 'Your turn. Which Period three oxide reacts with both hydrochloric acid and sodium hydroxide? Pause the video and try it.', caption: 'Your turn. Which Period 3 oxide reacts with both hydrochloric acid and sodium hydroxide? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, aluminium oxide. It is amphoteric.', show: 'q.answer' },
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
            ['Na', '→', 'water', '·', 'Mg', '→', 'steam'],
            ['ionic oxides', '→', 'basic'],
            ['covalent oxides', '→', 'acids', '·', 'SiO₂ acidic'],
            ['Al₂O₃', '→', { text: 'amphoteric', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Sodium reacts vigorously with water, and magnesium burns in steam.', show: ['step', 'recap.0'] },
        { say: 'The ionic oxides are basic.', show: 'recap.1' },
        { say: 'The simple covalent oxides form acids, and silicon dioxide is acidic too.', show: 'recap.2' },
        { say: 'And aluminium oxide is amphoteric, reacting with both acids and bases.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the period',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the period', md: 'Bonding sets the behaviour.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['ionic', '→', 'basic', '·', 'covalent', '→', { text: 'acidic', on: true }]] },
      ],
      lines: [
        { say: 'Now back to Period three. On the left, ionic oxides release oxide ions that make water basic.', show: ['end', 'ans.0'] },
        { say: 'On the right, covalent oxides react with water to make acids, and aluminium oxide sits in between.' },
      ],
    },
  ],
};

export default video;
