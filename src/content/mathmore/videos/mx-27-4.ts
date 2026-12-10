import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-27-4',
  lessonId: 'mx-27-4',
  title: 'The Ratio Theorem and Collinear Points',
  style: 'paper',
  thumbnail: 'm',
  summary: 'The vector from A to B is b − a, and the midpoint of AB has position vector ½(a + b). The ratio theorem: if AP : PB = m : n, then OP = (na + mb)/(m + n), with the numbers crossing over. A, B and C are collinear when AC is a scalar multiple of AB; for A(1, 3), B(4, 9) and C(7, k), AC = 2AB gives k = 15.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The ratio theorem', md: 'A is (1, 2) and B is (9, 6).', question: 'Where is the point a quarter of the way from A to B?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['A', '·', 'P', '·', '·', '·', 'B']] },
      ],
      lines: [
        { say: 'Vectors can do geometry without any angles or lengths.', show: 'hook' },
        { say: 'Take the points A at one, two and B at nine, six.', show: 'x' },
        { say: 'We want the point P that divides A B in the ratio one to three. So where is the point a quarter of the way from A to B?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to find the point that divides a line in a given ratio, and test whether three points lie on one straight line.' },
      ],
    },
    {
      chapter: 'Position vectors',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'position vectors' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Position vector', md: 'The vector $\\overrightarrow{OA} = \\mathbf{a}$ from the origin to $A$. Then $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\overrightarrow{OM} = \\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})', '\\tfrac{1}{2}\\left[\\begin{pmatrix} 2 \\\\ 5 \\end{pmatrix} + \\begin{pmatrix} 8 \\\\ 1 \\end{pmatrix}\\right] = \\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}'] },
      ],
      lines: [
        { say: 'The position vector of a point A is the vector from the origin to A, written as bold "a". To travel from A to B, go back to the origin and out again, so the vector from A to B is b minus "a".', show: ['step', 'def'] },
        { say: 'The midpoint M is halfway along, so its position vector is the average of the two: a half of "a" plus b.', show: 'm.0', focus: 'm.0' },
        { say: 'For position vectors two, five and eight, one, the midpoint has position vector five, three.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'The ratio theorem',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'the ratio theorem' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Ratio theorem', md: 'If $AP : PB = m : n$, then $\\overrightarrow{OP} = \\dfrac{n\\mathbf{a} + m\\mathbf{b}}{m + n}$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['AP : PB = 2 : 3: \\ \\overrightarrow{OP} = \\dfrac{3\\mathbf{a} + 2\\mathbf{b}}{5}', '= \\dfrac{1}{5}\\left[\\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix} + \\begin{pmatrix} 22 \\\\ 14 \\end{pmatrix}\\right] = \\begin{pmatrix} 5 \\\\ 4 \\end{pmatrix}'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'The numbers cross over', md: '$P$ is nearer to $A$, so $\\mathbf{a}$ gets the larger weight.' },
      ],
      lines: [
        { say: 'If P divides AB in the ratio m to n, then P is m over m plus n of the way from A to B. Collecting the terms gives the ratio theorem.', show: ['step', 'def'] },
        { say: 'Let "a" be one, two and b be eleven, seven, with AP to PB equal to two to three. Then OP is three "a" plus two b, all over five.', show: 'm.0', focus: 'm.0' },
        { say: 'Three "a" is three, six, and two b is twenty-two, fourteen. Their sum over five is five, four.', show: 'm.1', focus: 'm.1' },
        { say: 'Notice that the numbers cross over. P is nearer to A, so "a" gets the larger weight, three.', show: 'oops' },
      ],
    },
    {
      chapter: 'Collinear points',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'collinear points' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Collinear', md: 'Points on one straight line. $A$, $B$ and $C$ are collinear when $\\overrightarrow{AC} = k\\overrightarrow{AB}$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['A(1, 3), \\ B(4, 9), \\ C(7, k)', '\\overrightarrow{AB} = \\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix}, \\quad \\overrightarrow{AC} = \\begin{pmatrix} 6 \\\\ k - 3 \\end{pmatrix}', '6 = 2 \\times 3, \\ \\text{so } k - 3 = 12 \\text{ and } k = 15'] },
      ],
      lines: [
        { say: 'Points are collinear when they lie on one straight line. If AC is a multiple of AB, the two vectors are parallel, and since they share the point A, they lie on the same line.', show: ['step', 'def'] },
        { say: 'Suppose these three points are collinear. Let’s find k.', show: 'm.0', focus: 'm.0' },
        { say: 'AB is three, six, and AC is six and k minus three.', show: 'm.1', focus: 'm.1' },
        { say: 'The top entries show that AC is twice AB. So k minus three is twice six, which is twelve, and k is fifteen.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: '$\\mathbf{a} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$, $\\mathbf{b} = \\begin{pmatrix} 10 \\\\ 9 \\end{pmatrix}$ and $AP : PB = 3 : 1$. Find $\\overrightarrow{OP}$.',
          choices: ['$\\begin{pmatrix} 8 \\\\ 7 \\end{pmatrix}$', '$\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$', '$\\begin{pmatrix} 6 \\\\ 5 \\end{pmatrix}$', '$\\begin{pmatrix} 9 \\\\ 8 \\end{pmatrix}$'],
          answer: 0,
          working: '$\\overrightarrow{OP} = \\dfrac{\\mathbf{a} + 3\\mathbf{b}}{4} = \\dfrac{1}{4}\\begin{pmatrix} 32 \\\\ 28 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 7 \\end{pmatrix}$.',
        },
      ],
      lines: [
        { say: 'Your turn. P divides AB in the ratio three to one. Find the position vector of P. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. OP is "a" plus three b, all over four, which is thirty-two, twenty-eight over four, or eight, seven. Choice B puts the weights the wrong way round.', show: 'q.answer' },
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
            ['AB', '=', 'b − a', '·', 'midpoint', '=', 'average'],
            ['ratio theorem', '→', { text: 'numbers cross over', on: true }],
            ['collinear', '→', 'one vector a multiple of another'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The vector from A to B is b minus "a", and the midpoint is the average of the position vectors.', show: ['step', 'recap.0'] },
        { say: 'The ratio theorem gives the point that divides AB in a ratio, with the numbers crossing over.', show: 'recap.1' },
        { say: 'And three points are collinear when one vector between them is a multiple of another.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the point',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the point', md: 'Cross the numbers over: (3a + 1b) ÷ 4.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['(3(1, 2) + (9, 6)) ÷ 4', '=', { text: '(3, 3)', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the point. For a ratio of one to three, the ratio theorem gives three "a" plus one b, all over four. The numbers cross over.', show: ['end', 'ans.0'] },
        { say: 'Three times one, two is three, six. Add nine, six to get twelve, twelve, and divide by four.' },
        { say: 'So P is at three, three, which is a quarter of the way along, just as it should be. See you in the next lesson!' },
      ],
    },
  ],
};

export default video;
