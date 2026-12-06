import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-9-1',
  lessonId: 'ex-9-1',
  title: 'Love and Relationships: When We Two Parted, Love’s Philosophy and Porphyria’s Lover',
  style: 'paper',
  thumbnail: false,
  summary:
    'Three poems from the AQA Love and Relationships cluster: Byron’s “When We Two Parted”, the pain of a secret affair’s end; Shelley’s “Love’s Philosophy”, an argument for love from nature; and Browning’s “Porphyria’s Lover”, a monologue by a man who kills to possess. Quotations are from public domain editions, credited in the lesson.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Love and Relationships', md: 'Heartbreak, longing, and a love that turns to murder.', question: 'Can love become dangerous?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Byron', '·', 'Shelley', '·', 'Browning']] },
      ],
      lines: [
        { say: 'Three poems from the nineteenth century, all about love, and none of them happy.', show: 'hook' },
        { say: 'When We Two Parted by Lord Byron mourns a secret love. Love’s Philosophy by Percy Shelley begs for a kiss. And in Porphyria’s Lover by Robert Browning, a man kills the woman he loves.', show: 'x' },
        { say: 'Each speaker wants something from the person they love. So can love become dangerous?', show: 'hook.question' },
        { say: 'By the end of this video, you will know what each poem is about, its key quotations, and how each speaker shows love.' },
      ],
    },
    {
      chapter: 'When We Two Parted',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'When We Two Parted' }, { kind: 'quote', id: 'q', lines: ['When we two parted', 'In silence and tears,', 'Half broken-hearted', 'To sever for years,'], by: 'Lord Byron, “When We Two Parted”' }],
      lines: [
        { say: 'In When We Two Parted, from eighteen sixteen, Byron remembers the end of a secret love affair.', caption: 'In When We Two Parted, from 1816, Byron remembers the end of a secret love affair.', show: ['step', 'q'] },
        { say: 'Sever makes the parting sound like a cut. Now he hears gossip about her, and shares her shame, but must grieve alone.' },
        { say: 'The poem ends as it began, with silence and tears: his pain has not changed.' },
      ],
    },
    {
      chapter: 'Love’s Philosophy',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'Love’s Philosophy' }, { kind: 'quote', id: 'q', lines: ['What is all this sweet work worth', 'If thou kiss not me?'], by: 'Percy Bysshe Shelley, “Love’s Philosophy”' }],
      lines: [
        { say: 'In Love’s Philosophy, Shelley’s speaker argues that everything in nature joins together: rivers mingle with the sea, and the waves embrace.', show: ['step', 'q'] },
        { say: 'So why will she not kiss him? The question is never answered, which suggests that his longing is not returned.' },
      ],
    },
    {
      chapter: 'Porphyria’s Lover',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'Porphyria’s Lover' }, { kind: 'quote', id: 'q', lines: ['That moment she was mine, mine, fair,', 'Perfectly pure and good:'], by: 'Robert Browning, “Porphyria’s Lover”' }],
      lines: [
        { say: 'In Porphyria’s Lover, a man describes a stormy night, when the woman he loves comes to his cottage and tells him she loves him.', show: ['step', 'q'] },
        { say: 'He repeats the word mine. He wants to keep that perfect moment for ever, so he strangles her with her own hair.' },
        { say: 'It is a dramatic monologue. We only hear the killer, and his calm, reasonable voice makes him more frightening.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: '“Porphyria’s Lover” opens: *“The rain set early in to-night, / The sullen wind was soon awake”*. What does the weather do?',
          choices: ['It shows that Porphyria will not visit', 'It sets a cheerful, romantic scene', 'It explains why the cottage is cold', 'It reflects the speaker’s dark mood'],
          answer: 3,
          working: 'This is pathetic fallacy: the sullen storm mirrors the speaker’s mind.',
        },
      ],
      lines: [
        { say: 'Your turn. The poem opens: the rain set early in tonight, the sullen wind was soon awake. What does the weather do? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. This is pathetic fallacy: the sullen storm reflects the speaker’s dark mood, and warns us of what is to come.', show: 'q.answer' },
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
            ['Byron', '→', 'the lasting pain of a secret love'],
            ['Shelley', '→', 'nature argues for a kiss'],
            ['Browning', '→', { text: 'the wish to possess', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Byron writes of the lasting pain of a secret love.', show: ['step', 'recap.0'] },
        { say: 'Shelley uses nature to argue for a kiss that never comes.', show: 'recap.1' },
        { say: 'And Browning’s speaker shows the dark side of desire: the wish to possess.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to Porphyria',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to Porphyria', md: 'To keep a moment, he ends a life.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['wanting', '→', 'possessing', '→', { text: 'murder', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the question. Porphyria comes in from the storm and shows her lover that she loves him.', show: ['end', 'ans.0'] },
        { say: 'He wants that perfect moment to last for ever, so he winds her long hair around her throat and strangles her. Then he sits with her all night, calm, and notes that God has not said a word.' },
        { say: 'Byron and Shelley long for love that they cannot have. Browning shows where longing ends when it turns into the wish to own another person.' },
      ],
    },
  ],
};

export default video;
