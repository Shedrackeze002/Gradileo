import type { Explainer } from '@/video/script.ts';
import { precipitate } from '../../chem20/videos/lib/c20-particles.ts';

const video: Explainer = {
  id: 'cx-5-2',
  lessonId: 'cx-5-2',
  title: 'Transition Metals',
  style: 'paper',
  thumbnail: false,
  summary:
    'The transition metals sit in the middle block of the periodic table. Compared with the alkali metals they have higher melting points and densities, are stronger and harder, and react much more slowly. They form coloured compounds and ions with different charges, shown by Roman numerals in names, and they are useful catalysts.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Transition metals', md: 'Iron girders and sodium under oil.', question: 'Why so different?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Fe', '→', 'bridges', '·', 'Na', '→', 'under oil']] },
      ],
      lines: [
        { say: 'Iron girders hold up bridges.', show: 'hook' },
        { say: 'Sodium is kept under oil, because it reacts with the moisture in the air.', show: 'x' },
        { say: 'Both are metals, so why are they so different?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will compare transition metals with alkali metals.' },
      ],
    },
    {
      chapter: 'Comparing the metals',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'comparing the metals' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Transition metals', md: 'The large block of metals in the **middle** of the periodic table, between Group 2 and Group 3: iron, copper, nickel, chromium and others.' },
        { kind: 'table', id: 't', head: ['', 'Transition metals', 'Alkali metals'], rows: [['Melting point', 'High', 'Low'], ['Density', 'High', 'Low'], ['Strength', 'Strong and hard', 'Soft'], ['Reaction with water', 'Slow, if at all', 'Vigorous']] },
      ],
      lines: [
        { say: 'The transition metals are the large block in the middle of the periodic table, between Group two and Group three.', caption: 'The transition metals are the large block in the middle of the periodic table, between Group 2 and Group 3.', show: ['step', 'def'] },
        { say: 'Compared with the alkali metals of Group one, they have much higher melting points and densities.', caption: 'Compared with the alkali metals of Group 1, they have much higher melting points and densities.', show: ['t.0', 't.1'], focus: ['t.0', 't.1'] },
        { say: 'They are strong and hard, where the alkali metals are soft enough to cut with a knife.', show: 't.2', focus: 't.2' },
        { say: 'And they react slowly with water and oxygen, if at all, while the alkali metals fizz and dart about on water.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Their compounds',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'their compounds' }, { kind: 'bullets', id: 'b', items: ['Coloured compounds: copper(II) sulfate is blue', 'Ions with different charges: Fe²⁺ and Fe³⁺', 'Useful catalysts: iron in the Haber process'] }],
      lines: [
        { say: 'Transition metals form coloured compounds. Copper two sulfate is blue, and iron three compounds are orange-brown. Alkali metal compounds are white.', caption: 'Transition metals form coloured compounds. Copper(II) sulfate is blue, and iron(III) compounds are orange-brown. Alkali metal compounds are white.', show: ['step', 'b.0'] },
        { say: 'They form ions with different charges. Iron forms both iron two plus and iron three plus ions.', caption: 'They form ions with different charges. Iron forms both Fe²⁺ and Fe³⁺ ions.', show: 'b.1' },
        { say: 'And they, and their compounds, are useful catalysts. Iron is the catalyst in the Haber process.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Iron(II) and iron(III), up close',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'iron(II) and iron(III), up close' },
        precipitate(
          'f2',
          {
            cation: { name: 'iron(II) ion', tone: 'good', size: 1.1 },
            anion: { name: 'hydroxide ion', tone: 'theta' },
            withCation: { name: 'sulfate ion', tone: 'hyp', size: 1.1 },
            withAnion: { name: 'sodium ion', tone: 'brand' },
          },
          { ratio: 2, n: 3, label: 'iron(II)', solid: 'iron(II) hydroxide', seed: 3 },
          380,
        ),
      ],
      right: [
        precipitate(
          'f3',
          {
            cation: { name: 'iron(III) ion', tone: 'opp', size: 1.1 },
            anion: { name: 'hydroxide ion', tone: 'theta' },
            withCation: { name: 'nitrate ion', tone: 'hyp', size: 1.1 },
            withAnion: { name: 'sodium ion', tone: 'brand' },
          },
          { ratio: 3, n: 3, label: 'iron(III)', solid: 'iron(III) hydroxide', seed: 7 },
          380,
        ),
      ],
      lines: [
        { say: 'Here are the two iron ions up close, each meeting hydroxide ions. On the left, iron two ions.', caption: 'Here are the two iron ions up close, each meeting hydroxide ions. On the left, Fe²⁺ ions.', show: ['step', 'f2', 'f2.labels', 'f3', 'f3.labels'] },
        { say: 'An iron two ion is complete once it holds two hydroxide ions, but an iron three ion needs three. The green iron two hydroxide and the orange-brown iron three hydroxide are different compounds, which is why the charge goes in the name.', caption: 'An Fe²⁺ ion is complete once it holds two OH⁻ ions, but an Fe³⁺ ion needs three. Green Fe(OH)₂ and orange-brown Fe(OH)₃ are different compounds, which is why the charge goes in the name.', show: ['f2.tally', 'f3.tally'], play: ['f2.mix', 'f3.mix'] },
      ],
    },
    {
      chapter: 'Roman numerals',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'Roman numerals' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Roman numerals in names', md: 'The numeral gives the **charge** on the metal ion: iron(III) contains $\\ce{Fe^3+}$.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{Cu^2+} + 2\\,\\ce{Cl-} \\rightarrow \\ce{CuCl2}'] },
      ],
      lines: [
        { say: 'In a name such as iron three oxide, the Roman numeral gives the charge on the metal ion. Iron three means iron three plus.', caption: 'In a name such as iron(III) oxide, the Roman numeral gives the charge on the metal ion. Iron(III) means Fe³⁺.', show: ['step', 'def'] },
        { say: 'So for copper two chloride, the copper ion is two plus, and two chloride ions balance it. The formula is C u C l two.', caption: 'So for copper(II) chloride, the copper ion is Cu²⁺, and two Cl⁻ ions balance it. The formula is CuCl₂.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'The numeral is the charge', md: 'Iron(III) oxide is not $\\ce{FeO3}$. Balance the charges: two $\\ce{Fe^3+}$ (6+) with three $\\ce{O^2-}$ (6−) gives $\\ce{Fe2O3}$.' }],
      lines: [{ say: 'A common mistake is to read the numeral as the number of atoms. Iron three oxide is not F e O three. Two iron three plus ions balance three oxide ions, giving F e two O three.', caption: 'A common mistake is to read the numeral as the number of atoms. Iron(III) oxide is not FeO₃. Two Fe³⁺ ions balance three O²⁻ ions, giving Fe₂O₃.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A metal melts at 1455 °C, has a density of 8.9 g/cm³ and does not react with cold water. Which is it most likely to be?',
          choices: ['Sodium', 'Potassium', 'Nickel', 'Lithium'],
          answer: 2,
          working: 'A high melting point, a high density and no reaction with water are the properties of a **transition metal**.',
        },
      ],
      lines: [
        { say: 'Your turn. A metal melts at one thousand four hundred fifty-five degrees Celsius, has a density of eight point nine grams per cubic centimetre, and does not react with cold water. Which is it most likely to be? Pause the video and try it.', caption: 'Your turn. A metal melts at 1455 °C, has a density of 8.9 g/cm³, and does not react with cold water. Which is it most likely to be? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, nickel. Its high melting point, high density and lack of reaction are typical of a transition metal. The other three are alkali metals.', show: 'q.answer' },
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
            ['transition metals', '→', 'middle block'],
            ['higher mp', '·', 'denser', '·', 'less reactive'],
            ['coloured', '·', 'many charges', '·', 'catalysts'],
            ['Roman numeral', '→', { text: 'the charge', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The transition metals are in the middle block of the periodic table.', show: ['step', 'recap.0'] },
        { say: 'They have higher melting points and densities than the alkali metals, and are much less reactive.', show: 'recap.1' },
        { say: 'They form coloured compounds and ions with different charges, and they are useful catalysts.', show: 'recap.2' },
        { say: 'And a Roman numeral in a name gives the charge on the metal ion.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the bridge',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the bridge', md: 'Iron is tough and slow to react.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Fe', '→', { text: 'strong, unreactive', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the bridge. Iron is a transition metal: dense, strong, with a high melting point, and slow to react.', show: ['end', 'ans.0'] },
        { say: 'Sodium is an alkali metal: soft, light and so reactive it must hide under oil.' },
      ],
    },
  ],
};

export default video;
