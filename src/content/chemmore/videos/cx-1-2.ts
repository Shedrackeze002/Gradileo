import type { Explainer } from '@/video/script.ts';
import { displacement } from './lib/cx-particles.ts';

const video: Explainer = {
  id: 'cx-1-2',
  lessonId: 'cx-1-2',
  title: 'Extracting Metals from Their Ores',
  style: 'paper',
  thumbnailTitle: 'Extracting Metals',
  thumbnail: false,
  summary:
    'A metal’s place in the reactivity series decides how it is extracted: metals below carbon by heating their oxides with carbon, metals above carbon by electrolysis, and gold is found native. Extraction is a reduction, and the formula of an oxide gives the greatest mass of metal an ore can yield.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Extracting metals', md: 'Every metal object began as rock.', question: 'How do we get the metal out?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['ore', '→', '?', '→', 'metal']] },
      ],
      lines: [
        { say: 'Almost every metal object around you began as rock.', show: 'hook' },
        { say: 'A few metals, such as gold, lie in the ground as the metal itself, but most are locked in compounds.', show: 'x' },
        { say: 'How do we get the metal out?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will choose how a metal is extracted, and calculate how much an ore can give.' },
      ],
    },
    {
      chapter: 'Ores and extraction',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'ores and extraction' },
        { kind: 'callout', id: 'ore', tone: 'definition', title: 'Ore', md: 'A rock that contains enough of a metal, or of a metal compound, to make extracting the metal worthwhile.' },
        { kind: 'callout', id: 'ext', tone: 'definition', title: 'Extraction', md: 'Getting a metal out of its compound. The oxide **loses oxygen**, so extraction is a **reduction**.' },
      ],
      lines: [
        { say: 'An ore is a rock that contains enough of a metal, or of a metal compound, to make extracting the metal worthwhile. Most ores contain the metal as an oxide.', show: ['step', 'ore'] },
        { say: 'Extraction means getting the metal out of its compound. The oxide has to lose its oxygen, and losing oxygen is called reduction. Gaining oxygen is oxidation.', show: 'ext', focus: 'ext' },
      ],
    },
    {
      chapter: 'Choosing the method',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'choosing the method' },
        {
          kind: 'table',
          id: 't',
          head: ['Place in the series', 'Metals', 'How the metal is obtained'],
          rows: [
            ['Above carbon', 'sodium, magnesium, aluminium', 'Electrolysis of the molten compound'],
            ['Below carbon', 'zinc, iron, lead, copper', 'Heating the oxide with carbon'],
            ['At the very bottom', 'gold, platinum', 'Found native, as the metal itself'],
          ],
        },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{2ZnO + C -> 2Zn + CO2}'] },
      ],
      lines: [
        { say: 'The method depends on where the metal sits in the reactivity series, compared with carbon.', show: ['step', 't'] },
        { say: 'Carbon is more reactive than zinc, iron, lead and copper, so it can take their oxygen away. In a furnace, zinc oxide and carbon give zinc and carbon dioxide.', caption: 'Carbon is more reactive than zinc, iron, lead and copper, so it can take their oxygen away. In a furnace: 2ZnO + C → 2Zn + CO₂.', show: 'm', focus: ['t.1', 'm'] },
        { say: 'Aluminium, magnesium and sodium are above carbon. They hold on to oxygen more strongly than carbon does, so the only way to pull their compounds apart is with electricity.', focus: 't.0' },
        { say: 'Gold and platinum are so unreactive that they are found native, as the metal itself.', focus: 't.2' },
      ],
    },
    {
      chapter: 'Why not electrolysis for everything?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'why not electrolysis for everything?' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}'] },
        { kind: 'callout', id: 'tip', tone: 'mistake', title: 'Follow the oxygen', md: 'The substance that **gives its oxygen away** is reduced. The substance that **takes the oxygen** is oxidised.' },
      ],
      lines: [
        { show: 'step', say: 'Electrolysis works for any metal compound, but it is expensive. The compound must be kept molten, and a very large current must flow all the time. So it is kept for the metals that carbon cannot reduce.' },
        { say: 'In the blast furnace, carbon monoxide takes the oxygen from iron three oxide.', caption: 'In the blast furnace, carbon monoxide takes the oxygen from iron(III) oxide: Fe₂O₃ + 3CO → 2Fe + 3CO₂.', show: 'm' },
        { say: 'It is easy to attach the word reduced to the wrong substance, so follow the oxygen. The iron oxide gives its oxygen away, so it is reduced. The carbon monoxide takes the oxygen, so it is oxidised.', show: 'tip', focus: 'tip' },
      ],
    },
    {
      chapter: 'Copper from poor ores',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'copper from poor ores' },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            '**Phytomining:** plants take up copper compounds; they are burned, and the ash is rich in copper.',
            '**Bioleaching:** bacteria feed on the ore and make a solution of copper ions.',
          ],
        },
      ],
      lines: [
        { say: 'Rich copper ores are running out, so two newer methods collect copper from low-grade ores. In phytomining, plants take up copper compounds through their roots. The plants are burned, and the ash is rich in copper.', show: ['step', 'b.0'] },
        { say: 'In bioleaching, bacteria feed on the ore and produce a solution of copper ions. Both methods are slow, but they need far less digging and far less energy.', show: 'b.1' },
      ],
    },
    {
      chapter: 'Getting the copper out',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'getting the copper out' }, displacement('dp', { seed: 3 })],
      lines: [
        { say: 'The copper ions in these solutions are collected with scrap iron. On the left, iron in copper two sulfate solution. On the right, copper in iron two sulfate solution.', caption: 'The copper ions in these solutions are collected with scrap iron. On the left, iron in copper(II) sulfate solution. On the right, copper in iron(II) sulfate solution.', show: ['step', 'dp', 'dp.labels', 'dp.key'] },
        { say: 'Iron is more reactive than copper, so on the left iron atoms give their electrons to copper ions. Copper metal forms, and iron goes into solution. On the right, nothing happens.', show: 'dp.tally', play: 'dp.go' },
      ],
    },
    {
      chapter: 'How much metal is in an ore?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'how much metal is in an ore?' },
        { kind: 'text', id: 'q', size: 'md', md: 'What percentage of the mass of $\\ce{Fe2O3}$ is iron? (Fe = 56, O = 16)' },
        { kind: 'math', id: 'm', size: 'md', lines: ['M_r = (2 \\times 56) + (3 \\times 16) = 160', '\\text{iron} = 2 \\times 56 = 112', '\\dfrac{112}{160} \\times 100 = 70\\%'] },
      ],
      lines: [
        { say: 'A metal oxide is only partly metal by mass. What percentage of iron three oxide is iron?', caption: 'A metal oxide is only partly metal by mass. What percentage of Fe₂O₃ is iron?', show: ['step', 'q'] },
        { say: 'The relative formula mass is two times fifty-six, plus three times sixteen, which is one hundred sixty.', caption: 'The relative formula mass is (2 × 56) + (3 × 16) = 160.', show: 'm.0', focus: 'm.0' },
        { say: 'The iron in it is two times fifty-six, which is one hundred twelve.', caption: 'The iron in it is 2 × 56 = 112.', show: 'm.1', focus: 'm.1' },
        { say: 'One hundred twelve over one hundred sixty, times one hundred, is seventy percent. So two hundred kilograms of this oxide can give at most one hundred forty kilograms of iron.', caption: '112 ÷ 160 × 100 = 70%. So 200 kg of this oxide can give at most 140 kg of iron.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Magnesium is above carbon in the reactivity series. How is it extracted?',
          choices: ['Electrolysis of its molten compound', 'Heating its oxide with carbon', 'It is found native', 'Heating its oxide in air'],
          answer: 0,
          working: 'Carbon cannot take the oxygen from a metal above it, so electricity is needed.',
        },
      ],
      lines: [
        { say: 'Your turn. Magnesium is above carbon in the reactivity series. How is it extracted? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, electrolysis of its molten compound. Carbon cannot take the oxygen from a metal above it, so choice B does not work.', show: 'q.answer' },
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
            ['oxide', '−', 'oxygen', '→', 'reduction'],
            ['below C', '→', 'carbon', '·', 'above C', '→', 'electrolysis'],
            ['phytomining', '·', 'bioleaching', '→', 'poor copper ores'],
            ['formula', '→', { text: 'mass of metal', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Extracting a metal from its oxide is a reduction, because the oxide loses oxygen.', show: ['step', 'recap.0'] },
        { say: 'Metals below carbon are extracted by heating their oxides with carbon, and metals above carbon need electrolysis.', show: 'recap.1' },
        { say: 'Phytomining and bioleaching obtain copper from low-grade ores.', show: 'recap.2' },
        { say: 'And the formula of the compound tells you the greatest mass of metal it can give.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the rock',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the rock', md: 'Reactivity picks the method.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['iron', '→', 'carbon', '·', 'aluminium', '→', { text: 'electrolysis', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the rock. Iron sits below carbon, so heating its ore with carbon pulls out the oxygen.', show: ['end', 'ans.0'] },
        { say: 'Aluminium sits above carbon, so carbon cannot reduce it, and electrolysis is the only way.' },
      ],
    },
  ],
};

export default video;
