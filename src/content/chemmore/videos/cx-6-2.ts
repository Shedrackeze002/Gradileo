import type { Explainer } from '@/video/script.ts';
import { haber } from './lib/cx-molecules.ts';

const video: Explainer = {
  id: 'cx-6-2',
  lessonId: 'cx-6-2',
  title: 'The Haber Process and Fertilisers',
  style: 'paper',
  thumbnail: false,
  summary:
    'The Haber process makes ammonia from nitrogen (from the air) and hydrogen (from natural gas) in a reversible reaction, over an iron catalyst at about 450 °C and 200 atmospheres; these are compromises between yield, rate and cost. NPK fertilisers supply nitrogen, phosphorus and potassium.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The Haber process', md: 'Nitrogen everywhere, unusable.', question: 'How do plants get it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['N₂', '+', '3H₂', '⇌', '2NH₃']] },
      ],
      lines: [
        { say: 'The air is mostly nitrogen, and every plant needs nitrogen to grow.', show: 'hook' },
        { say: 'But plants cannot use the nitrogen in the air.', show: 'x' },
        { say: 'How does industry turn air into fertiliser?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will describe the Haber process and its compromise conditions.' },
      ],
    },
    {
      chapter: 'The Haber process',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the Haber process' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'The Haber process', md: 'Makes **ammonia** from nitrogen and hydrogen in a reversible reaction.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{N2 + 3H2 <=> 2NH3}'] },
        { kind: 'bullets', id: 'b', items: ['Nitrogen from the air; hydrogen from natural gas', 'Iron catalyst, about 450 °C and 200 atmospheres', 'Ammonia cooled and removed; unreacted gases recycled'] },
      ],
      lines: [
        { say: 'The Haber process makes ammonia from nitrogen and hydrogen. One nitrogen molecule reacts with three hydrogen molecules to make two ammonia molecules, and the reaction is reversible.', caption: 'The Haber process makes ammonia: N₂ + 3H₂ ⇌ 2NH₃. The reaction is reversible.', show: ['step', 'def', 'm'], focus: 'm' },
        { say: 'The nitrogen comes from the air, and the hydrogen is made from natural gas.', show: 'b.0' },
        { say: 'The gases pass over an iron catalyst at about four hundred fifty degrees Celsius and two hundred atmospheres.', caption: 'The gases pass over an iron catalyst at about 450 °C and 200 atmospheres.', show: 'b.1' },
        { say: 'Only some react on each pass. The ammonia is cooled, so it liquefies and is removed, and the unreacted gases are recycled.', show: 'b.2' },
      ],
    },
    {
      chapter: 'The reaction, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'the reaction, up close' }, haber('hb')],
      lines: [
        { say: 'Here is the Haber reaction up close: one nitrogen molecule and three hydrogen molecules. Watch the bonds that break, in red, and the bonds that form, in green.', show: ['step', 'hb'], play: 'hb.go' },
        { say: 'The triple bond in nitrogen is very strong, which is why an iron catalyst and a high temperature are needed to break it. The three hydrogen bonds break too, and six new nitrogen to hydrogen bonds form, making two ammonia molecules.', caption: 'The triple bond in nitrogen is very strong, which is why an iron catalyst and a high temperature are needed to break it. The three H–H bonds break too, and six new N–H bonds form, making two ammonia molecules.' },
      ],
    },
    {
      chapter: 'Compromise conditions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'compromise conditions' }, { kind: 'table', id: 't', head: ['Condition', 'For yield', 'But'], rows: [['Temperature', 'Lower is better (exothermic)', 'Too slow'], ['Pressure', 'Higher is better (fewer gas molecules)', 'Expensive, less safe'], ['Catalyst', 'No effect', 'Speeds it up']] }],
      lines: [
        { say: 'The forward reaction is exothermic, so a lower temperature would give a higher yield. But then the reaction would be far too slow, so a moderate temperature is a compromise.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Four molecules of gas become two, so a higher pressure gives a higher yield. But very high pressures need expensive, strong equipment and more energy, so two hundred atmospheres is a compromise too.', caption: 'Four molecules of gas become two, so a higher pressure gives a higher yield. But very high pressures need expensive, strong equipment and more energy, so 200 atmospheres is a compromise too.', show: 't.1', focus: 't.1' },
        { say: 'The iron catalyst does not change the yield. It just makes the reaction faster.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'NPK fertilisers',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'NPK fertilisers' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'NPK fertiliser', md: 'Supplies **nitrogen** (N), **phosphorus** (P) and **potassium** (K), the elements plants need most.' },
        { kind: 'bullets', id: 'b', items: ['Ammonia + acid → ammonium salts', 'Potassium chloride and sulfate are mined', 'Phosphate rock is treated with acid'] },
      ],
      lines: [
        { say: 'An N P K fertiliser supplies nitrogen, phosphorus and potassium, the three elements plants need most.', caption: 'An NPK fertiliser supplies nitrogen, phosphorus and potassium, the three elements plants need most.', show: ['step', 'def'] },
        { say: 'Ammonia is neutralised by nitric or sulfuric acid to make ammonium salts.', show: 'b.0' },
        { say: 'Potassium chloride and potassium sulfate are mined and used directly.', show: 'b.1' },
        { say: 'Phosphate rock is mined too, but it does not dissolve, so it is treated with acid to make soluble salts.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Why is the Haber process **not** run at a low temperature, which would give a higher yield?',
          choices: ['The catalyst would melt', 'The yield would fall', 'The reaction would be too slow', 'Ammonia would not form at all'],
          answer: 2,
          working: 'A moderate temperature is a **compromise**: a lower yield, but ammonia is made fast enough.',
        },
      ],
      lines: [
        { say: 'Your turn. Why is the Haber process not run at a low temperature, which would give a higher yield? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. At a low temperature, the reaction would be far too slow. A moderate temperature is a compromise between yield and rate.', show: 'q.answer' },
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
            ['N₂ (air)', '+', 'H₂ (gas)', '→', 'NH₃'],
            ['Fe catalyst', '·', '450 °C', '·', '200 atm'],
            ['yield', '·', 'rate', '·', 'cost'],
            ['NPK', '→', { text: 'N · P · K', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The Haber process makes ammonia from nitrogen in the air and hydrogen from natural gas.', show: ['step', 'recap.0'] },
        { say: 'It uses an iron catalyst, at about four hundred fifty degrees and two hundred atmospheres.', caption: 'It uses an iron catalyst, at about 450 °C and 200 atmospheres.', show: 'recap.1' },
        { say: 'These conditions are compromises between yield, rate and cost.', show: 'recap.2' },
        { say: 'And N P K fertilisers supply nitrogen, phosphorus and potassium.', caption: 'And NPK fertilisers supply nitrogen, phosphorus and potassium.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the farmer’s field',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the farmer’s field', md: 'Air becomes fertiliser.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['air', '→', 'NH₃', '→', { text: 'fertiliser', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the field. The Haber process turns nitrogen from the air into ammonia.', show: ['end', 'ans.0'] },
        { say: 'That ammonia becomes fertiliser, and much of the food in the world is grown with it.' },
      ],
    },
  ],
};

export default video;
