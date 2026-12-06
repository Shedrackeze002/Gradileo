import type { Explainer } from '@/video/script.ts';
import { precipitate } from '../../chem20/videos/lib/c20-particles.ts';

const video: Explainer = {
  id: 'cx-2-2',
  lessonId: 'cx-2-2',
  title: 'Identifying Ions: Flame Tests and Precipitates',
  style: 'paper',
  thumbnailTitle: 'Identifying Ions',
  thumbnail: false,
  summary:
    'Flame colours and the precipitates formed with sodium hydroxide solution identify metal ions. Carbonates fizz with acid, halides give white, cream or yellow precipitates with silver nitrate, and sulfates give a white precipitate with barium chloride. One test for each ion names an unknown compound.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Identifying ions', md: 'A white powder in a jar.', question: 'What is it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['white powder', '→', '?', '+', '?']] },
      ],
      lines: [
        { say: 'A white powder is found in an unlabelled jar.', show: 'hook' },
        { say: 'It could be table salt, washing soda, or something far less friendly.', show: 'x' },
        { say: 'How do you find out what it is without guessing?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will name both ions in a compound from quick colour tests.' },
      ],
    },
    {
      chapter: 'Flame tests',
      layout: 'split',
      left: [{ kind: 'step', id: 'step', n: 1, label: 'flame tests' },
        {
          kind: 'table',
          id: 't',
          head: ['Metal ion', 'Flame colour'],
          rows: [['Lithium', 'Crimson'], ['Sodium', 'Yellow'], ['Potassium', 'Lilac'], ['Calcium', 'Orange-red'], ['Copper', 'Green']],
        },
      ],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Flame test', md: 'A test that identifies some **metal ions** by the colour they give to a flame.' }],
      lines: [
        { say: 'A flame test identifies some metal ions by the colour they give to a flame. A clean wire loop is dipped into the compound, and held in a blue Bunsen flame.', show: ['step', 'def'] },
        { say: 'Lithium gives crimson, sodium yellow, and potassium lilac. Calcium gives orange-red, and copper gives green.', show: 't', focus: 't' },
        { say: 'The colour comes from the metal ion, so sodium chloride and sodium sulfate both give the same yellow flame.', focus: 't.1' },
      ],
    },
    {
      chapter: 'Precipitates with sodium hydroxide',
      layout: 'split',
      left: [{ kind: 'step', id: 'step', n: 2, label: 'precipitates with sodium hydroxide' },
        {
          kind: 'table',
          id: 't',
          head: ['Metal ion', 'Precipitate'],
          rows: [['Copper(II)', 'Blue'], ['Iron(II)', 'Green'], ['Iron(III)', 'Brown'], ['Calcium, magnesium', 'White'], ['Aluminium', 'White, then dissolves']],
        },
      ],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Precipitate', md: 'A **solid** that forms when two solutions are mixed, because one of the products does not dissolve in water.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{Cu^2+ + 2OH- -> Cu(OH)2}'] },
      ],
      lines: [
        { say: 'A precipitate is a solid that forms when two solutions are mixed, because one of the products does not dissolve in water. It makes the liquid cloudy.', show: ['step', 'def'] },
        { say: 'Most metal hydroxides do not dissolve. So adding sodium hydroxide solution gives a precipitate, and its colour identifies the metal ion. Copper two gives blue, iron two green, and iron three brown.', caption: 'Most metal hydroxides do not dissolve. So adding sodium hydroxide solution gives a precipitate, and its colour identifies the metal ion. Copper(II) gives blue, iron(II) green, and iron(III) brown.', show: ['t.0', 't.1', 't.2'] },
        { say: 'Calcium, magnesium and aluminium all give white. Add more sodium hydroxide, and only the aluminium precipitate dissolves.', show: ['t.3', 't.4'], focus: ['t.3', 't.4'] },
        { say: 'In the ionic equation, the number of hydroxide ions equals the charge on the metal ion. A copper ion, two plus, needs two hydroxide ions.', caption: 'In the ionic equation, the number of hydroxide ions equals the charge on the metal ion: Cu²⁺ + 2OH⁻ → Cu(OH)₂.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Copper(II) hydroxide, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'copper(II) hydroxide, up close' },
        precipitate(
          'cu',
          {
            cation: { name: 'copper(II) ion, Cu²⁺', tone: 'adj', size: 1.1 },
            anion: { name: 'hydroxide ion, OH⁻', tone: 'good' },
            withCation: { name: 'sulfate ion', tone: 'hyp', size: 1.2 },
            withAnion: { name: 'sodium ion', tone: 'brand' },
          },
          { ratio: 2, n: 4, label: 'copper(II) sulfate + sodium hydroxide', solid: 'copper(II) hydroxide', seed: 1, water: 'theta' },
        ),
      ],
      lines: [
        { say: 'Here is the copper test up close: copper two sulfate solution and sodium hydroxide solution, just mixed. There are twice as many hydroxide ions as copper ions.', caption: 'Here is the copper test up close: copper(II) sulfate solution and sodium hydroxide solution, just mixed. There are twice as many hydroxide ions as copper ions.', show: ['step', 'cu', 'cu.labels', 'cu.key'], play: 'cu.mix' },
        { say: 'Each copper ion picks up hydroxide ions one at a time. When it holds two, the unit is neutral and it sinks as blue copper two hydroxide, the precipitate. The sodium and sulfate ions stay dissolved.', caption: 'Each copper ion picks up hydroxide ions one at a time. When it holds two, the unit is neutral and it sinks as blue copper(II) hydroxide, the precipitate. The sodium and sulfate ions stay dissolved.', show: 'cu.tally', focus: 'cu.p' },
      ],
    },
    {
      chapter: 'Tests for negative ions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'tests for negative ions' },
        {
          kind: 'table',
          id: 't',
          head: ['Ion', 'What is added', 'Positive result'],
          rows: [
            ['Carbonate', 'Dilute acid', 'Fizzing: carbon dioxide'],
            ['Chloride, bromide, iodide', 'Dilute nitric acid, then silver nitrate', 'White, cream, yellow precipitate'],
            ['Sulfate', 'Dilute hydrochloric acid, then barium chloride', 'White precipitate'],
          ],
        },
      ],
      lines: [
        { say: 'Three tests cover the common negative ions. A carbonate fizzes with dilute acid, giving carbon dioxide.', show: ['step', 't.0'] },
        { say: 'For a halide, add dilute nitric acid, then silver nitrate solution. Chloride gives a white precipitate, bromide cream, and iodide yellow.', show: 't.1', focus: 't.1' },
        { say: 'For a sulfate, add dilute hydrochloric acid, then barium chloride solution. A white precipitate of barium sulfate forms.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Leaving out the acid', md: 'Carbonate ions also give a white precipitate with silver nitrate and with barium chloride. The acid added first **removes them**. Use nitric acid before silver nitrate: hydrochloric acid would add chloride ions of its own.' }],
      lines: [
        { say: 'A common mistake is to leave out the acid. Carbonate ions also give a white precipitate with silver nitrate and with barium chloride, which would look like a positive result. The acid removes them first.', show: ['step', 'm'] },
        { say: 'And the acid must not contain the ion you are testing for. Hydrochloric acid would add chloride ions of its own, so nitric acid is used before silver nitrate.', focus: 'm' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A white solid gives a yellow flame. Its solution, with dilute hydrochloric acid and then barium chloride, gives a white precipitate. What is it?',
          choices: ['Potassium sulfate', 'Sodium chloride', 'Sodium carbonate', 'Sodium sulfate'],
          answer: 3,
          working: 'A yellow flame shows sodium ions. A white precipitate with barium chloride shows sulfate ions.',
        },
      ],
      lines: [
        { say: 'Your turn. A white solid gives a yellow flame. Its solution, with dilute hydrochloric acid and then barium chloride, gives a white precipitate. What is the solid? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, sodium sulfate. A yellow flame shows sodium ions, and a white precipitate with barium chloride shows sulfate ions. It takes two tests to name a compound: one for each ion.', show: 'q.answer' },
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
            ['Li', 'crimson', '·', 'Na', 'yellow', '·', 'K', 'lilac'],
            ['NaOH', '→', 'Cu²⁺ blue', '·', 'Fe²⁺ green', '·', 'Fe³⁺ brown'],
            ['CO₃²⁻', 'fizz', '·', 'halide', 'AgNO₃', '·', 'SO₄²⁻', 'BaCl₂'],
            ['both ions', '→', { text: 'name it', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Flame tests give lithium crimson, sodium yellow, potassium lilac, calcium orange-red and copper green.', show: ['step', 'recap.0'] },
        { say: 'Sodium hydroxide solution gives coloured precipitates: blue for copper two, green for iron two, and brown for iron three.', caption: 'Sodium hydroxide solution gives coloured precipitates: blue for copper(II), green for iron(II), and brown for iron(III).', show: 'recap.1' },
        { say: 'Carbonates fizz with acid, halides are tested with silver nitrate, and sulfates with barium chloride.', show: 'recap.2' },
        { say: 'And to identify a compound, test for the positive ion and for the negative ion.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the powder',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the powder', md: 'Yellow flame, then fizz.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Na⁺', '+', 'CO₃²⁻', '→', { text: 'washing soda', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the powder. A yellow flame shows sodium ions.', show: ['end', 'ans.0'] },
        { say: 'If it fizzes with acid and the gas turns limewater milky, it holds carbonate ions, so the powder is washing soda.' },
      ],
    },
  ],
};

export default video;
