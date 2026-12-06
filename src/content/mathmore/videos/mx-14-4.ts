import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-14-4',
  lessonId: 'mx-14-4',
  title: 'Discrete Random Variables',
  style: 'paper',
  thumbnail: 't',
  summary: 'A discrete random variable takes separate values, each with a probability, and the probabilities of its distribution always add to 1. With probabilities 0.1, 0.3, k and 2k, k = 0.2 and P(X ≥ 3) = 0.6. A probability function such as P(X = x) = kx for x = 1 to 4 gives 10k = 1, so k = 1/10 and P(X > 2) = 7/10.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Discrete random variables', md: 'Toss three coins and count the heads.', question: 'How likely is each number?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['0', '·', '1', '·', '2', '·', '3']] },
      ],
      lines: [
        { say: 'Roll a dice, and the score could be any of six numbers.', show: 'hook' },
        { say: 'Toss three coins, and the number of heads could be zero, one, two or three.', show: 'x' },
        { say: 'Those four outcomes are not equally likely. So how likely is each number of heads?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to write a probability distribution, and use the fact that it always adds up to one.' },
      ],
    },
    {
      chapter: 'Probability distributions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'probability distributions' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Discrete random variable', md: 'A quantity $X$ whose value depends on chance, taking only separate values. Its **probability distribution** gives $P(X = x)$ for each value, and $\\sum P(X = x) = 1$.' },
        { kind: 'table', id: 't', head: ['$x$', '$1$', '$2$', '$3$', '$4$'], rows: [['$P(X = x)$', '$0.1$', '$0.3$', '$k$', '$2k$']] },
        { kind: 'math', id: 'm', size: 'lg', lines: ['0.1 + 0.3 + k + 2k = 1 \\;\\Rightarrow\\; k = 0.2', 'P(X \\ge 3) = 0.2 + 0.4 = 0.6'] },
      ],
      lines: [
        { say: 'A random variable, X, is a quantity whose value depends on chance. It is discrete when it can take only separate values, such as whole numbers.', show: ['step', 'def'] },
        { say: 'Its probability distribution gives the probability of each value. Here, X can be one, two, three or four, and two of the probabilities are unknown: k and two k.', show: 't.0' },
        { say: 'The probabilities of a distribution always add up to one. So zero point one plus zero point three plus k plus two k equals one, and three k is zero point six. So k is zero point two.', show: 'm.0', focus: 'm.0' },
        { say: 'Now the probability that X is at least three. That includes three itself: zero point two plus zero point four, which is zero point six.', show: 'm.1', focus: 'm.1' },
        { say: 'Watch the signs. At least three includes three; more than three does not. For whole numbers, more than three means four or more.' },
      ],
    },
    {
      chapter: 'Probability functions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'probability functions' },
        { kind: 'text', id: 'q', md: '$P(X = x) = kx$ for $x = 1, 2, 3, 4$. Find $k$ and $P(X > 2)$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['k + 2k + 3k + 4k = 10k = 1', 'k = \\tfrac{1}{10}', 'P(X > 2) = \\tfrac{3}{10} + \\tfrac{4}{10} = \\tfrac{7}{10}'] },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'Check that the total is 1', md: 'After finding $k$, add all the probabilities again. They must come to exactly $1$.' },
      ],
      lines: [
        { say: 'A distribution can also be given as a formula, called a probability function. The probability that X equals x is k x, for x from one to four.', show: ['step', 'q'] },
        { say: 'Write out each probability in terms of k: k, two k, three k and four k. They add to one, so ten k equals one.', show: 'm.0', focus: 'm.0' },
        { say: 'So k is one tenth.', show: 'm.1', focus: 'm.1' },
        { say: 'More than two means three or four, so the probability is three tenths plus four tenths, which is seven tenths.', show: 'm.2', focus: 'm.2' },
        { say: 'After finding k, check that all the probabilities add to exactly one. When the outcomes are equally likely, such as two fair spinners, list them in a sample space diagram and count.', show: 'tip' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: '$P(X = x) = k(x + 1)$ for $x = 0, 1, 2, 3$. Find $k$.',
          choices: ['$\\tfrac{1}{6}$', '$0.25$', '$1$', '$0.1$'],
          answer: 3,
          working: '$k(1 + 2 + 3 + 4) = 10k = 1$, so $k = 0.1$.',
        },
      ],
      lines: [
        { say: 'Your turn. The probability that X equals x is k times x plus one, for x equal to zero, one, two or three. Find k. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. The probabilities are k, two k, three k and four k, which add to ten k. Ten k equals one, so k is zero point one. Choice A forgets that x starts at zero.', show: 'q.answer' },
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
            ['discrete', '→', 'separate values', '+', 'probabilities'],
            ['Σ P', '=', { text: '1', on: true }, '→', 'find an unknown'],
            ['probability function', '→', 'a formula for each P'],
            ['at least', '≥', '·', 'more than', '>'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A discrete random variable takes separate values, each with a probability.', show: ['step', 'recap.0'] },
        { say: 'The probabilities always add up to one, which lets us find an unknown.', show: 'recap.1' },
        { say: 'A probability function gives each probability as a formula.', show: 'recap.2' },
        { say: 'And read the signs carefully: at least includes the value, more than does not.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the coins',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the coins', md: 'Eight equally likely outcomes.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['P(0)', '=', '⅛', '·', 'P(1)', '=', '⅜', '·', 'P(2)', '=', '⅜', '·', 'P(3)', '=', '⅛']] },
      ],
      lines: [
        { say: 'Now back to the coins. Three coins have eight equally likely outcomes, from three heads to three tails.', show: ['end', 'ans.0'] },
        { say: 'One outcome has no heads, three have one head, three have two heads, and one has three heads. So the probabilities are one eighth, three eighths, three eighths and one eighth.' },
        { say: 'They add up to one, as every distribution must. In the next lesson, we meet a famous distribution: the binomial distribution. See you there!' },
      ],
    },
  ],
};

export default video;
