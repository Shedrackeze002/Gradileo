import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-26-1',
  lessonId: 'mx-26-1',
  title: 'Nominal and Effective Interest Rates',
  style: 'paper',
  thumbnail: 'm',
  summary: 'The nominal rate is the quoted yearly rate; the effective rate gives the same growth with interest added once a year. With interest added m times a year, 1 + i = (1 + r/m)^m, so 12% compounded monthly is 12.68% effective. Compare offers by their effective rates. For t years, A = P(1 + r/m)^(mt).',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Nominal and effective rates', md: 'Two banks both advertise 12% per year.', question: 'Do they pay the same?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['12% once a year', '·', '12% added monthly']] },
      ],
      lines: [
        { say: 'Two banks both advertise twelve percent per year.', show: 'hook' },
        { say: 'One adds the interest once, at the end of the year. The other adds one percent every month.', show: 'x' },
        { say: 'The advertised rate is the same. So do they pay the same?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the difference between nominal and effective rates, and how to compare offers fairly.' },
      ],
    },
    {
      chapter: 'Two kinds of rate',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'two kinds of rate' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Nominal and effective rates', md: 'The **nominal rate** is the quoted yearly rate. The **effective rate** is the rate that gives the same growth with interest added once a year.' },
        { kind: 'math', id: 'm', size: 'xl', lines: ['1 + i = \\left(1 + \\dfrac{r}{m}\\right)^m'] },
      ],
      lines: [
        { say: 'The nominal rate is the yearly rate that is quoted, before we take account of how often interest is added. The effective rate is the rate that would give the same growth if interest were added just once a year.', show: ['step', 'def'] },
        { say: 'If the nominal rate is r and interest is added m times a year, each time the rate is r over m. After one year, one dollar has grown to one plus r over m, to the power m. That equals one plus the effective rate, i.', show: 'm.0', focus: 'm.0' },
        { say: 'For interest added half-yearly, m is two. Quarterly, m is four, and monthly, m is twelve.' },
      ],
    },
    {
      chapter: 'Finding the effective rate',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'finding the effective rate' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['8\\% \\text{ quarterly}: \\ 1 + i = 1.02^4 \\approx 1.082432 \\ \\Rightarrow \\ 8.24\\%', '12\\% \\text{ monthly}: \\ 1 + i = 1.01^{12} \\approx 1.126825 \\ \\Rightarrow \\ 12.68\\%'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Compare effective rates', md: '$10\\%$ compounded monthly is $10.47\\%$ effective, which beats $10.25\\%$ compounded once a year.' },
      ],
      lines: [
        { say: 'A nominal rate of eight percent compounded quarterly gives two percent each quarter. One point zero two to the power four is about one point zero eight two four, so the effective rate is about eight point two four percent.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Twelve percent compounded monthly gives one percent each month. One point zero one to the power twelve is about one point one two six eight, so the effective rate is twelve point six eight percent.', show: 'm.1', focus: 'm.1' },
        { say: 'So the bank that adds interest monthly really pays more. A higher nominal rate is not always the better offer, so change both offers to effective rates before comparing them.', show: 'oops' },
      ],
    },
    {
      chapter: 'Back to nominal',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'back to nominal' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['1.1 = \\left(1 + \\dfrac{r}{4}\\right)^4', '1 + \\dfrac{r}{4} = 1.1^{1/4} \\approx 1.024114', 'r \\approx 4 \\times 0.024114 \\approx 9.65\\%'] },
      ],
      lines: [
        { say: 'To go back from an effective rate to a nominal rate, use the same formula and solve for r. Suppose the effective rate is ten percent, compounded quarterly.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Take the fourth root of one point one.', show: 'm.1', focus: 'm.1' },
        { say: 'Then subtract one and multiply by four. The nominal rate is about nine point six five percent, a little less than the effective rate, as it must be.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Compound interest',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'compound interest' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['A = P\\left(1 + \\dfrac{r}{m}\\right)^{mt}', 'A = 2000 \\times 1.005^{36} \\approx 2393.36'] },
        { kind: 'text', id: 'q', md: '\\$2,000 for $3$ years at $6\\%$ per year, compounded monthly.', size: 'md' },
      ],
      lines: [
        { say: 'For an amount P invested for t years at a nominal rate r, compounded m times a year, the rate for one period is r over m, and there are m t periods.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Two thousand dollars is invested for three years at six percent per year, compounded monthly.', show: 'q' },
        { say: 'The monthly rate is half a percent, and there are thirty-six months. The final amount is two thousand three hundred and ninety-three dollars and thirty-six cents.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Find the effective rate for a nominal rate of $6\\%$ per year, compounded half-yearly.',
          choices: ['$6.00\\%$', '$3.00\\%$', '$6.09\\%$', '$6.17\\%$'],
          answer: 2,
          working: '$1 + i = 1.03^2 = 1.0609$, so $i = 6.09\\%$.',
        },
      ],
      lines: [
        { say: 'Your turn. Find the effective rate for a nominal rate of six percent per year, compounded half-yearly. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. Each half-year the rate is three percent, and one point zero three squared is one point zero six zero nine, so the effective rate is six point zero nine percent. Choice D is the effective rate for monthly compounding.', show: 'q.answer' },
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
            ['nominal', '→', 'quoted', '·', 'effective', '→', 'same growth, once a year'],
            ['1 + effective', '=', '(1 + r ÷ m)ᵐ'],
            ['compare', '→', { text: 'effective rates', on: true }],
            ['compound', '→', 'rate per period', '·', 'number of periods'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The nominal rate is the quoted yearly rate, and the effective rate gives the same growth with interest added once a year.', show: ['step', 'recap.0'] },
        { say: 'One plus the effective rate equals one plus r over m, to the power m.', show: 'recap.1' },
        { say: 'To compare offers, change each one to its effective rate.', show: 'recap.2' },
        { say: 'And for compound interest, use the rate for one period and the number of periods.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the banks',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the banks', md: 'Monthly interest earns interest of its own.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['1.01¹²', '≈', '1.1268', '→', { text: '12.68%', on: true }, '>', '12%']] },
      ],
      lines: [
        { say: 'Now back to the banks. Adding one percent a month means the balance is multiplied by one point nought one, twelve times over.', show: ['end', 'ans.0'] },
        { say: 'One point nought one to the power twelve is about one point one two six eight, so the effective rate is about twelve point six eight percent.' },
        { say: 'The monthly bank pays more, because each month’s interest starts earning interest of its own. See you in the next lesson!' },
      ],
    },
  ],
};

export default video;
