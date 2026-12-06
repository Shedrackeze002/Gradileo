import type { Explainer } from '@/video/script.ts';
import { alloyPush } from './lib/cx-particles.ts';

const video: Explainer = {
  id: 'cx-6-1',
  lessonId: 'cx-6-1',
  title: 'Corrosion, Alloys and Materials',
  style: 'paper',
  thumbnail: false,
  summary:
    'Iron rusts only when both oxygen and water are present. Barrier methods keep them out, and sacrificial protection uses a more reactive metal that corrodes instead. Alloys are harder than pure metals because different-sized atoms stop the layers sliding; ceramics, polymers and composites each suit different uses.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Rusting and alloys', md: 'A steel bike and an aluminium ladder.', question: 'Why does only one rust?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['steel bike', '→', 'rust', '·', 'Al ladder', '→', 'fine']] },
      ],
      lines: [
        { say: 'A steel bike left out in the rain grows orange flakes.', show: 'hook' },
        { say: 'An aluminium ladder beside it looks almost the same for years.', show: 'x' },
        { say: 'What does iron need in order to rust, and how is it stopped?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will explain rusting, its prevention, and why alloys suit their uses.' },
      ],
    },
    {
      chapter: 'Rusting',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'rusting' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Corrosion', md: 'The destruction of a material by reactions with substances around it. **Rusting** is the corrosion of iron.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{iron} + \\text{oxygen} + \\text{water} \\rightarrow \\text{rust}'] },
      ],
      lines: [
        { say: 'Corrosion is the destruction of a material by reactions with substances around it. Rusting is the corrosion of iron.', show: ['step', 'def'] },
        { say: 'Iron rusts only when both oxygen and water are present. A nail in dry air, or in boiled water sealed under oil, stays shiny. Salt water makes rusting faster.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Preventing rust',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'preventing rust' }, { kind: 'table', id: 't', head: ['Method', 'How it works'], rows: [['Barrier: paint, grease, plating', 'Keeps oxygen and water away'], ['Sacrificial protection', 'A more reactive metal corrodes instead'], ['Galvanising', 'A zinc coating: a barrier, and sacrificial']] }],
      lines: [
        { say: 'Barrier methods keep oxygen and water away from the iron: painting, oiling and greasing, or electroplating it with another metal.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Sacrificial protection uses a metal that is more reactive than iron, such as zinc or magnesium. It reacts in place of the iron, so it corrodes and the iron is left alone.', show: 't.1', focus: 't.1' },
        { say: 'Galvanising coats iron with zinc, which does both. Even if the coating is scratched, the zinc still corrodes first.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'Alloys',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'alloys' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Alloy', md: 'A mixture of a metal with other elements. The different-sized atoms **distort the layers**, so they cannot slide easily, and the alloy is harder.' },
        { kind: 'table', id: 't', head: ['Alloy', 'Made of'], rows: [['Bronze', 'Copper and tin'], ['Brass', 'Copper and zinc'], ['Stainless steel', 'Iron with chromium and nickel'], ['18 carat gold', '75% gold']] },
      ],
      lines: [
        { say: 'An alloy is a mixture of a metal with other elements. In a pure metal, layers of identical atoms slide easily. In an alloy, different-sized atoms distort the layers, so the alloy is harder.', show: ['step', 'def'] },
        { say: 'Bronze is copper and tin, brass is copper and zinc, and stainless steel contains chromium and nickel, so it does not rust.', show: ['t.0', 't.1', 't.2'], focus: ['t.0', 't.1', 't.2'] },
        { say: 'Pure gold is twenty-four carat, and too soft for jewellery. Eighteen carat gold is eighteen over twenty-four, which is seventy-five percent gold.', caption: 'Pure gold is 24 carat, and too soft for jewellery. 18 carat gold is 18 ÷ 24 = 75% gold.', show: 't.3', focus: 't.3' },
        { say: 'Other materials suit other jobs. Glass and clay ceramics are made by heating. Polymers depend on their monomers and the conditions. And composites, such as concrete and carbon fibre, set a reinforcement in a matrix.' },
      ],
    },
    {
      chapter: 'Alloys, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'alloys, up close' }, alloyPush('sl')],
      lines: [
        { say: 'Here is why an alloy is harder. Pure copper above, and brass below, with bigger zinc atoms among the copper.', show: ['step', 'sl', 'sl.labels', 'sl.key'] },
        { say: 'Both get the same push. In copper the rows slide over one another, but in brass the zinc atoms jam the rows, so it hardly gives.', play: 'sl.push' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Order of reactivity: magnesium, zinc, iron, tin, copper. Which metal could give **sacrificial protection** to an iron pipe?',
          choices: ['Copper', 'Tin', 'None of them', 'Zinc'],
          answer: 3,
          working: 'A sacrificial metal must be **more reactive** than iron. Zinc is above iron.',
        },
      ],
      lines: [
        { say: 'Your turn. The order of reactivity is magnesium, zinc, iron, tin, copper. Which metal could give sacrificial protection to an iron pipe? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, zinc. A sacrificial metal must be more reactive than iron, so that it corrodes first. Tin and copper are less reactive, so the iron would corrode instead.', show: 'q.answer' },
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
            ['rust', '←', 'oxygen', '+', 'water'],
            ['barrier', '·', 'sacrificial metal'],
            ['mixed atom sizes', '→', 'harder'],
            ['pure gold', '=', { text: '24 carat', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Iron rusts only when both oxygen and water are present.', show: ['step', 'recap.0'] },
        { say: 'Barrier methods keep them out, and a more reactive metal can be sacrificed to protect the iron.', show: 'recap.1' },
        { say: 'Alloys are harder than pure metals, because different-sized atoms stop the layers sliding.', show: 'recap.2' },
        { say: 'And pure gold is twenty-four carat.', caption: 'And pure gold is 24 carat.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the bike',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the bike', md: 'Rain plus air.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Fe', '+', 'O₂', '+', 'H₂O', '→', { text: 'rust', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the bike. Rain and air together reach the steel, so it rusts.', show: ['end', 'ans.0'] },
        { say: 'Aluminium forms a thin oxide layer that seals itself, so the ladder is protected.' },
      ],
    },
  ],
};

export default video;
