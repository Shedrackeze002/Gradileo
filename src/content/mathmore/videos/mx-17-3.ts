import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-17-3',
  lessonId: 'mx-17-3',
  title: 'Sigma Notation and Recurrence Relations',
  style: 'paper',
  thumbnail: 'm',
  summary: 'Sigma notation writes a sum in a few symbols: the sum of 3r + 2 from r = 1 to 20 is an arithmetic series from 5 to 62, so it is 10 × 67 = 670. Count terms carefully: r = 6 to 29 is 24 terms. A recurrence relation such as uₙ₊₁ = 2uₙ − 1 with u₁ = 3 gives 3, 5, 9, 17. Sequences can be increasing, decreasing or periodic.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Sigma notation', md: '5 + 8 + 11 + … + 62', question: 'How can we write this in a few symbols?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['twenty terms', '→', 'slow to write']] },
      ],
      lines: [
        { say: 'Writing out five plus eight plus eleven, all the way to sixty-two, is slow.', show: 'hook' },
        { say: 'There are twenty terms, each three more than the one before.', show: 'x' },
        { say: 'Sigma notation says the same thing in a few symbols, and many sequences are easiest to describe by how each term comes from the one before. So how can we write this sum briefly, and find it?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to use sigma notation and recurrence relations.' },
      ],
    },
    {
      chapter: 'Sigma notation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'sigma notation' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Sigma notation', md: '$\\sum_{r = 1}^{n} f(r)$ means $f(1) + f(2) + \\cdots + f(n)$.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\sum_{r = 1}^{20} (3r + 2) = 5 + 8 + 11 + \\cdots + 62', '= \\tfrac{20}{2}(5 + 62) = 670'] },
        { kind: 'callout', id: 'mis', tone: 'mistake', title: 'Count the terms', md: '$\\sum_{r = 6}^{29}$ has $29 - 6 + 1 = 24$ terms, not $23$.' },
      ],
      lines: [
        { say: 'The Greek capital letter sigma means add up. The sum from r equals one to n of f of r means f of one, plus f of two, and so on up to f of n.', show: ['step', 'def'] },
        { say: 'For example, the sum from r equals one to twenty of three r plus two. Putting in r equals one gives five, then eight, then eleven, up to r equals twenty, which gives sixty two.', show: 'm.0', focus: 'm.0' },
        { say: 'The terms go up by three each time, so this is an arithmetic series. Its sum is the number of terms over two, times the first plus the last: ten times sixty seven, which is six hundred seventy.', show: 'm.1', focus: 'm.1' },
        { say: 'Sums of powers, such as two to the r, are geometric series instead, and use the geometric series formula.' },
        { say: 'Count the terms carefully. From r equals six to twenty nine is twenty four terms, not twenty three, because both ends count.', show: 'mis' },
      ],
    },
    {
      chapter: 'Recurrence relations',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'recurrence relations' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Recurrence relation', md: 'Defines each term from the one before, such as $u_{n + 1} = 2u_n - 1$. With a first term, it fixes the whole sequence.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['u_1 = 3', 'u_2 = 2(3) - 1 = 5, \\quad u_3 = 2(5) - 1 = 9', 'u_4 = 2(9) - 1 = 17'] },
      ],
      lines: [
        { say: 'A recurrence relation defines each term of a sequence from the one before. For example, u n plus one equals two u n minus one: to get the next term, double this one and take away one.', show: ['step', 'def'] },
        { say: 'With a first term, it fixes the whole sequence. Start with u one equals three.', show: 'm.0', focus: 'm.0' },
        { say: 'Then u two is two times three minus one, which is five, and u three is two times five minus one, which is nine.', show: 'm.1', focus: 'm.1' },
        { say: 'And u four is two times nine minus one, which is seventeen.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Periodic sequences',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'periodic sequences' },
        { kind: 'table', id: 't', head: ['Type', 'Each term is…'], rows: [['increasing', 'larger than the one before'], ['decreasing', 'smaller than the one before'], ['periodic', 'part of a pattern that repeats']] },
        { kind: 'math', id: 'm', size: 'lg', lines: ['u_{n + 1} = \\dfrac{1}{1 - u_n}, \\ u_1 = 2: \\quad 2, \\ {-1}, \\ \\tfrac{1}{2}, \\ 2, \\ {-1}, \\ldots'] },
      ],
      lines: [
        { say: 'A sequence is increasing if each term is larger than the one before, and decreasing if each is smaller.', show: ['step', 't.0', 't.1'], focus: ['t.0', 't.1'] },
        { say: 'It is periodic if it repeats. One over one minus u n, starting from two, gives two, negative one, one half, then two again. The pattern repeats every three terms, so its period is three.', show: ['t.2', 'm'], focus: 'm' },
        { say: 'To find a far-off term of a periodic sequence, divide its position by the period and use the remainder.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Find $\\displaystyle\\sum_{r = 1}^{10} (2r + 1)$.',
          choices: ['$110$', '$21$', '$240$', '$120$'],
          answer: 3,
          working: 'The terms run from $3$ to $21$, with $10$ terms: $\\tfrac{10}{2}(3 + 21) = 120$.',
        },
      ],
      lines: [
        { say: 'Your turn. Find the sum from r equals one to ten of two r plus one. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. The first term is three and the last is twenty one, with ten terms, so the sum is five times twenty four, which is one hundred twenty. Choice B is just the last term.', show: 'q.answer' },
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
            ['Σ f(r)', '→', 'add for each r'],
            ['linear', '→', 'arithmetic', '·', 'powers', '→', 'geometric'],
            ['recurrence', '+', 'first term', '→', 'a sequence'],
            ['periodic', '→', { text: 'use the remainder', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Sigma notation adds f of r for each r in the range.', show: ['step', 'recap.0'] },
        { say: 'Linear terms give arithmetic series, and powers give geometric series.', show: 'recap.1' },
        { say: 'A recurrence relation and a first term define a sequence, one term at a time.', show: 'recap.2' },
        { say: 'And periodic sequences repeat, so use the remainder on dividing by the period.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the sum',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the sum', md: 'Σ (3r + 2), for r from 1 to 20.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Σ (3r + 2)', '=', '20 ÷ 2 × (5 + 62)', '=', { text: '670', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the sum. Each term is three r plus two: r equal to one gives five, and r equal to twenty gives sixty-two.', show: ['end', 'ans.0'] },
        { say: 'So the whole sum is sigma of three r plus two, for r from one to twenty, one short line.' },
        { say: 'It is an arithmetic series, so its value is twenty over two, times five plus sixty-two, which is six hundred and seventy. In the next lesson, we expand brackets with any power. See you there!' },
      ],
    },
  ],
};

export default video;
