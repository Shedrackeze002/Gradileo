import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { normalCurve } from './lib/mx-stats.ts';

const z = (45.5 - 40) / Math.sqrt(24);

const video: Explainer = {
  id: 'mx-15-3',
  lessonId: 'mx-15-3',
  title: 'The Normal Approximation to the Binomial',
  style: 'paper',
  thumbnail: 'n',
  summary: 'For large n and p near 0.5, B(n, p) is approximately N(np, np(1 − p)). Because the binomial is discrete, each whole number k covers k − 0.5 to k + 0.5: this is the continuity correction. For X ~ B(100, 0.4), Y ~ N(40, 24) and P(X ≤ 45) ≈ P(Y < 45.5) ≈ 0.8692, very close to the exact 0.8689.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The normal approximation', md: 'At most 45 heads in 100 tosses of a fair coin.', question: 'Must we add 46 probabilities?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['B(100, 0.5)', '→', 'P(X ≤ 45)']] },
      ],
      lines: [
        { say: 'Toss a fair coin a hundred times, and count the heads.', show: 'hook' },
        { say: 'The probability of at most forty-five heads means adding forty-six binomial probabilities, from nought to forty-five.', show: 'x' },
        { say: 'When n is large, the binomial bar chart is shaped just like a normal curve. So must we add forty-six probabilities?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to set up a normal approximation, with one important correction.' },
      ],
    },
    {
      chapter: 'Setting up',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'setting up' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Normal approximation', md: 'For large $n$ and $p$ close to $0.5$, $X \\sim \\mathrm{B}(n, p)$ is approximately $Y \\sim \\mathrm{N}(np,\\ np(1 - p))$: the same mean and variance.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['X \\sim \\mathrm{B}(100, 0.4)', 'np = 40, \\quad np(1 - p) = 24', 'Y \\sim \\mathrm{N}(40, 24)'] },
      ],
      lines: [
        { say: 'When n is large and p is close to zero point five, a binomial distribution can be approximated by a normal distribution with the same mean and variance.', show: ['step', 'def'] },
        { say: 'The mean of a binomial is n p, and its variance is n p times one minus p. For B of one hundred, zero point four, the mean is forty, and the variance is forty times zero point six, which is twenty four.', show: ['m.0', 'm.1'], focus: 'm.1' },
        { say: 'So we use the normal distribution with mean forty and variance twenty four. Careful: twenty four is the variance. The standard deviation is the square root of twenty four, about four point eight nine nine.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'The continuity correction',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'the continuity correction' },
        figure('n', [normalCurve('c', { areas: [{ id: 'a', from: -3.2, to: z }], ticks: [{ z: 0, tex: '40' }, { z, tex: '45.5', tone: 'theta' }] })], 380),
      ],
      right: [
        { kind: 'bullets', id: 'r', items: ['$P(X \\le k) \\approx P(Y < k + 0.5)$', '$P(X < k) \\approx P(Y < k - 0.5)$', '$P(X \\ge k) \\approx P(Y > k - 0.5)$', '$P(X > k) \\approx P(Y > k + 0.5)$'] },
        { kind: 'math', id: 'm', size: 'md', lines: ['P(X \\le 45) \\approx P(Y < 45.5)', '\\approx 0.8692'] },
      ],
      lines: [
        { say: 'The binomial is discrete: it only takes whole numbers. The normal is continuous. So we treat each whole number k as the interval from k minus a half to k plus a half. This is the continuity correction.', show: ['step', 'n.c-axes', 'n.c-t0'] },
        { say: 'At most k includes k, so it runs up to k plus a half. Less than k leaves k out, so it stops at k minus a half.', show: ['r.0', 'r.1'], focus: ['r.0', 'r.1'] },
        { say: 'At least k starts from k minus a half, and more than k starts from k plus a half.', show: ['r.2', 'r.3'], focus: ['r.2', 'r.3'] },
        { say: 'So for at most forty five, we find the probability that Y is less than forty five point five.', show: ['m.0', 'n.c-a', 'n.c-t1'], focus: ['m.0', 'n.c-a'] },
        { say: 'That is about zero point eight six nine two. The exact binomial answer is zero point eight six eight nine, so the approximation is very close.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: '$X \\sim \\mathrm{B}(50, 0.5)$ is approximated by $Y \\sim \\mathrm{N}(25, 12.5)$. Which probability approximates $P(X \\ge 30)$?',
          choices: ['$P(Y > 29.5)$', '$P(Y > 30.5)$', '$P(Y < 29.5)$', '$P(Y > 30)$'],
          answer: 0,
          working: '$X \\ge 30$ includes $30$, whose interval starts at $29.5$, so use $P(Y > 29.5)$.',
        },
      ],
      lines: [
        { say: 'Your turn. B of fifty, zero point five, is approximated by a normal distribution with mean twenty five and variance twelve point five. Which probability approximates X at least thirty? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. At least thirty includes thirty, and its interval starts at twenty nine point five, so we need Y greater than twenty nine point five. Choice B leaves thirty out.', show: 'q.answer' },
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
            ['large n', '→', 'N(np, np(1 − p))'],
            ['continuity correction', '→', '± 0.5', '·', 'list the whole numbers'],
            ['second number', '=', { text: 'variance', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. For large n and p near a half, a binomial is approximately normal, with mean n p and variance n p times one minus p.', show: ['step', 'recap.0'] },
        { say: 'Use a continuity correction: each whole number covers half a unit either side. Write out which whole numbers are included before you choose.', show: 'recap.1' },
        { say: 'And remember that the second number is the variance, not the standard deviation.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the coin',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the coin', md: 'Use N(50, 25), up to 45.5.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['P(Y < 45.5)', '→', 'z = −0.9', '→', { text: '≈ 0.184', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the coin. The mean is a hundred times a half, fifty, and the variance is fifty times a half, twenty-five, so the standard deviation is five.', show: ['end', 'ans.0'] },
        { say: 'At most forty-five includes the whole bar for forty-five, which reaches up to forty-five point five. That is the continuity correction.' },
        { say: 'So z is negative nought point nine, and the probability is about nought point one eight four, from one calculation instead of forty-six. In the next lesson, we test the mean of a normal distribution. See you there!' },
      ],
    },
  ],
};

export default video;
