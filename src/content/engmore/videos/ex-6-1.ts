import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-6-1',
  lessonId: 'ex-6-1',
  title: 'Frankenstein',
  style: 'paper',
  thumbnail: false,
  summary:
    'Mary Shelley’s Gothic novel, a story within a story, follows Victor Frankenstein as he gives life to a creature and abandons it in horror. Its key quotations show dangerous knowledge, a creator’s failed duty, rejection and revenge, drawing on the science of galvanism and the myth of Prometheus.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Frankenstein', md: 'A scientist gives life to a body, and then runs from it in horror.', question: 'Who is the real monster?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Mary Shelley', '·', '1818']] },
      ],
      lines: [
        { say: 'A young scientist, Victor Frankenstein, discovers how to give life to a body that he has built himself.', show: 'hook' },
        { say: 'The moment it opens its eyes, he runs from it in horror and leaves it alone in the world. Mary Shelley published Frankenstein in eighteen eighteen.', caption: 'The moment it opens its eyes, he runs from it in horror and leaves it alone in the world. Mary Shelley published Frankenstein in 1818.', show: 'x' },
        { say: 'The creature goes on to kill the people Victor loves. So who is the real monster, the creature, or the man who made him?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the story and its characters, the key quotations, and the time it was written in.' },
      ],
    },
    {
      chapter: 'A story within a story',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'a story within a story' }, { kind: 'bullets', id: 'b', items: ['Walton’s letters, from the Arctic', 'Victor’s story', 'The creature’s story, at the centre'] }],
      lines: [
        { say: 'The novel is a frame narrative. The explorer Walton writes letters to his sister.', show: ['step', 'b.0'] },
        { say: 'Inside them, Victor tells how he built the creature, abandoned it, and lost his brother William, his friend Clerval and his bride Elizabeth to its revenge.', show: 'b.1' },
        { say: 'And at the centre, the creature tells his own story: how he learned to speak, and how everyone he met rejected him.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Dangerous knowledge',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'dangerous knowledge' },
        { kind: 'text', id: 'q1', md: '*“A new species would bless me as its creator and source”*' },
        { kind: 'text', id: 'q2', md: '*“the beauty of the dream vanished, and breathless horror and disgust filled my heart.”*' },
      ],
      lines: [
        { say: 'Victor dreamed that a new species would bless him as its creator. He wanted to be worshipped, so his science is driven by pride.', show: ['step', 'q1'] },
        { say: 'But the moment the creature opens its eyes, Victor is filled with horror and disgust. He judges it by its looks before it has done anything.', show: 'q2' },
      ],
    },
    {
      chapter: 'Rejection and revenge',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'rejection and revenge' },
        { kind: 'text', id: 'q', md: '*“I was benevolent and good; misery made me a fiend.”*' },
        { kind: 'callout', id: 'c', tone: 'key', title: 'His threat', md: '*“if I cannot inspire love, I will cause fear”*' },
      ],
      lines: [
        { say: 'The creature tells Victor that he was born good, and misery made him a fiend. Cruelty and loneliness changed him.', show: ['step', 'q'] },
        { say: 'Refused a companion, he turns to revenge: if he cannot inspire love, he will cause fear.', show: 'c' },
      ],
    },
    {
      chapter: 'Context',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'context' }, { kind: 'callout', id: 'c', tone: 'definition', title: 'Galvanism', md: 'Experiments of Shelley’s time that made the muscles of dead animals twitch with **electricity**.' }],
      lines: [
        { say: 'Scientists of Shelley’s time made dead animals twitch with electric currents. Some wondered if electricity was the spark of life.', show: ['step', 'c'] },
        { say: 'The subtitle, The Modern Prometheus, compares Victor to the Titan who stole fire from the gods, and was punished for it.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'The creature is not called Frankenstein', md: 'Frankenstein is **Victor**, the creator. The creature is never given a name.' }],
      lines: [{ say: 'A common mistake is to call the creature Frankenstein. Frankenstein is Victor, the creator. The creature is never even given a name, which is part of how he is rejected.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'The creature says: *“I ought to be thy Adam, but I am rather the fallen angel”*. What does he mean?',
          choices: ['He is more powerful than any man', 'He has sinned like Adam and wants forgiveness', 'He should have been loved by his maker, but was cast out for no wrong', 'He wants to become a priest'],
          answer: 2,
          working: 'Adam was made and loved by God; the fallen angel, Satan, was cast out of heaven.',
        },
      ],
      lines: [
        { say: 'Your turn. The creature tells Victor, I ought to be thy Adam, but I am rather the fallen angel. What does he mean? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. Adam was made and loved by God. The fallen angel was cast out. The creature should have been loved by his maker, but Victor cast him out for no wrong he had done.', show: 'q.answer' },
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
            ['Walton', '→', 'Victor', '→', { text: 'the creature', on: true }],
            ['pride', '→', 'ambition', '→', 'abandonment'],
            ['born good', '→', 'rejected', '→', 'revenge'],
            ['galvanism', '·', 'Prometheus'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The novel is a story within a story: Walton, then Victor, then the creature at the centre.', show: ['step', 'recap.0'] },
        { say: 'Victor’s ambition is driven by pride, and he abandons what he made.', show: 'recap.1' },
        { say: 'The creature is born good, but rejection turns him to revenge.', show: 'recap.2' },
        { say: 'And the novel draws on the science of galvanism and the myth of Prometheus.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the question',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the question', md: 'Made a monster by the man who made him.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Victor', '→', 'creates', '→', 'abandons', '·', 'creature', '→', { text: 'rejected', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the question. The creature begins gentle and kind. He helps a poor family in secret, and learns to read.', show: ['end', 'ans.0'] },
        { say: 'But everyone who sees him screams or attacks him, beginning with Victor himself, and only then does he turn to revenge.' },
        { say: 'Shelley lets us blame both. The creature does terrible things, but Victor made a life and refused to take responsibility for it.' },
      ],
    },
  ],
};

export default video;
