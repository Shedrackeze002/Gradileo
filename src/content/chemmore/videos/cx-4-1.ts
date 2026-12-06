import type { Explainer } from '@/video/script.ts';
import { air } from '../../chem10/videos/lib/c10-particles.ts';

const video: Explainer = {
  id: 'cx-4-1',
  lessonId: 'cx-4-1',
  title: 'The Earth’s Atmosphere',
  style: 'paper',
  thumbnail: false,
  summary:
    'Dry air today is about 78% nitrogen, 21% oxygen and nearly 1% argon, with a small amount of carbon dioxide. The early atmosphere, from volcanoes, was mostly carbon dioxide; oxygen came from photosynthesis, and the carbon dioxide was locked away in plants, sedimentary rocks and fossil fuels.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The atmosphere', md: 'Mostly a gas your body ignores.', question: 'Where did the oxygen come from?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['air', '→', '78% N₂', '·', '21% O₂']] },
      ],
      lines: [
        { say: 'Every breath you take is mostly a gas that your body does nothing with at all.', show: 'hook' },
        { say: 'Four billion years ago, there was almost no oxygen in the air.', show: 'x' },
        { say: 'Where did the oxygen come from, and where did the old air go?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will know what air is made of, and how the early atmosphere changed.' },
      ],
    },
    {
      chapter: 'The air today',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the air today' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Atmosphere', md: 'The layer of gases that surrounds the Earth.' },
        { kind: 'table', id: 't', head: ['Gas', 'Share of dry air'], rows: [['Nitrogen', 'about 78%'], ['Oxygen', 'about 21%'], ['Argon', 'about 0.9%'], ['Carbon dioxide', 'about 0.04%']] },
      ],
      lines: [
        { say: 'The atmosphere is the layer of gases that surrounds the Earth.', show: ['step', 'def'] },
        { say: 'Dry air is about seventy-eight percent nitrogen, roughly four-fifths.', caption: 'Dry air is about 78% nitrogen, roughly four-fifths.', show: 't.0', focus: 't.0' },
        { say: 'About twenty-one percent is oxygen, roughly one-fifth.', caption: 'About 21% is oxygen, roughly one-fifth.', show: 't.1', focus: 't.1' },
        { say: 'Almost all the rest is argon, a noble gas, and there is a tiny amount of carbon dioxide, about four hundredths of one percent.', caption: 'Almost all the rest is argon, a noble gas, and there is a tiny amount of carbon dioxide, about 0.04%.', show: ['t.2', 't.3'], focus: ['t.2', 't.3'] },
      ],
    },
    {
      chapter: 'Air, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'air, up close' }, { ...air('air', 440), key: true }],
      lines: [
        { say: 'Here is air up close. About four in every five molecules are nitrogen, about one in five are oxygen, and a few are argon atoms.', show: ['step', 'air', 'air.labels', 'air.key'] },
        { say: 'They move fast and in every direction, mixing evenly, which is why the air has the same make-up almost everywhere.' },
      ],
    },
    {
      chapter: 'The early atmosphere',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the early atmosphere' },
        { kind: 'bullets', id: 'b', items: ['Volcanoes released carbon dioxide, water vapour and nitrogen', 'The water vapour condensed to form the oceans', 'Algae and plants made oxygen by photosynthesis'] },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{6CO2 + 6H2O -> C6H12O6 + 6O2}'] },
      ],
      lines: [
        { say: 'In the Earth’s first billion years, intense volcanic activity released gases that formed the early atmosphere. It was mostly carbon dioxide, with water vapour and nitrogen, and very little oxygen.', show: ['step', 'b.0'] },
        { say: 'As the Earth cooled, the water vapour condensed and formed the oceans.', show: 'b.1' },
        { say: 'Then algae, and later plants, began to photosynthesise. They took in carbon dioxide and water, and gave out oxygen. Over hundreds of millions of years, the oxygen built up to the level that lets animals live.', caption: 'Then algae, and later plants, began to photosynthesise: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂. Over hundreds of millions of years, the oxygen built up to the level that lets animals live.', show: ['b.2', 'm'], focus: 'm' },
      ],
    },
    {
      chapter: 'Where the carbon dioxide went',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'where the carbon dioxide went' }, { kind: 'table', id: 't', head: ['Where the carbon went', 'How'], rows: [['Plants and algae', 'Photosynthesis took it in'], ['Sedimentary rocks', 'Dissolved in the oceans, it formed shells and carbonate rocks such as limestone'], ['Fossil fuels', 'Buried remains became coal, crude oil and natural gas']] }],
      lines: [
        { say: 'So where did all that carbon dioxide go? Some was taken in by plants and algae through photosynthesis.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Much of it dissolved in the oceans. Sea creatures built shells and skeletons from carbonates, and these settled to form sedimentary rocks such as limestone.', show: 't.1', focus: 't.1' },
        { say: 'And some was locked into fossil fuels, when the remains of living things were buried before they could decay.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Volcanoes did not make the oxygen', md: 'Volcanoes released **carbon dioxide**, water vapour and nitrogen. The oxygen came later, from **photosynthesis**.' }],
      lines: [
        { say: 'A common mistake is to say that volcanoes made the oxygen. They released carbon dioxide, water vapour and nitrogen. The oxygen came later, from photosynthesis.', show: ['step', 'm'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A room holds $50\\ \\text{m}^3$ of air. About how much of it is oxygen?',
          choices: ['$39\\ \\text{m}^3$', '$10.5\\ \\text{m}^3$', '$0.02\\ \\text{m}^3$', '$21\\ \\text{m}^3$'],
          answer: 1,
          working: '$21\\%$ of $50 = 0.21 \\times 50 = 10.5\\ \\text{m}^3$',
        },
      ],
      lines: [
        { say: 'Your turn. A room holds fifty cubic metres of air. About how much of it is oxygen? Pause the video and try it.', caption: 'Your turn. A room holds 50 m³ of air. About how much of it is oxygen? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, ten point five cubic metres. Oxygen is about twenty-one percent of the air, and twenty-one percent of fifty is ten point five. Choice A is the nitrogen.', caption: 'The answer is B, 10.5 m³. Oxygen is about 21% of the air, and 21% of 50 is 10.5. Choice A is the nitrogen.', show: 'q.answer' },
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
            ['78% N₂', '·', '21% O₂', '·', '~1% Ar'],
            ['volcanoes', '→', 'mostly CO₂'],
            ['O₂', '←', 'photosynthesis'],
            ['CO₂', '→', { text: 'plants · rocks · fossil fuels', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Dry air is about seventy-eight percent nitrogen, twenty-one percent oxygen, and almost one percent argon.', caption: 'So, to recap. Dry air is about 78% nitrogen, 21% oxygen, and almost 1% argon.', show: ['step', 'recap.0'] },
        { say: 'The early atmosphere came from volcanoes, and was mostly carbon dioxide.', show: 'recap.1' },
        { say: 'The oxygen came from photosynthesis by algae and plants.', show: 'recap.2' },
        { say: 'And the carbon dioxide was locked away in plants, sedimentary rocks and fossil fuels.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to your breath',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to your breath', md: 'Nitrogen in, nitrogen out.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['algae and plants', '→', { text: 'the oxygen', on: true }]] },
      ],
      lines: [
        { say: 'Now back to your breath. The nitrogen you breathe in comes straight back out, untouched.', show: ['end', 'ans.0'] },
        { say: 'The oxygen you need was made over billions of years by algae and plants.' },
      ],
    },
  ],
};

export default video;
