import type { Explainer } from '@/video/script.ts';
import { displacement } from '../../chemmore/videos/lib/cx-particles.ts';

const video: Explainer = {
  id: 'c9-3-3',
  lessonId: 'c9-3-3',
  title: 'Types of Reaction',
  style: 'paper',
  thumbnail: 'types',
  summary:
    'Synthesis joins substances, decomposition breaks one apart, displacement swaps a more reactive element in, and combustion burns a fuel in oxygen. The reactivity series runs from potassium to gold, and a metal displaces another from its compound only if it is higher in the series.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Types of reaction', md: 'An iron nail is dipped in blue copper sulfate solution.', question: 'Will anything happen?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['iron nail', '+', 'copper sulfate', '→', '?']] },
      ],
      lines: [
        { say: 'There are millions of chemical reactions, but most of them follow a handful of patterns.', show: 'hook' },
        { say: 'Dip an iron nail into blue copper sulfate solution and leave it.', show: 'x' },
        { say: 'Iron and copper are both metals. Will anything happen at all?', show: 'hook.question' },
        { say: 'By the end of this video, you will know four types of reaction, and how to use the reactivity series to tell whether a reaction will happen.' },
      ],
    },
    {
      chapter: 'Four types',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'four types' },
        {
          kind: 'table',
          id: 'types',
          head: ['Type', 'Pattern', 'Example'],
          rows: [
            ['synthesis', 'A + B → AB', 'iron + sulfur → iron sulfide'],
            ['decomposition', 'AB → A + B', 'calcium carbonate → calcium oxide + carbon dioxide'],
            ['displacement', 'A + BC → AC + B', 'zinc + copper sulfate → zinc sulfate + copper'],
            ['combustion', 'fuel + oxygen', 'methane + oxygen → carbon dioxide + water'],
          ],
        },
      ],
      lines: [
        { say: 'In synthesis, two or more substances join to make one product. Iron and sulfur join to make iron sulfide.', show: ['step', 'types', 'types.0'], focus: 'types.0' },
        { say: 'Decomposition is the opposite: one substance breaks down into two or more simpler ones, often when heated. Calcium carbonate breaks down into calcium oxide and carbon dioxide.', show: 'types.1', focus: 'types.1' },
        { say: 'In displacement, a more reactive element takes the place of a less reactive one in a compound. Zinc pushes copper out of copper sulfate.', show: 'types.2', focus: 'types.2' },
        { say: 'And in combustion, a fuel reacts with oxygen and gives out heat. Fuels containing carbon and hydrogen, like methane, make carbon dioxide and water.', show: 'types.3', focus: 'types.3' },
      ],
    },
    {
      chapter: 'The reactivity series',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'the reactivity series' },
        { kind: 'callout', id: 'series', tone: 'definition', title: 'Most reactive to least reactive', md: 'potassium, sodium, calcium, magnesium, aluminium, zinc, iron, lead, copper, silver, gold' },
        { kind: 'callout', id: 'rule', tone: 'key', title: 'The rule', md: 'A metal displaces another metal from its compound only if it is **higher** in the series.' },
      ],
      lines: [
        { say: 'The reactivity series lists metals from most reactive to least reactive: potassium, sodium, calcium, magnesium, aluminium, zinc, iron, lead, copper, silver and gold.', show: ['step', 'series'] },
        { say: 'A metal displaces another metal from its compound only if it is higher in the series.', show: 'rule' },
        { say: 'Put an iron nail into blue copper sulfate solution. Iron is above copper, so it displaces it. A brown coating of copper forms on the nail, and the blue colour fades.' },
        { say: 'But copper in zinc sulfate does nothing, because copper is below zinc. And gold is so unreactive that it is found in the ground as the pure metal.' },
      ],
    },
    {
      chapter: 'Displacement, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'displacement, up close' }, displacement('dp', { seed: 3 })],
      lines: [
        { say: 'Here is the iron nail up close, in blue copper sulfate solution, beside a piece of copper in iron sulfate solution. Watch what the copper ions do when they hit the iron.', caption: 'Here is the iron nail up close, in blue copper(II) sulfate solution, beside a piece of copper in iron(II) sulfate solution. Watch what the copper ions do when they hit the iron.', show: ['step', 'dp', 'dp.labels', 'dp.key'] },
        { say: 'Each copper ion that hits the iron becomes a copper atom that settles on the nail, while an iron atom leaves as an iron ion. So a coating of copper builds up, and the blue copper ions are used up.', play: 'dp.go', show: 'dp.tally', focus: 'dp.fe' },
        { say: 'On the right, nothing happens. Copper is below iron in the series, so it cannot push the more reactive iron out of its compound.', focus: 'dp.cu' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which of these will react?',
          choices: ['copper + zinc sulfate', 'silver + iron sulfate', 'magnesium + lead nitrate', 'gold + copper sulfate'],
          answer: 2,
          working: 'Only magnesium is higher in the series than the metal in the compound, so only it can displace lead.',
        },
      ],
      lines: [
        { say: 'Your turn. Which of these will react? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. Magnesium is above lead in the reactivity series, so it displaces lead from lead nitrate. In every other pair, the metal is below the one in the compound, so nothing happens.', show: 'q.answer' },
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
            ['synthesis', '→', 'join', '·', 'decomposition', '→', 'break'],
            ['displacement', '→', 'swap', '·', 'combustion', '→', 'burn'],
            ['potassium', '→', '…', '→', 'gold'],
            ['higher metal', '→', { text: 'displaces lower', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Synthesis joins substances together, and decomposition breaks one apart.', show: ['step', 'recap.0'] },
        { say: 'Displacement swaps a more reactive element in, and combustion burns a fuel in oxygen.', show: 'recap.1' },
        { say: 'The reactivity series runs from potassium, the most reactive, to gold, the least.', show: 'recap.2' },
        { say: 'And a metal displaces another from its compound only if it is higher in the series.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the nail',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the nail', md: 'Iron is higher than copper in the series.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['iron', '+', 'copper sulfate', '→', 'iron sulfate', '+', { text: 'copper', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the nail. Iron is above copper in the reactivity series, so it pushes the copper out of its compound.', show: ['end', 'ans.0'] },
        { say: 'A pink-brown coat of copper forms on the nail, and the blue colour fades as iron sulfate forms. Dip a copper wire into iron sulfate instead, and nothing would happen. Next, you will find out what makes reactions faster.' },
      ],
    },
  ],
};

export default video;
