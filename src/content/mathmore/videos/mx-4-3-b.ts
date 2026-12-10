import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-4-3-b',
  lessonId: 'mx-4-3',
  title: 'Polynomial Identities, Part 2: The Fundamental Theorem of Algebra',
  style: 'paper',
  thumbnailTitle: 'The Fundamental Theorem of Algebra',
  thumbnail: false,
  summary: 'A polynomial of degree n ≥ 1 has exactly n complex roots, counted with multiplicity. With real coefficients, non-real roots come in conjugate pairs, so a cubic always has a real root. x³ − 5x² + 17x − 13 has the root 2 + 3i, so 2 − 3i too, giving the factor x² − 4x + 13, and its third root is 1.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The fundamental theorem of algebra', md: 'A quadratic has two solutions.', question: 'How many does a polynomial of degree ten have?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['degree 2', '→', '2 roots', '·', 'degree 10', '→', '?']] },
      ],
      lines: [
        { say: 'A quadratic equation always has two solutions, once complex numbers are allowed.', show: 'hook' },
        { say: 'A cubic has a term in x cubed, and a polynomial can have even higher powers, up to x to the tenth or beyond.', show: 'x' },
        { say: 'It would be useful to know how many solutions to look for. So how many does a polynomial of degree ten have?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the fundamental theorem of algebra, and be able to use it to find the roots of a cubic.' },
      ],
    },
    {
      chapter: 'The theorem',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the theorem' },
        { kind: 'callout', id: 'def', tone: 'key', title: 'The fundamental theorem of algebra', md: 'A polynomial of degree $n \\ge 1$ has **exactly $n$ complex roots**, when each root is counted as many times as it is repeated (its **multiplicity**).' },
        { kind: 'math', id: 'm', size: 'md', lines: ['(x - 2)^2 (x + 1) = 0: \\quad \\text{roots } 2,\\ 2,\\ {-1} \\quad \\text{(three, counting } 2 \\text{ twice)}'] },
      ],
      lines: [
        { say: 'The fundamental theorem of algebra says that a polynomial of degree n, where n is at least one, has exactly n complex roots.', show: ['step', 'def'] },
        { say: 'There is one condition: a root that is repeated is counted as many times as it is repeated. That number is called its multiplicity.' },
        { say: 'For example, x minus two, squared, times x plus one, has the roots two and negative one. But two is a double root, so we count it twice. That makes three roots, for a cubic.', show: 'm.0', focus: 'm.0' },
        { say: 'So a cubic has three roots, and a quartic, of degree four, has four. Some of them may be real, and some may not.' },
      ],
    },
    {
      chapter: 'Conjugate pairs',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'conjugate pairs' },
        { kind: 'callout', id: 'key', tone: 'key', title: 'Conjugate pairs', md: 'When the coefficients are **real**, non-real roots come in **conjugate pairs**: if $a + bi$ is a root, so is $a - bi$.' },
        { kind: 'text', id: 't', md: 'So a cubic with real coefficients always has **at least one real root**: its three roots cannot all pair up.', align: 'center' },
      ],
      lines: [
        { say: 'When the coefficients of a polynomial are real, its non-real roots come in conjugate pairs. If "a" plus b i is a root, then "a" minus b i is a root too.', show: ['step', 'key'] },
        { say: 'We saw this with quadratics: negative one plus two i and negative one minus two i.' },
        { say: 'This means a cubic with real coefficients always has at least one real root. It has three roots, and the non-real ones come in pairs, so at least one is left over, and it must be real.', show: 't' },
      ],
    },
    {
      chapter: 'Finding the other roots',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'finding the other roots' },
        { kind: 'math', id: 'm', size: 'md', lines: ['p(x) = x^3 - 5x^2 + 17x - 13, \\quad \\text{root } 2 + 3i', '\\text{So } 2 - 3i \\text{ is a root too.}', '(x - (2 + 3i))(x - (2 - 3i)) = (x - 2)^2 + 9 = x^2 - 4x + 13', 'x^3 - 5x^2 + 17x - 13 = (x^2 - 4x + 13)(x - 1)', '\\text{Roots: } 2 + 3i,\\ 2 - 3i,\\ 1'] },
      ],
      lines: [
        { say: 'The cubic x cubed minus five x squared plus seventeen x minus thirteen has real coefficients, and two plus three i is a root. Find the other roots.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'The coefficients are real, so the conjugate, two minus three i, is also a root.', show: 'm.1', focus: 'm.1' },
        { say: 'Each root gives a factor. Multiply the two factors: x minus two plus three i, times x minus two minus three i. That is x minus two, squared, plus nine, which expands to x squared minus four x plus thirteen.', show: 'm.2', focus: 'm.2' },
        { say: 'The cubic is this quadratic times one more factor, x plus something. The constant terms must multiply to negative thirteen. Thirteen times what is negative thirteen? Negative one. So the last factor is x minus one.', show: 'm.3', focus: 'm.3' },
        { say: 'So the three roots are two plus three i, two minus three i, and one. That is exactly three roots, as the theorem promises, and one of them is real.', show: 'm.4', focus: 'm.4' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A polynomial of degree $4$ with real coefficients has roots $3i$ and $1 + i$. What are its other two roots?',
          choices: ['$3$ and $1$', '$-3i$ and $1 - i$', '$-3i$ and $-1 - i$', '$3i$ and $1 + i$ again'],
          answer: 1,
          working: 'With real coefficients, the conjugates are roots too: $-3i$ (the conjugate of $0 + 3i$) and $1 - i$. That makes $4$ roots.',
        },
      ],
      lines: [
        { say: 'Your turn. A polynomial of degree four with real coefficients has the roots three i and one plus i. What are its other two roots? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. The coefficients are real, so the conjugates are roots too. The conjugate of three i is negative three i, and the conjugate of one plus i is one minus i. That makes four roots, for degree four. Choice C changes the sign of the real part as well, which a conjugate does not.', show: 'q.answer' },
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
            ['degree n', '→', { text: 'n complex roots', on: true }],
            ['real coefficients', '→', 'conjugate pairs'],
            ['a cubic', '→', 'at least one real root'],
            ['a conjugate pair', '→', 'a real quadratic factor'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A polynomial of degree n has exactly n complex roots, counted with multiplicity.', show: ['step', 'recap.0'] },
        { say: 'With real coefficients, non-real roots come in conjugate pairs.', show: 'recap.1' },
        { say: 'So a cubic with real coefficients always has at least one real root.', show: 'recap.2' },
        { say: 'And a pair of conjugate roots gives a quadratic factor with real coefficients.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the question',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the question', md: 'Degree ten, ten roots.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['degree 10', '→', { text: '10 roots', on: true }, '(with multiplicity)']] },
      ],
      lines: [
        { say: 'Now back to the question. The fundamental theorem of algebra says that a polynomial of degree n has exactly n complex roots, counting repeated roots.', show: ['end', 'ans.0'] },
        { say: 'So a polynomial of degree ten has exactly ten roots. Some may be real, some may be complex, and some may be repeated.' },
        { say: 'If its coefficients are real, the complex ones come in conjugate pairs, so there is always an even number of them. In the next lesson, we start on vectors. See you there!' },
      ],
    },
  ],
};

export default video;
