import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-8-2',
  lessonId: 'ex-8-2',
  title: 'Power and Conflict: My Last Duchess, The Charge of the Light Brigade and Exposure',
  style: 'paper',
  thumbnail: false,
  summary:
    'Three poems from the AQA Power and Conflict cluster: Browning’s “My Last Duchess”, a duke’s chilling monologue; Tennyson’s “The Charge of the Light Brigade”, honouring soldiers who obeyed a mistaken order; and Owen’s “Exposure”, where the cold is deadlier than the enemy. Quotations are from public domain editions, credited in the lesson.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Power and Conflict', md: 'A duke shows a visitor a painting of his late wife.', question: 'What is he really telling us?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Browning', '·', 'Tennyson', '·', 'Owen']] },
      ],
      lines: [
        { say: 'A duke draws back a curtain to show a visitor a painting of his late wife.', show: 'hook' },
        { say: 'This is My Last Duchess by Robert Browning, studied with The Charge of the Light Brigade by Tennyson and Exposure by Wilfred Owen.', show: 'x' },
        { say: 'The duke talks calmly about her smile and her manners. So what is he really telling us?', show: 'hook.question' },
        { say: 'By the end of this video, you will know what each poem is about, its key quotations, and how each one shows power and conflict.' },
      ],
    },
    {
      chapter: 'My Last Duchess',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'My Last Duchess' }, { kind: 'quote', id: 'q', lines: ['I gave commands;', 'Then all smiles stopped together.'], by: 'Robert Browning, “My Last Duchess”' }],
      lines: [
        { show: 'step', say: 'In My Last Duchess, from eighteen forty-two, a duke shows a visitor a portrait of his late wife. Only the duke speaks: it is a dramatic monologue.', caption: 'In My Last Duchess, from 1842, a duke shows a visitor a portrait of his late wife. Only the duke speaks: it is a dramatic monologue.' },
        { say: 'He complains that she smiled at everyone, and valued his ancient name no more than small kindnesses. Then, calmly, he says that he gave commands, and all her smiles stopped.', show: 'q' },
        { say: 'He has had her killed, and now he is arranging his next marriage. His calm voice shows his pride and his abuse of power.' },
      ],
    },
    {
      chapter: 'The Charge of the Light Brigade',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'The Charge of the Light Brigade' }, { kind: 'quote', id: 'q', lines: ['Their’s not to reason why,', 'Their’s but to do and die,'], by: 'Alfred, Lord Tennyson, “The Charge of the Light Brigade”' }],
      lines: [
        { show: 'step', say: 'In eighteen fifty-four, in the Crimean War, a mistaken order sent six hundred cavalrymen charging at the enemy’s guns.', caption: 'In 1854, in the Crimean War, a mistaken order sent six hundred cavalrymen charging at the enemy’s guns.' },
        { say: 'Tennyson, the Poet Laureate, wrote this poem weeks later. Its galloping rhythm imitates the horses.' },
        { say: 'The soldiers’ duty is to obey without question, even to death, and the poem ends by commanding us to honour them. It is a patriotic tribute.', show: 'q' },
      ],
    },
    {
      chapter: 'Exposure',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'Exposure' }, { kind: 'quote', id: 'q', lines: ['Our brains ache, in the merciless iced east winds that knife us', 'But nothing happens.'], by: 'Wilfred Owen, “Exposure”' }],
      lines: [
        { say: 'Wilfred Owen fought in the First World War, and was killed a week before it ended. In Exposure, soldiers wait through a freezing night in the trenches.', show: ['step', 'q'] },
        { say: 'The wind attacks them like a knife: nature is the real enemy. Several stanzas end with the same line, but nothing happens, showing the boredom and futility of the waiting.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Tennyson is not against the war', md: 'He admits someone blundered, but his purpose is to **honour** the soldiers. Owen is the poet who shows war without glory.' }],
      lines: [{ say: 'A common mistake is to call The Charge of the Light Brigade an anti-war poem. Tennyson admits there was a blunder, but he honours the soldiers. Owen is the one who shows war without any glory.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'The duke’s first words are: *“That’s my last Duchess painted on the wall, / Looking as if she were alive.”* What do they suggest?',
          choices: ['That the duke has just painted the portrait himself', 'That his wife is away on a long visit', 'That she was one of his possessions, and is now dead', 'That he is selling the painting to the visitor'],
          answer: 2,
          working: '“My” and “last” suggest a possession in a series, and “as if she were alive” hints at her death.',
        },
      ],
      lines: [
        { say: 'Your turn. The duke begins: that’s my last Duchess painted on the wall, looking as if she were alive. What do his words suggest? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. The word my, and the word last, make her sound like one possession in a series, and as if she were alive hints that she is dead.', show: 'q.answer' },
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
            ['a proud duke', '→', { text: 'a murdered wife', on: true }],
            ['a mistaken order', '→', 'honoured soldiers'],
            ['Exposure', '→', 'the cold kills', '·', 'nothing happens'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In My Last Duchess, a proud duke reveals that he had his wife killed.', show: ['step', 'recap.0'] },
        { say: 'The Charge of the Light Brigade honours soldiers who obeyed a mistaken order.', show: 'recap.1' },
        { say: 'And in Exposure, the cold kills, while nothing happens.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the painting',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the painting', md: 'I gave commands.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['she smiled at everyone', '→', 'commands', '→', { text: 'all smiles stopped', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the painting. The duke complains that his wife smiled at everyone, and was pleased by everything.', show: ['end', 'ans.0'] },
        { say: 'Then he says, I gave commands, and then all smiles stopped together. He had her killed, and he says it as calmly as a remark about the weather.' },
        { say: 'His power lies in giving orders, and the other two poems show orders too: one sends six hundred riders into the guns, and the other leaves soldiers to freeze.' },
      ],
    },
  ],
};

export default video;
