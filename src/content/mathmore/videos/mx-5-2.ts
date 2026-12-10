import type { Explainer } from '@/video/script.ts';

const A = '\\begin{bmatrix} 1 & 4 \\\\ -2 & 3 \\end{bmatrix}';
const B = '\\begin{bmatrix} 5 & 0 \\\\ 1 & -6 \\end{bmatrix}';

const video: Explainer = {
  id: 'mx-5-2',
  lessonId: 'mx-5-2',
  title: 'Matrices',
  style: 'paper',
  thumbnail: false,
  summary: 'A matrix is a rectangular array; an m × n matrix has m rows and n columns. Matrices of the same size are added entry by entry, and a scalar multiplies every entry. Each entry of AB is a row of A times a column of B, so the order matters and AB is usually not BA.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Matrices', md: 'A shop records its sales of three items over two days.', question: 'How can one grid of numbers do so much?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['2 rows', '×', '3 columns']] },
      ],
      lines: [
        { say: 'A shop records how many of three items it sold on each of two days, in a grid of numbers.', show: 'hook' },
        { say: 'A grid like this is called a matrix.', show: 'x' },
        { say: 'Matrices are used to organise data, to move shapes around a screen, and to solve equations. So how can one grid of numbers do so much?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to add, scale and multiply matrices.' },
      ],
    },
    {
      chapter: 'Matrices',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'matrices' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Matrix', md: 'A rectangular array of numbers in **rows** and **columns**. With $m$ rows and $n$ columns, its **dimensions** are $m \\times n$. The number in row $i$, column $j$ is the **entry** $a_{ij}$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['A = \\begin{bmatrix} 2 & -1 & \\opp{5} \\\\ 0 & 3 & 4 \\end{bmatrix} \\qquad 2 \\times 3, \\quad a_{13} = \\opp{5}'] },
      ],
      lines: [
        { say: 'A matrix is a rectangular array of numbers, arranged in rows and columns.', show: ['step', 'def'] },
        { say: 'A matrix with m rows and n columns has dimensions m by n. Rows always come first.' },
        { say: 'This matrix has two rows and three columns, so it is a two by three matrix.', show: 'm.0', focus: 'm.0' },
        { say: 'Each number in it is called an entry. The entry in row one, column three is called "a" one three, and here it is five.' },
      ],
    },
    {
      chapter: 'Adding and scaling',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'adding and scaling' },
        { kind: 'math', id: 'm', size: 'lg', lines: [`A = ${A} \\qquad B = ${B}`, `2A = \\begin{bmatrix} 2 & 8 \\\\ -4 & 6 \\end{bmatrix}`, `2A + B = \\begin{bmatrix} 2 + 5 & 8 + 0 \\\\ -4 + 1 & 6 + ({-6}) \\end{bmatrix} = \\begin{bmatrix} 7 & 8 \\\\ -3 & 0 \\end{bmatrix}`] },
      ],
      lines: [
        { say: 'Matrices with the same dimensions are added entry by entry. And to multiply a matrix by a number, a scalar, multiply every entry by it. Let’s find two A plus B for these two matrices.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'First, two A. Double every entry of A: two, eight, negative four, six.', show: 'm.1', focus: 'm.1' },
        { say: 'Then add B, entry by entry. Two plus five is seven, eight plus zero is eight, negative four plus one is negative three, and six plus negative six is zero.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Multiplying matrices',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'multiplying matrices' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Matrix multiplication', md: 'The entry in row $i$, column $j$ of $AB$ is **row $i$ of $A$** times **column $j$ of $B$**: multiply the matching entries and add. $AB$ exists only when $A$ has as many columns as $B$ has rows.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\begin{bmatrix} \\adj{a} & \\adj{b} \\\\ c & d \\end{bmatrix}\\begin{bmatrix} \\opp{e} & f \\\\ \\opp{g} & h \\end{bmatrix} = \\begin{bmatrix} \\adj{a}\\opp{e} + \\adj{b}\\opp{g} & af + bh \\\\ ce + dg & cf + dh \\end{bmatrix}'] },
      ],
      lines: [
        { say: 'Multiplying matrices is different. Each entry of the product combines a whole row of the first matrix with a whole column of the second.', show: ['step', 'def'] },
        { say: 'For the entry in row i and column j, take row i of A and column j of B. Multiply the matching entries, and add.' },
        { say: 'For the top left entry, take the top row, "a", b, and the left column, e, g. Multiply "a" by e and b by g, and add: "a" e plus b g.', show: 'm.0', focus: 'm.0' },
        { say: 'So the product only exists when the first matrix has as many columns as the second has rows: each row must be as long as each column.' },
      ],
    },
    {
      chapter: 'An example',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'an example' },
        { kind: 'math', id: 'm', size: 'md', lines: [`AB = ${A}${B}`, '\\text{Row 1: } 1(5) + 4(1) = 9 \\qquad 1(0) + 4({-6}) = -24', '\\text{Row 2: } {-2}(5) + 3(1) = -7 \\qquad {-2}(0) + 3({-6}) = -18', 'AB = \\begin{bmatrix} 9 & -24 \\\\ -7 & -18 \\end{bmatrix}'] },
      ],
      lines: [
        { say: 'Let’s find A B for the same two matrices.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Row one of A is one, four. Times column one of B, five, one: one times five plus four times one is nine. Times column two, zero, negative six: one times zero plus four times negative six is negative 24.', show: 'm.1', focus: 'm.1' },
        { say: 'Row two of "A" is negative two, three. Times column one: negative ten plus three, which is negative seven. Times column two: zero plus negative eighteen, which is negative eighteen.', show: 'm.2', focus: 'm.2' },
        { say: 'So A B has the entries nine, negative 24, negative seven and negative eighteen.', show: 'm.3', focus: 'm.3' },
      ],
    },
    {
      chapter: 'Watch out',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'watch out' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Multiplying entry by entry', md: 'Matrices are **not** multiplied entry by entry: each entry of the product combines a whole row with a whole column. And the order matters: in general, $AB \\ne BA$.' },
      ],
      lines: [
        { say: 'A common mistake is to multiply matrices entry by entry, the way we add them. That is not how it works: each entry of the product combines a whole row with a whole column.', show: ['step', 'oops'] },
        { say: 'Also, the order matters. In general, A B is not the same as B A. Try finding B A for these matrices, and you will get a different answer.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Find the top left entry of $\\begin{bmatrix} 2 & 3 \\\\ 1 & 0 \\end{bmatrix}\\begin{bmatrix} 4 & 1 \\\\ 5 & 2 \\end{bmatrix}$.',
          choices: ['$8$', '$23$', '$11$', '$14$'],
          answer: 1,
          working: 'Row $1$ times column $1$: $2 \\times 4 + 3 \\times 5 = 8 + 15 = 23$.',
        },
      ],
      lines: [
        { say: 'Your turn. Find the top left entry of the product on the screen. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Take row one of the first matrix, two, three, and column one of the second, four, five. Two times four plus three times five is eight plus fifteen, which is 23. Choice A multiplies only the top left entries.', show: 'q.answer' },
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
            ['m × n', '→', 'm rows', '·', 'n columns'],
            ['add', '→', 'entry by entry', '·', 'scalar', '→', 'every entry'],
            ['AB', '→', 'row of A', '·', 'column of B'],
            ['AB', '≠', { text: 'BA', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A matrix is a rectangular array, and an m by n matrix has m rows and n columns.', show: ['step', 'recap.0'] },
        { say: 'Add matrices of the same size entry by entry, and a scalar multiplies every entry.', show: 'recap.1' },
        { say: 'Each entry of A B is a row of A times a column of B.', show: 'recap.2' },
        { say: 'And the order matters: A B is usually not B A.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the shop',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the shop', md: 'One multiplication gives every day’s takings.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['sales', '×', 'prices', '→', { text: 'money taken each day', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the shop. Put the prices of the three items in a column, and multiply the sales matrix by it.', show: ['end', 'ans.0'] },
        { say: 'Each row of sales times the column of prices gives the money taken on that day, so one multiplication does all the work.' },
        { say: 'That is the power of matrices: a whole table of calculations, done together in one step. In the next lesson, we find the determinant and the inverse of a matrix, and use them to solve equations. See you there!' },
      ],
    },
  ],
};

export default video;
