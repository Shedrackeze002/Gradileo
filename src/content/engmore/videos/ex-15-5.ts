import type { Explainer } from '@/video/script.ts';

// Sophocles' Antigone, made for a viewer who asked for it. Every quotation is from R. C. Jebb's
// translation (1891), in the public domain, as given by the Internet Classics Archive and credited in
// the lesson.

const video: Explainer = {
  id: 'ex-15-5',
  lessonId: 'ex-15-5',
  title: 'Sophocles’ Antigone',
  style: 'paper',
  thumbnail: false,
  summary:
    'Sophocles’ tragedy Antigone: a sister who buries her brother against the king’s order, and a king who learns too late. We follow the plot and the characters, read the key lines in R. C. Jebb’s public domain translation, and explain the themes of law and conscience, family, pride and power, and why many readers see Creon as the tragic hero.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Antigone', md: 'The king says: leave him unburied. The gods say: bury him.', question: 'Which law should Antigone obey?' },
        { kind: 'cards', id: 'hx', size: 'md', rows: [['Sophocles', '·', 'Athens', '·', 'about 441 BC']] },
      ],
      lines: [
        { say: 'Two brothers have just killed each other in a war for the city of Thebes. The new king, Creon, orders that one of them must lie unburied, food for the dogs and birds.', show: 'hook' },
        { say: 'Their sister Antigone believes that the gods demand burial for every dead person. Sophocles’ tragedy was first performed in Athens about two and a half thousand years ago.', show: 'hx' },
        { say: 'So which law should she obey, the king’s or the gods’?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the story and its characters, the key lines, the big themes, and who the real tragic hero might be.' },
      ],
    },
    {
      chapter: 'The story before the play',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 1, label: 'the story before the play' },
        { kind: 'cards', id: 'fam', size: 'md', rows: [['Oedipus'], ['Eteocles', '⚔', 'Polyneices'], ['Antigone', '·', 'Ismene'], [{ text: 'Creon, their uncle, is king', on: true }]] },
      ],
      lines: [
        { say: 'The audience already knew this family. Their father was Oedipus, the king of Thebes who fell from power.', show: ['step', 'fam.0'] },
        { say: 'His sons Eteocles and Polyneices fought for the throne. Eteocles defended the city, Polyneices attacked it with a foreign army, and they killed each other in one battle.', show: 'fam.1' },
        { say: 'Their sisters, Antigone and Ismene, are left alive.', show: 'fam.2' },
        { say: 'Their uncle Creon becomes king. He buries Eteocles with honour and forbids anyone to bury Polyneices, on pain of death.', show: 'fam.3' },
      ],
    },
    {
      chapter: 'The plot',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 2, label: 'the plot' },
        { kind: 'bullets', id: 'b', items: ['Antigone buries her brother; Ismene will not help', 'Caught, she defies Creon to his face', 'Haemon pleads; Teiresias warns', 'Creon gives way, too late'] },
      ],
      lines: [
        { say: 'Antigone asks Ismene to help her bury their brother. Ismene is too afraid, so Antigone does it alone, sprinkling dust over the body.', show: ['step', 'b.0'] },
        { say: 'The guards catch her, and she tells Creon to his face that she did it on purpose. He condemns her to be shut alive in a rocky tomb.', show: 'b.1' },
        { say: 'Creon’s son Haemon, who is engaged to Antigone, pleads for her life. Then the blind prophet Teiresias warns that the gods are angry.', show: 'b.2' },
        { say: 'Creon gives way at last, but too late. Antigone has hanged herself, Haemon kills himself beside her, and Creon’s wife Eurydice takes her own life.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Two kinds of law',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 3, label: 'two kinds of law' },
        { kind: 'quote', id: 'q1', lines: ['nor deemed I that thy decrees were of such force,', 'that a mortal could override the unwritten', 'and unfailing statutes of heaven.'], by: 'Antigone, in Jebb’s translation' },
        { kind: 'cards', id: 'law', size: 'md', rows: [['Creon', '→', 'the law of the city'], ['Antigone', '→', { text: 'the laws of the gods', on: true }]] },
      ],
      lines: [
        { say: 'When Creon asks how she dared to break his law, Antigone answers that no king’s decree can override the unwritten and unfailing statutes of heaven.', show: ['step', 'q1'] },
        { say: 'For Creon, the law of the city comes first. Later he tells his son that whoever the city appoints must be obeyed, in just things and unjust.', show: 'law.0' },
        { say: 'For Antigone, the laws of the gods and her duty to her family come first. That is the heart of the play: law against conscience.', show: 'law.1' },
      ],
    },
    {
      chapter: 'Loving and ruling',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 4, label: 'loving and ruling' },
        { kind: 'quote', id: 'q2', lines: ['’Tis not my nature to join in hating, but in loving.'], by: 'Antigone' },
        { kind: 'quote', id: 'q3', lines: ['While I live, no woman shall rule me.'], by: 'Creon' },
      ],
      lines: [
        { say: 'Creon says that an enemy is never a friend, not even in death. Antigone replies that it is not her nature to join in hating, but in loving. She will not hate either of her brothers.', show: ['step', 'q2'] },
        { say: 'Creon’s answer shows another reason he cannot give way. While I live, no woman shall rule me. Being defied by a young woman hurts his pride as a man and as a king.', show: 'q3' },
      ],
    },
    {
      chapter: 'Pride before the fall',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 5, label: 'pride before the fall' },
        { kind: 'quote', id: 'q4', lines: ['how the trees that yield to it save every twig,', 'while the stiff-necked perish root and branch?'], by: 'Haemon, to his father' },
        { kind: 'text', id: 'irony', md: 'Creon warns that *the stiffest iron* snaps first, and that is **dramatic irony**: it comes true of him.' },
      ],
      lines: [
        { say: 'Haemon begs his father to bend. In a winter flood, the trees that yield save every twig, while the stiff-necked perish root and branch.', show: ['step', 'q4'] },
        { say: 'Earlier, Creon warned Antigone that the stiffest iron is the one that snaps. The audience can see that the warning is really about Creon himself. That is dramatic irony.', show: 'irony' },
        { say: 'Only when Teiresias foretells the death of his own son does Creon give way. He rushes to bury Polyneices and free Antigone, but he arrives too late.' },
      ],
    },
    {
      chapter: 'A Greek tragedy',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 6, label: 'a Greek tragedy' },
        { kind: 'callout', id: 'c', tone: 'definition', title: 'Greek tragedy', md: 'Performed at a festival of **Dionysus**, by masked actors, with a **chorus** of Theban elders who sing between the scenes. The deaths happen **offstage** and a **messenger** reports them.' },
      ],
      lines: [
        { say: 'The play was performed in an open-air theatre at a festival of the god Dionysus, by male actors in masks.', show: ['step', 'c'] },
        { say: 'A chorus of Theban elders sings between the scenes. Its most famous song begins, wonders are many, and none is more wonderful than man.' },
        { say: 'Violence happens offstage, so a messenger tells how Antigone and Haemon died in the tomb. And for the Greeks, burying the dead was a sacred duty, so Creon’s order would have shocked the audience.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 7, label: 'a common mistake' },
        { kind: 'callout', id: 'm', tone: 'mistake', title: 'Creon is not simply the villain', md: 'He wants order for a city just saved from war. His **pride** (hubris) makes him deaf to advice, and he sees the truth only after losing his son and his wife.' },
      ],
      lines: [
        { say: 'A common mistake is to treat Creon as a simple villain. He wants order for a city that has just survived a war, and he believes he is right.', show: ['step', 'm'] },
        { say: 'His flaw is pride, which the Greeks called hubris. He recognises his error only after losing everything. That fall is why many readers see Creon as the play’s tragic hero, beside Antigone.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Creon claims the city belongs to its ruler. Haemon replies: *“Thou wouldst make a good monarch of a desert.”* What does he mean?',
          choices: ['Creon is strong enough to rule anywhere', 'Creon should leave Thebes and found a new city', 'A king who ignores his people would rule best where there are none', 'A drought will soon turn Thebes into a desert'],
          answer: 2,
          working: 'A desert has no people in it: Haemon mocks his father as a tyrant who listens to no one.',
        },
      ],
      lines: [
        { say: 'Your turn. Creon claims that the city belongs to its ruler. Haemon replies, thou wouldst make a good monarch of a desert. What does he mean? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. A desert has no people in it. Haemon is mocking his father: a king who listens to no one would rule best where there is nobody to listen to.', show: 'q.answer' },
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
            ['decree', '→', 'burial', '→', 'tomb', '→', 'three deaths'],
            ['the city’s law', '·', { text: 'the gods’ laws', on: true }],
            ['stiff iron', '→', 'snaps'],
            ['Creon learns', '→', 'too late'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Creon’s decree leads to Antigone’s burial of her brother, to the tomb, and to three deaths.', show: ['step', 'recap.0'] },
        { say: 'The play sets the law of the city against the unwritten laws of the gods.', show: 'recap.1' },
        { say: 'Pride that will not bend snaps like the stiffest iron.', show: 'recap.2' },
        { say: 'And Creon learns the truth too late, which is what makes him a tragic figure.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to Antigone',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to Antigone', md: 'The gods side with her, but only after she is dead.' },
        { kind: 'quote', id: 'last', lines: ['Great words of prideful men are ever punished with great blows,', 'and, in old age, teach the chastened to be wise.'], by: 'The chorus, the last lines of the play' },
      ],
      lines: [
        { say: 'Now back to our question. Which law should Antigone obey? Sophocles never makes it easy, but by the end the prophet and the gods are on her side.', show: 'end' },
        { say: 'The chorus closes the play with its lesson: great words of prideful men are ever punished with great blows, and, in old age, teach the chastened to be wise.', show: 'last' },
        { say: 'That is why the play still speaks to people who must choose between a rule and their conscience. In nineteen forty-four, in Paris under German occupation, the French writer Jean Anouilh put his own Antigone on the stage, and many in the audience saw her as a symbol of resistance.', caption: 'That is why the play still speaks to people who must choose between a rule and their conscience. In 1944, in Paris under German occupation, the French writer Jean Anouilh put his own Antigone on the stage, and many in the audience saw her as a symbol of resistance.' },
      ],
    },
  ],
};

export default video;
