import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-5-2',
  lessonId: 'ex-5-2',
  title: 'Dr Jekyll and Mr Hyde',
  style: 'paper',
  thumbnail: false,
  summary:
    'Stevenson’s novella of 1886 is a mystery told through Utterson, solved only by Lanyon’s letter and Jekyll’s statement: a respected doctor has made a drug that separates his evil self as Hyde. Its quotations show duality, reputation, repression and the primitive, set against Victorian respectability and fears of degeneration.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Dr Jekyll and Mr Hyde', md: 'A respected doctor drinks a potion and becomes another man.', question: 'Who is the real Dr Jekyll?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Robert Louis Stevenson', '·', '1886']] },
      ],
      lines: [
        { say: 'A respected London doctor makes a drug that turns him into another man.', show: 'hook' },
        { say: 'As that other man he can do whatever he likes, without risking his good name. Robert Louis Stevenson published the story in eighteen eighty-six.', caption: 'As that other man he can do whatever he likes, without risking his good name. Robert Louis Stevenson published the story in 1886.', show: 'x' },
        { say: 'The doctor is kind and respectable, and the other man is cruel and violent. So who is the real Dr Jekyll?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the story and its characters, the key quotations, and the time it was written in.' },
      ],
    },
    {
      chapter: 'A mystery',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'a mystery' },
        {
          kind: 'bullets',
          id: 'b',
          items: ['Utterson investigates the strange Mr Hyde', 'Hyde murders Sir Danvers Carew', 'Lanyon dies after a shock', 'Utterson and Poole find Hyde dead', 'Two letters reveal the truth'],
        },
      ],
      lines: [
        { say: 'The story is told as a mystery. We follow Utterson, a loyal lawyer, as he tries to understand why his friend Jekyll has left everything to Hyde.', show: ['step', 'b.0'] },
        { say: 'Hyde beats an old man, Sir Danvers Carew, to death in the street.', show: 'b.1' },
        { say: 'Lanyon, another doctor, has a terrible shock and dies.', show: 'b.2' },
        { say: 'Utterson and the butler Poole break into Jekyll’s room, and find Hyde dead.', show: 'b.3' },
        { say: 'Only the last two chapters, Lanyon’s letter and Jekyll’s own statement, reveal that Jekyll and Hyde are one man.', show: 'b.4' },
      ],
    },
    {
      chapter: 'Less than human',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'less than human' },
        { kind: 'text', id: 'q1', md: '*“It wasn’t like a man; it was like some damned Juggernaut.”*' },
        { kind: 'text', id: 'q2', md: '*“Something troglodytic, shall we say?”*' },
      ],
      lines: [
        { say: 'Enfield describes Hyde trampling a young girl as like a Juggernaut, an unstoppable machine. From the start, Hyde seems less than human.', show: ['step', 'q1'] },
        { say: 'Utterson calls him troglodytic, like a cave-dweller. Hyde seems a throwback to something primitive.', show: 'q2' },
      ],
    },
    {
      chapter: 'Duality',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'duality' },
        { kind: 'text', id: 'q', md: '*“man is not truly one, but truly two.”*' },
        { kind: 'callout', id: 'c', tone: 'key', title: 'Repression', md: '*“My devil had been long caged, he came out roaring.”*' },
      ],
      lines: [
        { say: 'In his statement, Jekyll explains that man is not truly one, but truly two. Everyone is a mixture of good and evil, and the drug separated his evil out completely.', show: ['step', 'q'] },
        { say: 'Because he held his desires down for so long, they burst out more violently. His devil had been long caged, and came out roaring.', show: 'c' },
      ],
    },
    {
      chapter: 'Context',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'context' }, { kind: 'callout', id: 'c', tone: 'definition', title: 'Respectability', md: 'Victorian gentlemen were judged by their reputation. A scandal could ruin them, so many kept their private lives **secret**.' }],
      lines: [
        { say: 'Victorian gentlemen were judged by their respectability. A scandal could ruin them, so many kept their private lives secret, as Jekyll does through Hyde.', show: ['step', 'c'] },
        { say: 'Darwin’s theory of evolution also made some readers fear that people could slip back into a primitive state. That fear is in every ape-like description of Hyde.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Hyde is not a separate villain', md: 'Hyde is part of Jekyll, and Jekyll **enjoyed** being Hyde. The evil was in the respectable man all along.' }],
      lines: [{ say: 'A common mistake is to see Hyde as a separate villain. Hyde is part of Jekyll, and Jekyll enjoyed being him. That is the real horror: the evil was in the respectable man all along.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Jekyll tells Utterson: *“the moment I choose, I can be rid of Mr. Hyde.”* Why is this line important?',
          choices: ['Jekyll plans to have Hyde arrested', 'Hyde is only a lodger in Jekyll’s house', 'Jekyll is tired of Hyde’s company', 'It is dramatic irony: Hyde will soon control Jekyll'],
          answer: 3,
          working: 'Jekyll believes he controls his darker self; later Hyde appears without the drug.',
        },
      ],
      lines: [
        { say: 'Your turn. Jekyll tells Utterson, the moment I choose, I can be rid of Mister Hyde. Why is this line important? Pause the video and try it.', caption: 'Your turn. Jekyll tells Utterson, “the moment I choose, I can be rid of Mr. Hyde.” Why is this line important? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Jekyll believes he controls his darker self, but later Hyde appears without the drug. It is dramatic irony.', show: 'q.answer' },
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
            ['a mystery', '→', 'solved by two letters'],
            ['Hyde', '→', 'machine', '·', 'cave-dweller', '·', 'ape'],
            ['everyone', '=', { text: 'good and evil mixed', on: true }],
            ['respectability', '·', 'secrecy', '·', 'Darwin'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The story is a mystery, solved by Lanyon’s letter and Jekyll’s statement at the end.', show: ['step', 'recap.0'] },
        { say: 'Hyde is described as a machine, a cave-dweller and an ape: less than human.', show: 'recap.1' },
        { say: 'Jekyll shows that everyone is a mixture of good and evil.', show: 'recap.2' },
        { say: 'And the novella grows from Victorian respectability, secrecy, and fears raised by Darwin.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to Jekyll',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to Jekyll', md: 'Jekyll was never only good.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['man is not truly one', '→', { text: 'but truly two', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the question. In his final statement, Jekyll writes that man is not truly one, but truly two.', show: ['end', 'ans.0'] },
        { say: 'Hyde was not a stranger the potion created. He was the part of Jekyll that Jekyll had always hidden, set free.' },
        { say: 'So the real Dr Jekyll is both men at once, and Stevenson suggests that his respectable readers might be too.' },
      ],
    },
  ],
};

export default video;
