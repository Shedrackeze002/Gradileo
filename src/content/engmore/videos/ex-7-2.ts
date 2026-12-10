import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-7-2',
  lessonId: 'ex-7-2',
  title: 'The Merchant of Venice',
  style: 'paper',
  thumbnail: false,
  summary:
    'Shakespeare’s play joins the bond of a pound of flesh in Venice to the casket test in Belmont. Its key speeches show the Christians’ prejudice and Shylock’s answer, mercy against strict justice, and appearance against reality, and modern audiences read Shylock in the light of the play’s antisemitism.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The Merchant of Venice', md: 'A loan, and a pound of flesh if it is not repaid.', question: 'Is justice the same as mercy?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Shakespeare', '·', 'about 1597']] },
      ],
      lines: [
        { say: 'Antonio, a merchant, needs money for his friend, so he borrows it from Shylock, a man he has publicly insulted.', show: 'hook' },
        { say: 'Shylock agrees, on one condition. If Antonio cannot repay in time, he must give a pound of his own flesh. Shakespeare’s play was first performed in about fifteen ninety-seven.', caption: 'Shylock agrees, on one condition. If Antonio cannot repay in time, he must give a pound of his own flesh. Shakespeare’s play was first performed in about 1597.', show: 'x' },
        { say: 'Antonio’s ships are lost, and Shylock demands what the law gives him. So is justice the same as mercy?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the story and its characters, the key quotations, and the time it was written in.' },
      ],
    },
    {
      chapter: 'Two plots',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'two plots' },
        { kind: 'callout', id: 'c1', tone: 'key', title: 'Venice: the bond', md: 'Antonio borrows from **Shylock**, on the bond of a pound of flesh, so that Bassanio can woo Portia.' },
        { kind: 'callout', id: 'c2', tone: 'key', title: 'Belmont: the caskets', md: '**Portia** must marry whoever chooses the right one of three caskets: gold, silver or lead.' },
      ],
      lines: [
        { say: 'In Venice, Antonio borrows three thousand ducats from Shylock, a Jewish moneylender, so that his friend Bassanio can woo Portia. When Antonio’s ships are lost, Shylock demands his bond.', show: ['step', 'c1'] },
        { say: 'In Belmont, Portia must marry whoever chooses the right casket. Bassanio chooses plain lead, and wins her. Then Portia, disguised as a lawyer, comes to court to save Antonio.', show: 'c2' },
      ],
    },
    {
      chapter: 'Prejudice',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'prejudice' },
        { kind: 'text', id: 'q1', md: '*“You call me misbeliever, cut-throat dog,*\n*And spet upon my Jewish gaberdine,”*' },
        { kind: 'text', id: 'q2', md: '*“If you prick us, do we not bleed? … And if you wrong us, shall we not revenge?”*' },
      ],
      lines: [
        { say: 'Shylock reminds Antonio of how he has abused him in public: calling him a dog, and spitting on his coat.', show: ['step', 'q1'] },
        { say: 'Later, Shylock asks whether a Jew does not bleed like anyone else. He claims the same humanity as the Christians, then argues that revenge is what they have taught him.', show: 'q2' },
      ],
    },
    {
      chapter: 'Mercy and justice',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'mercy and justice' },
        { kind: 'text', id: 'q', md: '*“The quality of mercy is not strain’d,*\n*It droppeth as the gentle rain from heaven”*' },
        { kind: 'callout', id: 'c', tone: 'key', title: 'The twist', md: '*“This bond doth give thee here no jot of blood.”*' },
      ],
      lines: [
        { say: 'In court, Portia pleads that mercy must be given freely, like rain from heaven, and is higher than strict justice.', show: ['step', 'q'] },
        { say: 'When Shylock refuses, she beats him with the exact words of his own bond. It gives him flesh, but no blood. The strict law he demanded is turned against him.', show: 'c' },
      ],
    },
    {
      chapter: 'Context',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'context' }, { kind: 'callout', id: 'c', tone: 'definition', title: 'Antisemitism', md: 'Jewish people had been expelled from England in 1290, and **prejudiced stereotypes** were common in Shakespeare’s time.' }],
      lines: [
        { say: 'Jewish people had been expelled from England in twelve ninety, so few in Shakespeare’s audience had met a Jewish person, and prejudiced stereotypes were common.', caption: 'Jewish people had been expelled from England in 1290, so few in Shakespeare’s audience had met a Jewish person, and prejudiced stereotypes were common.', show: ['step', 'c'] },
        { say: 'Christians thought lending at interest was a sin, and Jews were barred from many trades. Since the Holocaust, productions have focused on the abuse Shylock suffers.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Shylock is not simply the villain', md: 'He is **wronged** as well as wronging, and the Christians who preach mercy show him little.' }],
      lines: [{ say: 'A common mistake is to see Shylock as simply the villain. He is wronged as well as wronging. Shakespeare gives him the play’s most powerful speech, and the Christians who preach mercy show him little.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'The Prince of Morocco chooses the gold casket and reads: *“All that glisters is not gold”*. What does the scroll warn?',
          choices: ['That Portia is poorer than he thinks', 'That outward show can hide something worthless', 'That the casket is really made of brass', 'That he has chosen wisely'],
          answer: 1,
          working: 'Morocco judged by appearance; the gold casket holds a skull, not Portia’s picture.',
        },
      ],
      lines: [
        { say: 'Your turn. The Prince of Morocco chooses the gold casket, and reads, all that glisters is not gold. What does the scroll warn? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Morocco judged by appearance, and the gold casket holds a skull. Outward show can hide something worthless.', show: 'q.answer' },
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
            ['the bond', '·', 'the caskets'],
            ['open prejudice', '→', 'Shylock’s claim to the same humanity'],
            ['Portia’s mercy', '·', { text: 'Shylock’s justice', on: true }],
            ['the antisemitism of its time', '→', 'confronted today'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The play joins the bond in Venice to the caskets in Belmont.', show: ['step', 'recap.0'] },
        { say: 'The Christians’ prejudice is open, and Shylock answers it with his claim to the same humanity.', show: 'recap.1' },
        { say: 'Portia’s plea for mercy meets Shylock’s demand for strict justice.', show: 'recap.2' },
        { say: 'And the play reflects the antisemitism of its time, which modern productions confront.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the court',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the court', md: 'Flesh, but not one drop of blood.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['the bond', '→', 'flesh only', '→', { text: 'Shylock loses everything', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the court. Portia, in disguise as a lawyer, asks Shylock to be merciful, and he refuses.', show: ['end', 'ans.0'] },
        { say: 'So she uses the strict letter of the law against him. The bond gives him a pound of flesh, but not one drop of blood.' },
        { say: 'Shylock loses his money and is forced to become a Christian. The Christians preach mercy, but show him very little, and many audiences today find that the hardest part of the play.' },
      ],
    },
  ],
};

export default video;
