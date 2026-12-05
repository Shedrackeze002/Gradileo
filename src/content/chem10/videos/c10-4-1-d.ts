import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { flaskOnBalance } from './lib/c10-4-figures.ts';
import { openClosed } from './lib/c10-particles.ts';

// Marble chips fizzing in an open beaker and a sealed flask, every particle inside counted.
const both = openClosed('oc', 420);
// Marble chips in acid in an open flask: the reading before and after the fizzing.
const marble = figure('fl', [flaskOnBalance({ readings: [{ id: 'r0', tex: '85.40\\ \\text{g}' }, { id: 'r1', tex: '84.52\\ \\text{g}' }] })], 500);

const video: Explainer = {
  id: 'c10-4-1-d',
  lessonId: 'c10-4-1',
  title: 'Word Equations and Conservation of Mass, Part 4: Open and Closed Containers',
  style: 'paper',
  thumbnailTitle: 'Open and Closed Containers',
  thumbnail: 'oc',
  summary:
    'Mass is conserved in every reaction, but in an open container a balance does not always show it: the mass falls when a gas escapes and rises when a gas from the air is taken in. In a sealed container the reading never changes.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Open and closed systems', md: 'Fizzing marble on a balance reads less. Heated magnesium reads more.', question: 'Is mass lost in one and made in the other?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['marble + acid', '↓', '·', 'magnesium heated', '↑']] },
      ],
      lines: [
        { say: 'Put fizzing marble chips on a balance, and the reading falls.', show: 'hook' },
        { say: 'Heat magnesium in a crucible, and the reading rises.', show: 'x' },
        { say: 'So is mass destroyed in one reaction, and made in the other?', show: 'hook.question' },
        { say: 'By the end of this part, you will see why mass is conserved in every reaction, even when the balance seems to disagree.' },
      ],
    },
    {
      chapter: 'Closed and open systems',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'closed and open systems' }, both],
      right: [
        { kind: 'callout', id: 'closed', tone: 'definition', title: 'Closed system', md: 'Such as a sealed flask: no substance can get in or out, so the total mass **never changes**.' },
        { kind: 'callout', id: 'open', tone: 'definition', title: 'Open system', md: 'Such as an open beaker: a gas can **escape** into the air or be **taken in** from it.' },
      ],
      lines: [
        { say: 'In a closed system, such as a sealed flask, no substance can get in or out. So the total mass never changes.', show: ['step', 'closed', 'oc', 'oc.labels', 'oc.tally'], focus: 'oc.s' },
        { say: 'In an open system, such as an open beaker, a gas can escape into the air, or be taken in from it.', show: 'open', focus: 'oc.o' },
        { say: 'Watch marble chips fizz in both, with every particle inside counted. In the open beaker, the gas bubbles out of the top, and the count falls. In the sealed flask, the gas is trapped, and the count stays the same.', play: 'oc.fizz' },
        { say: 'Mass is conserved in every reaction. But in an open container, a balance does not always show it.' },
      ],
    },
    {
      chapter: 'Marble chips on a balance',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'marble chips on a balance' }, marble],
      right: [
        { kind: 'text', id: 'q', size: 'md', md: 'An open flask of acid with marble chips reads $85.40\\ \\text{g}$. When the fizzing stops, it reads $84.52\\ \\text{g}$.' },
        { kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['85.40 - 84.52 = 0.88\\ \\text{g}'] },
        { kind: 'callout', id: 'k', tone: 'key', title: 'The mass falls', md: 'when a product is a gas that **escapes**: $0.88\\ \\text{g}$ of carbon dioxide left the flask.' },
      ],
      lines: [
        { say: 'A flask of dilute hydrochloric acid stands open on a balance. Marble chips are added, and the reading is 85.40 grams.', show: ['step', 'fl.balance', 'fl.flask', 'fl.acid', 'fl.chips', 'fl.r0', 'q'] },
        { say: 'The chips fizz as carbon dioxide forms and bubbles out of the open neck. When the fizzing stops, the balance reads 84.52 grams.', show: ['fl.bubbles', 'fl.gas', 'fl.r1'], hide: 'fl.r0' },
        { say: 'The mass fell by 85.40 minus 84.52, which is 0.88 grams.', show: 'm', focus: 'm' },
        { say: 'No atoms were destroyed: 0.88 grams of carbon dioxide left the flask as a gas. In a sealed flask, the reading would have stayed at 85.40 grams.', show: 'k' },
      ],
    },
    {
      chapter: 'Heating magnesium',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'heating magnesium' },
        { kind: 'text', id: 'q', size: 'md', md: 'A crucible, its lid and some magnesium have a mass of $25.62\\ \\text{g}$. The magnesium is heated, with the lid lifted now and then to let air in, until it has all turned into magnesium oxide. The mass is then $25.86\\ \\text{g}$.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['25.86 - 25.62 = 0.24\\ \\text{g of oxygen}'] },
        { kind: 'callout', id: 'k', tone: 'key', title: 'The mass rises', md: 'when a reactant is a gas from the air: the oxide holds the metal’s mass **plus** the oxygen’s.' },
      ],
      lines: [
        { say: 'The mass can rise, too. A crucible, its lid and some magnesium ribbon have a mass of 25.62 grams.', show: ['step', 'q'] },
        { say: 'The magnesium is heated strongly, with the lid lifted now and then to let air in, until it has all turned into magnesium oxide. The mass is then 25.86 grams.' },
        { say: 'The mass rose by 25.86 minus 25.62, which is 0.24 grams. The only thing that could have come in is oxygen from the air.', show: 'm', focus: 'm' },
        { say: 'That oxygen combined with the magnesium, so the magnesium oxide holds the mass of the magnesium plus the mass of the oxygen.', show: 'k' },
      ],
    },
    {
      chapter: 'Mass is never destroyed',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'mass is never destroyed' }, { kind: 'callout', id: 'oops', tone: 'mistake', title: '“The mass went down, so mass was destroyed”', md: 'A gas does have mass; it has simply **escaped** from the container. Repeat the reaction in a sealed flask and the reading does not change at all.' }],
      lines: [
        { say: 'When the reading on a balance falls, it is tempting to say the reaction destroyed some mass, or that gases have no mass. Neither is true.', show: ['step', 'oops'] },
        { say: 'A gas does have mass. It has simply escaped from the container. Repeat the reaction in a sealed flask, and the reading does not change at all.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Copper powder in an open dish is heated in air until it has all turned into black copper(II) oxide. The dish and its contents have a mass of $32.40\\ \\text{g}$ at the start and $32.72\\ \\text{g}$ at the end. Which statement is correct?',
          choices: [
            '$0.32\\ \\text{g}$ of copper was made by the heating.',
            '$0.32\\ \\text{g}$ of oxygen from the air combined with the copper.',
            '$0.32\\ \\text{g}$ of mass was created, because hot substances weigh more.',
            'Mass was destroyed: the copper lost $0.32\\ \\text{g}$.',
          ],
          answer: 1,
          working: 'The mass rose by $32.72 - 32.40 = 0.32\\ \\text{g}$. No atoms are made or destroyed: oxygen from the air combined with the copper.',
        },
      ],
      lines: [
        { say: 'Your turn. Copper powder in an open dish is heated in air until it has all turned into copper two oxide. The dish and contents have a mass of 32.40 grams at the start, and 32.72 grams at the end. Which statement is correct? Pause the video and try it.', caption: 'Your turn. Copper powder in an open dish is heated in air until it has all turned into copper(II) oxide. The dish and contents have a mass of 32.40 grams at the start, and 32.72 grams at the end. Which statement is correct? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. The mass rose by 0.32 grams, and since no atoms are made, oxygen from the air must have combined with the copper. The other choices break the law of conservation of mass.', show: 'q.answer' },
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
            ['closed', '→', 'nothing in or out', '→', 'no change'],
            ['open', '→', 'gas escapes', '→', 'mass falls'],
            ['gas taken in', '→', { text: 'mass rises', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a closed container, nothing gets in or out, so the mass never changes.', show: ['step', 'recap.0'] },
        { say: 'In an open container, the mass falls when a gas escapes, as carbon dioxide does from marble chips in acid.', show: 'recap.1' },
        { say: 'And it rises when a gas from the air is taken in, as oxygen is by a metal heated in air.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the balance',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the balance', md: 'Gases go out, or come in.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['CO₂ escapes', '→', 'reads less', '·', 'O₂ joins', '→', { text: 'reads more', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the balance. With the marble chips, carbon dioxide escapes into the air, so the balance reads less, though the gas still has its mass.', show: ['end', 'ans.0'] },
        { say: 'With the magnesium, oxygen from the air joins it, so the balance reads more. In a sealed container neither reading would change. That completes this lesson on word equations and conservation of mass.' },
      ],
    },
  ],
};

export default video;
