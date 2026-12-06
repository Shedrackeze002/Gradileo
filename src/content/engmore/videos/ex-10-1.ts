import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-10-1',
  lessonId: 'ex-10-1',
  title: 'An Inspector Calls',
  style: 'paper',
  thumbnail: false,
  summary:
    'J. B. Priestley’s play, first performed in 1945 and set in 1912: an inspector shows each member of the wealthy Birling family their part in a young woman’s death. Its key moments, discussed in our own words, show social responsibility, class and the hope Priestley places in the young.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'An Inspector Calls', md: 'A family celebration, interrupted by a police inspector.', question: 'Who is responsible for a young woman’s death?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['J. B. Priestley', '·', 'first performed 1945']] },
      ],
      lines: [
        { say: 'A wealthy family is celebrating an engagement when a police inspector arrives with news of a young woman’s death.', show: 'hook' },
        { say: 'An Inspector Calls is a play by J. B. Priestley, first performed in nineteen forty-five. It is still in copyright, so this video tells its story in our own words.', caption: 'An Inspector Calls is a play by J. B. Priestley, first performed in 1945. It is still in copyright, so this video tells its story in our own words.', show: 'x' },
        { say: 'One by one, the Inspector questions each member of the family. So who is responsible for her death?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the story and its characters, how the play uses dramatic irony, and the time it was written in.' },
      ],
    },
    {
      chapter: 'The plot',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the plot' }, { kind: 'bullets', id: 'b', items: ['A celebration, and a visitor', 'Each family member confesses', 'The Inspector’s warning', 'A final telephone call'] }],
      lines: [
        { say: 'In nineteen twelve, the wealthy Birlings celebrate their daughter Sheila’s engagement to Gerald. An inspector arrives: a young woman has died.', caption: 'In 1912, the wealthy Birlings celebrate their daughter Sheila’s engagement to Gerald. An inspector arrives: a young woman has died.', show: ['step', 'b.0'] },
        { say: 'One by one, he shows that each of them helped to ruin her: Mr Birling sacked her, Sheila had her dismissed, Gerald and Eric used her, and Mrs Birling refused her help.', show: 'b.1' },
        { say: 'He warns them that people are responsible for each other, and leaves.', show: 'b.2' },
        { say: 'The family discover he may not be a real inspector. Then the telephone rings: a girl has died, and an inspector is on his way.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Dramatic irony',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'dramatic irony' }, { kind: 'callout', id: 'c', tone: 'definition', title: 'Dramatic irony', md: 'The audience knows something that a character does not.' }],
      lines: [
        { say: 'At dinner, Mr Birling confidently predicts that there will be no war, and that the Titanic cannot sink.', show: ['step', 'c'] },
        { say: 'The audience in nineteen forty-five knew he was wrong about both, so they cannot trust his views about society either.', caption: 'The audience in 1945 knew he was wrong about both, so they cannot trust his views about society either.' },
      ],
    },
    {
      chapter: 'Context',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'context' }, { kind: 'bullets', id: 'ctx', items: ['Set in 1912, before two world wars', 'Written in 1945, as Britain rebuilt', 'Priestley was a socialist'] }],
      lines: [
        { say: 'Priestley set the play in the comfortable years before two world wars.', show: ['step', 'ctx.0'] },
        { say: 'But he wrote it as Britain was deciding what kind of country to build after the second.', show: 'ctx.1' },
        { say: 'He was a socialist. Mr Birling speaks for selfishness; the Inspector speaks for social responsibility.', show: 'ctx.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'When the Inspector seems to be a hoax, Mr and Mrs Birling celebrate, but Sheila and Eric stay ashamed. What does this suggest?',
          choices: ['The young can change, but the old refuse to', 'Sheila and Eric are afraid of the police', 'The parents were right all along', 'The family will now be friends with the Inspector'],
          answer: 0,
          working: 'Priestley places his hope in the young, who have learned from the evening.',
        },
      ],
      lines: [
        { say: 'Your turn. When the Inspector seems to be a hoax, the parents celebrate, but Sheila and Eric stay ashamed. What does this suggest? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is choice A. The young have learned, but the old refuse to. Priestley places his hope in the young.', show: 'q.answer' },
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
            ['the message', '=', { text: 'social responsibility', on: true }],
            ['a wealthy family', '→', 'power over a working woman'],
            ['the young', '→', 'willing to change'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The play’s message is social responsibility.', show: ['step', 'recap.0'] },
        { say: 'It shows a wealthy family using their power over a working woman.', show: 'recap.1' },
        { say: 'And it places its hope in the young, who are willing to change.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the question',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the question', md: 'Every one of them played a part.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['father', '·', 'mother', '·', 'daughter', '·', 'son', '·', 'fiancé'], [{ text: 'all responsible', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the question. Each member of the family did something that pushed the young woman closer to despair.', show: ['end', 'ans.0'] },
        { say: 'The Inspector’s answer is that they all share the blame, because people are responsible for one another.', show: 'ans.1' },
        { say: 'The parents refuse to learn that lesson, while their son and daughter accept it. Priestley puts his hope in the young.' },
      ],
    },
  ],
};

export default video;
