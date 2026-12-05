import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-14-6',
  lessonId: 'mx-14-6',
  title: 'Hypothesis Testing with the Binomial Distribution',
  style: 'paper',
  thumbnail: 'm',
  summary: 'A hypothesis test assumes the null hypothesis H₀ (such as p = 0.5) and asks how unlikely the observed result would be. Under H₀ the count is B(n, p), and if the p-value is below the significance level, reject H₀. Fifteen heads in 20 tosses has P(X ≥ 15) ≈ 0.0207 < 0.05, so there is evidence the coin is biased towards heads; the critical region is X ≥ 15.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Hypothesis testing', md: '15 heads in 20 tosses.', question: 'Is the coin biased, or was that just luck?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['expected', '→', '10', '·', 'got', '→', '15']] },
      ],
      lines: [
        { say: 'A coin is tossed twenty times, and it lands on heads fifteen times.', show: 'hook' },
        { say: 'A fair coin would usually give about ten heads, but it can give more by chance.', show: 'x' },
        { say: 'So is this coin biased, or was the result just luck?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to set up and carry out a hypothesis test, and find a critical region.' },
      ],
    },
    {
      chapter: 'The language of testing',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the language of testing' },
        { kind: 'table', id: 't', head: ['Term', 'Meaning'], rows: [['$H_0$, null hypothesis', 'the value we assume: $p = 0.5$'], ['$H_1$, alternative', 'what we accept with enough evidence: $p > 0.5$'], ['significance level', 'the threshold for “unlikely enough”, often $5\\%$'], ['one-tailed / two-tailed', '$H_1$: $p > \\ldots$ or $p < \\ldots$ / $p \\ne \\ldots$']] },
        { kind: 'callout', id: 'mis', tone: 'mistake', title: 'H₀ always has the equals sign', md: 'The inequality belongs in $H_1$, and both are about the **population** parameter $p$.' },
      ],
      lines: [
        { say: 'A hypothesis test uses a sample to decide between two statements about the population. The null hypothesis, H nought, is the value we assume is true, such as p equals zero point five for a fair coin.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'The alternative hypothesis, H one, is what we accept if there is enough evidence against H nought, such as p greater than zero point five.', show: 't.1', focus: 't.1' },
        { say: 'The significance level is the threshold for unlikely enough, often five percent. It is the probability of rejecting H nought when it is in fact true.', show: 't.2', focus: 't.2' },
        { say: 'A one-tailed test looks for a change in one direction. A two-tailed test looks for a change in either direction, with not equal to.', show: 't.3', focus: 't.3' },
        { say: 'The null hypothesis always states a value, with an equals sign. The inequality belongs in the alternative.', show: 'mis' },
      ],
    },
    {
      chapter: 'Carrying out the test',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'carrying out the test' },
        { kind: 'text', id: 'q', md: 'A coin lands on heads $15$ times in $20$ tosses. Test at the $5\\%$ level whether it is biased towards heads.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['H_0: p = 0.5, \\quad H_1: p > 0.5', '\\text{Under } H_0: \\ X \\sim \\mathrm{B}(20, 0.5)', 'P(X \\ge 15) = 1 - P(X \\le 14) \\approx 0.0207', '0.0207 < 0.05: \\text{ significant}'] },
      ],
      lines: [
        { say: 'Let’s test the coin at the five percent level. The null hypothesis is p equals zero point five, and the alternative is p greater than zero point five, because we are looking for bias towards heads.', show: ['step', 'q', 'm.0'], focus: 'm.0' },
        { say: 'Assume H nought is true. Then the number of heads is B of twenty, zero point five.', show: 'm.1', focus: 'm.1' },
        { say: 'The p-value is the probability of a result at least as extreme as the one we saw: at least fifteen heads. That is one minus at most fourteen, about zero point zero two zero seven.', show: 'm.2', focus: 'm.2' },
        { say: 'That is less than zero point zero five, so the result is significant. Reject H nought: there is evidence that the coin is biased towards heads.', show: 'm.3', focus: 'm.3' },
        { say: 'Always conclude in context like this. And never say a test proves H nought; say there is not enough evidence against it.' },
      ],
    },
    {
      chapter: 'The critical region',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the critical region' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Critical region', md: 'The set of results that would lead us to reject $H_0$. Its first value is the **critical value**.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['P(X \\ge 15) \\approx 0.0207 \\le 0.05', 'P(X \\ge 14) \\approx 0.0577 > 0.05', '\\text{Critical region: } X \\ge 15'] },
      ],
      lines: [
        { say: 'The critical region is the set of results that would lead us to reject H nought.', show: ['step', 'def'] },
        { say: 'At least fifteen heads has probability about zero point zero two zero seven, which is within five percent.', show: 'm.0', focus: 'm.0' },
        { say: 'But at least fourteen has probability about zero point zero five seven seven, which is more than five percent.', show: 'm.1', focus: 'm.1' },
        { say: 'So the critical region is fifteen or more heads, and the critical value is fifteen. The actual significance level is the probability of landing in it, zero point zero two zero seven.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A test of $H_0$: $p = 0.4$ against $H_1$: $p > 0.4$ at the $5\\%$ level gives a p-value of $0.08$. What is the conclusion?',
          choices: ['Reject $H_0$: there is evidence that $p > 0.4$', 'Do not reject $H_0$: not enough evidence that $p > 0.4$', 'Accept $H_1$, since $p = 0.08$', 'This proves that $p = 0.4$'],
          answer: 1,
          working: '$0.08 > 0.05$, so the result is not significant: there is not enough evidence to reject $H_0$.',
        },
      ],
      lines: [
        { say: 'Your turn. A test of p equals zero point four against p greater than zero point four, at the five percent level, gives a p-value of zero point zero eight. What is the conclusion? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Zero point zero eight is more than zero point zero five, so the result is not significant, and there is not enough evidence to reject H nought. Choice D is wrong because a test never proves H nought.', show: 'q.answer' },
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
            ['H₀', '→', 'a value of p', '·', 'H₁', '→', 'how it might differ'],
            ['assume H₀', '→', 'binomial'],
            ['p-value < level', '→', { text: 'reject H₀', on: true }],
            ['critical region', '→', 'every result that rejects'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The null hypothesis states a value of p, and the alternative says how it might differ.', show: ['step', 'recap.0'] },
        { say: 'Assuming H nought, the count follows a binomial distribution.', show: 'recap.1' },
        { say: 'Reject H nought when the p-value is below the significance level, and conclude in context.', show: 'recap.2' },
        { say: 'And the critical region holds every result that would reject H nought.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the coin',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the coin', md: 'If the coin were fair, 15 or more heads would happen about 2% of the time.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['P(X ≥ 15)', '≈', '0.021', '<', '0.05', '→', { text: 'reject H₀', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the coin. Assume it is fair, so the number of heads follows a binomial distribution with n equal to twenty and p a half.', show: ['end', 'ans.0'] },
        { say: 'The probability of fifteen or more heads is then about nought point nought two one, which is about two percent.' },
        { say: 'At the five percent level, that is too unlikely to blame on luck. So there is evidence that the coin is biased towards heads. In the next lesson, we test for correlation. See you there!' },
      ],
    },
  ],
};

export default video;
