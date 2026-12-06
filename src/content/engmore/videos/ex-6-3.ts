import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-6-3',
  lessonId: 'ex-6-3',
  title: 'Pride and Prejudice',
  style: 'paper',
  thumbnail: false,
  summary:
    'Jane Austen’s novel of 1813 follows Elizabeth Bennet and Mr Darcy from a bad first impression to a marriage of two people who have both changed. Its key quotations show pride, prejudice, marriage and money, and class, through Austen’s irony and a world where daughters needed to marry well.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Pride and Prejudice', md: 'Elizabeth Bennet takes an instant dislike to Mr Darcy.', question: 'Can a first impression be wrong?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Jane Austen', '·', '1813']] },
      ],
      lines: [
        { say: 'Five sisters must marry well, because their father’s house will pass to a cousin when he dies.', show: 'hook' },
        { say: 'At a ball, the second sister, Elizabeth, overhears the proud Mister Darcy say she is not handsome enough to dance with. Jane Austen published the novel in eighteen thirteen.', caption: 'At a ball, the second sister, Elizabeth, overhears the proud Mr Darcy say she is not handsome enough to dance with. Jane Austen published the novel in 1813.', show: 'x' },
        { say: 'From that moment, she decides he is the most disagreeable man in the world. So can a first impression be wrong?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the story and its characters, the key quotations, and the time it was written in.' },
      ],
    },
    {
      chapter: 'The story',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the story' }, { kind: 'bullets', id: 'b', items: ['Meryton: a bad first impression', 'Hunsford: a proposal refused', 'Pemberley: a changed Darcy', 'Longbourn: a second proposal'] }],
      lines: [
        { say: 'At a ball in Meryton, Darcy refuses to dance with Elizabeth, and she believes the charming Wickham’s lies about him.', show: ['step', 'b.0'] },
        { say: 'At Hunsford, Darcy proposes, and she angrily refuses. His letter tells her the truth.', show: 'b.1' },
        { say: 'At Pemberley, his estate, she finds him changed. When her sister Lydia runs off with Wickham, Darcy secretly saves the family’s name.', show: 'b.2' },
        { say: 'Back at Longbourn, he proposes again, and she accepts.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Irony',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'irony' }, { kind: 'text', id: 'q', md: '*“It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.”*' }],
      lines: [
        { say: 'The first sentence is famous for its irony. It claims that a rich single man must want a wife.', show: ['step', 'q'] },
        { say: 'But really it is the families with daughters and little money who want the rich man. Austen’s narrator often says one thing and means another.' },
      ],
    },
    {
      chapter: 'Pride and prejudice',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'pride and prejudice' },
        { kind: 'text', id: 'q1', md: '*“She is tolerable: but not handsome enough to tempt me”*' },
        { kind: 'text', id: 'q2', md: '*“Till this moment, I never knew myself.”*' },
      ],
      lines: [
        { say: 'Darcy’s cold judgement at the ball, spoken where she can hear, shows his pride and wounds hers. This is where her prejudice begins.', show: ['step', 'q1'] },
        { say: 'After reading his letter, Elizabeth sees how her own pride and prejudice blinded her: till this moment, I never knew myself.', show: 'q2' },
      ],
    },
    {
      chapter: 'Context',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'context' }, { kind: 'callout', id: 'c', tone: 'definition', title: 'The entail', md: 'The Bennets’ house can only pass to a **male** heir, so when Mr Bennet dies, his wife and daughters could be left with almost nothing.' }],
      lines: [
        { say: 'The Bennets’ house is entailed: it can only pass to a male heir, their cousin Mister Collins. Daughters of the gentry could not easily earn a living, so a good marriage was their security.', caption: 'The Bennets’ house is entailed: it can only pass to a male heir, their cousin Mr Collins. Daughters of the gentry could not easily earn a living, so a good marriage was their security.', show: ['step', 'c'] },
        { say: 'That is why Charlotte Lucas accepts Mister Collins: she asks only a comfortable home.', caption: 'That is why Charlotte Lucas accepts Mr Collins: she asks only a comfortable home.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Pride is not only Darcy’s fault', md: 'Both are proud and both are prejudiced. Elizabeth prides herself on judging people, and **she** must change too.' }],
      lines: [{ say: 'A common mistake is to think Darcy is the only proud one. Elizabeth prides herself on judging people, and her prejudice is as strong as his pride. Both must change.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Lady Catherine says Elizabeth is not Darcy’s equal. Elizabeth replies: *“He is a gentleman; I am a gentleman’s daughter; so far we are equal.”* What does this show?',
          choices: ['She agrees that she is below Darcy in rank', 'She boasts that her father is richer than Darcy', 'She and Darcy are cousins', 'She refuses to accept that rank makes her unworthy'],
          answer: 3,
          working: 'She answers Lady Catherine’s snobbery calmly, and claims equality with Darcy.',
        },
      ],
      lines: [
        { say: 'Your turn. Lady Catherine says Elizabeth is not Darcy’s equal. Elizabeth replies: he is a gentleman, I am a gentleman’s daughter, so far we are equal. What does this show? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Elizabeth refuses to accept that rank makes her unworthy, and stands up to Lady Catherine as Darcy’s equal.', show: 'q.answer' },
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
            ['a bad first impression', '→', 'a second proposal'],
            ['irony', '=', 'said', '≠', 'meant'],
            ['Darcy', '·', 'Elizabeth', '→', { text: 'both must change', on: true }],
            ['the entail', '→', 'marriage meant security'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The story moves from a bad first impression to a second proposal.', show: ['step', 'recap.0'] },
        { say: 'Austen’s narrator is ironic: watch for the gap between what is said and what is meant.', show: 'recap.1' },
        { say: 'Darcy and Elizabeth are both proud and both prejudiced, and both must change.', show: 'recap.2' },
        { say: 'And the entail shows why marriage meant security for women like the Bennet sisters.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the first impression',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the first impression', md: 'Austen first called the novel First Impressions.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['proud', '+', 'prejudiced', '→', { text: 'both corrected', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the question. Austen’s first title for the novel was First Impressions, and the whole story tests one.', show: ['end', 'ans.0'] },
        { say: 'Darcy’s letter shows Elizabeth that she believed a liar and misjudged a good man. She says that until that moment she never knew herself.' },
        { say: 'Darcy learns too, and drops his pride to win her. Both first impressions were wrong, which is why the second proposal succeeds.' },
      ],
    },
  ],
};

export default video;
