import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-9-3',
  lessonId: 'ex-9-3',
  title: 'Love and Relationships: the Modern Poems',
  style: 'paper',
  thumbnail: false,
  summary:
    'The nine more recent poems of the AQA Love and Relationships cluster, described in our own words because they are still in copyright: poems of parents and children, of grandparents and memory, and of romantic love. Each poem’s first publication is credited in the lesson.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Love and Relationships', md: 'Parents, grandparents and partners.', question: 'How many kinds of love can poems show?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['nine modern poems', '·', 'still in copyright']] },
      ],
      lines: [
        { say: 'Nine poems in the Love and Relationships cluster were written since the nineteen sixties.', show: 'hook' },
        { say: 'They are still in copyright, so this video describes them in our own words, and does not quote them. Read the full poems in your anthology as you go.', show: 'x' },
        { say: 'Some are about parents and children, some about grandparents and memory, and some about couples. So how many kinds of love can poems show?', show: 'hook.question' },
        { say: 'By the end of this video, you will know what each poem is about, and how to group them for comparison in an exam.' },
      ],
    },
    {
      chapter: 'Parents and children',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'parents and children' }, { kind: 'bullets', id: 'b', items: ['Walking Away: Cecil Day-Lewis', 'Follower: Seamus Heaney', 'Mother, any distance: Simon Armitage', 'Before You Were Mine: Carol Ann Duffy'] }],
      lines: [
        { say: 'In Walking Away, a father remembers watching his young son walk away from him, and accepts that a loving parent must allow a child to leave.', show: ['step', 'b.0'] },
        { say: 'In Follower, Heaney remembers stumbling behind his father’s plough. Now his old father stumbles behind him.', show: 'b.1' },
        { say: 'In Mother, any distance, a son measures his new home while his mother holds the tape, a bond he must stretch to leave.', show: 'b.2' },
        { say: 'And in Before You Were Mine, a daughter imagines her mother’s glamorous youth, before she was born.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Grandparents and memory',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'grandparents and memory' }, { kind: 'bullets', id: 'b', items: ['Eden Rock: Charles Causley', 'Climbing My Grandfather: Andrew Waterhouse'] }],
      lines: [
        { say: 'In Eden Rock, a speaker pictures his dead parents young again, at a picnic by a stream, calling him to cross over.', show: ['step', 'b.0'] },
        { say: 'In Climbing My Grandfather, the whole poem is one extended metaphor: the grandfather is a mountain to be climbed.', show: 'b.1' },
      ],
    },
    {
      chapter: 'Romantic love',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'romantic love' }, { kind: 'bullets', id: 'b', items: ['Winter Swans: Owen Sheers', 'Singh Song!: Daljit Nagra', 'Letters from Yorkshire: Maura Dooley'] }],
      lines: [
        { say: 'In Winter Swans, a couple who have argued see two swans, which pair for life, and find their hands joined again.', show: ['step', 'b.0'] },
        { say: 'In Singh Song, a young shopkeeper keeps leaving the shop to be with his new wife.', show: 'b.1' },
        { say: 'And in Letters from Yorkshire, two people living very different lives stay close through their letters.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which two poems show a parent letting a child go?',
          choices: ['Winter Swans and Singh Song!', 'Eden Rock and Letters from Yorkshire', 'Walking Away and Mother, any distance', 'Follower and Climbing My Grandfather'],
          answer: 2,
          working: 'In both, a child leaves: Day-Lewis writes as the parent, Armitage as the son.',
        },
      ],
      lines: [
        { say: 'Your turn. Which two poems show a parent letting a child go? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. In Walking Away and Mother, any distance, a child leaves. Day-Lewis writes from the parent’s side, and Armitage from the son’s.', show: 'q.answer' },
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
            ['four poems', '→', 'parents and children'],
            ['two poems', '→', 'memory and the generations'],
            ['three poems', '→', { text: 'romantic love', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Four poems explore parents and children.', show: ['step', 'recap.0'] },
        { say: 'Two explore memory and the generations before us.', show: 'recap.1' },
        { say: 'And three celebrate romantic love, across arguments, cultures and distance.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the question',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the question', md: 'Love that holds on, and love that lets go.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['a child leaving', '·', 'a parent remembered', '·', 'a couple reunited']] },
      ],
      lines: [
        { say: 'Now back to the question. Many of these poems show the same tension, between holding on and letting go.', show: ['end', 'ans.0'] },
        { say: 'A father watches his son walk away. A son stretches the tape measure his mother is holding. A couple who have argued find their hands joined again.' },
        { say: 'In the exam, pick a second poem that shares that tension, and compare how each poet shows it.' },
      ],
    },
  ],
};

export default video;
