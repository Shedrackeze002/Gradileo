import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-20-3',
  lessonId: 'mx-20-3',
  title: 'The Constant of Proportionality',
  style: 'paper',
  thumbnail: 'm',
  summary: 'In a proportional relationship y = kx, and the constant of proportionality is k = y ÷ x, the amount of y for each 1 of x. Rope that costs $20 for 8 m has k = 2.5 dollars per metre. On a graph the relationship is a straight line through (0, 0) with slope k. A rule such as y = 3x + 1 is not proportional.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The constant of proportionality', md: 'A tap fills a tank: 12 litres in 3 minutes.', question: 'How much water after 10 minutes?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['double the time', '→', 'double the water']] },
      ],
      lines: [
        { say: 'A tap fills a tank at a steady rate, twelve litres in three minutes.', show: 'hook' },
        { say: 'Doubling the time doubles the water. Relationships like this are proportional.', show: 'x' },
        { say: 'Each one is controlled by a single number. So how much water is there after ten minutes?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to find the constant of proportionality from a pair of values, a table or a graph, and tell when a relationship is not proportional.' },
      ],
    },
    {
      chapter: 'Proportional relationships',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'proportional relationships' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Proportional relationship', md: 'Two quantities are proportional when one is always the same multiple of the other.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['y = kx', 'k = \\frac{y}{x}'] },
        { kind: 'callout', id: 'def2', tone: 'definition', title: 'Constant of proportionality', md: 'The number $k$: how much $y$ there is for each $1$ of $x$. It is the unit rate.' },
      ],
      lines: [
        { say: 'Two quantities are in a proportional relationship when one is always the same multiple of the other.', show: ['step', 'def'] },
        { say: 'We write this as y equals k times x, where k is a fixed number.', show: 'm.0', focus: 'm.0' },
        { say: 'The number k is called the constant of proportionality. It tells us how much y there is for each one of x, so it is the unit rate of the relationship.', show: 'def2' },
        { say: 'To find it, divide any value of y by its matching value of x.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Finding k from one pair',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'finding k from one pair' },
        { kind: 'text', id: 't', md: 'The cost $C$ dollars of rope is proportional to its length $L$ metres. A length of $8$ m costs 20 dollars.', size: 'md' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['k = \\frac{C}{L} = \\frac{20}{8} = 2.5', 'C = 2.5L'] },
      ],
      lines: [
        { say: 'The cost of some rope is proportional to its length. Eight metres of rope cost twenty dollars.', show: ['step', 't'] },
        { say: 'The constant of proportionality is the cost divided by the length. Twenty divided by eight is two point five.', show: 'm.0', focus: 'm.0' },
        { say: 'So the equation is C equals two point five L. The rope costs two dollars and fifty cents for every metre.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Tables and graphs',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'tables and graphs' },
        { kind: 'table', id: 'tb', head: ['Time, $t$ (h)', '$2$', '$5$', '$8$'], rows: [['Distance, $d$ (km)', '$90$', '$225$', '?']] },
        { kind: 'math', id: 'm', size: 'md', lines: ['k = \\frac{90}{2} = 45 \\qquad \\frac{225}{5} = 45', 'd = 45 \\times 8 = 360\\text{ km}'] },
        { kind: 'callout', id: 'key', tone: 'key', title: 'On a graph', md: 'A straight line through $(0, 0)$. The constant $k$ is the **slope** of the line.' },
      ],
      lines: [
        { say: 'In a table of a proportional relationship, dividing y by x gives the same answer in every column. Here is a table of distance against time.', show: ['step', 'tb'] },
        { say: 'Ninety divided by two is forty-five, and two hundred twenty-five divided by five is forty-five as well. So k is forty-five kilometres for every hour.', show: 'm.0', focus: 'm.0' },
        { say: 'For the missing value, multiply forty-five by eight. The distance is three hundred sixty kilometres.', show: 'm.1', focus: 'm.1' },
        { say: 'The graph of a proportional relationship is a straight line that passes through the origin. The constant of proportionality is the slope of that line.', show: 'key' },
      ],
    },
    {
      chapter: 'Proportional or not?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'proportional or not?' },
        { kind: 'table', id: 'tb', head: ['$x$', '$2$', '$4$', '$6$'], rows: [['$y$', '$7$', '$13$', '$19$']] },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\frac{7}{2} = 3.5 \\qquad \\frac{13}{4} = 3.25'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Checking differences, not quotients', md: 'A steady increase makes a straight line, but only a constant $y \\div x$ makes the relationship proportional. Here $y = 3x + 1$.' },
      ],
      lines: [
        { say: 'Is y proportional to x in this table?', show: ['step', 'tb'] },
        { say: 'Seven divided by two is three point five, but thirteen divided by four is three point two five. The quotients are different, so the relationship is not proportional.', show: 'm.0', focus: 'm.0' },
        { say: 'Notice that y goes up by six each time. A steady increase gives a straight line, but that is not enough. This rule is y equals three x plus one, and its line misses the origin.', show: 'oops' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'The mass $m$ grams of a wire is proportional to its length $L$ cm. A piece $12$ cm long has a mass of $30$ g. What is the mass of a piece $20$ cm long?',
          choices: ['$38$ g', '$8$ g', '$72$ g', '$50$ g'],
          answer: 3,
          working: '$k = \\dfrac{30}{12} = 2.5$ g for every cm, so $m = 2.5 \\times 20 = 50$ g.',
        },
      ],
      lines: [
        { say: 'Your turn. The mass of a wire is proportional to its length. A piece twelve centimetres long has a mass of thirty grams. What is the mass of a piece twenty centimetres long? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Thirty divided by twelve is two point five grams for every centimetre. Two point five times twenty is fifty grams.', show: 'q.answer' },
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
            ['y', '=', { text: 'kx', on: true }],
            ['k', '=', 'y ÷ x', '→', 'y for each 1 of x'],
            ['graph', '→', 'line through the origin', '·', 'slope k'],
            ['test', '→', 'y ÷ x for every pair'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a proportional relationship, y equals k times x.', show: ['step', 'recap.0'] },
        { say: 'The constant of proportionality is y divided by x, the amount of y for each one of x.', show: 'recap.1' },
        { say: 'On a graph, the relationship is a straight line through the origin, and k is its slope.', show: 'recap.2' },
        { say: 'To test a relationship, divide y by x for every pair.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the tank',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the tank', md: 'Find k, then use it.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['k', '=', '12 ÷ 3', '=', '4', '·', '4 × 10', '=', { text: '40 litres', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the tank. The constant is the water per minute: twelve divided by three, which is four litres per minute.', show: ['end', 'ans.0'] },
        { say: 'So the rule is y equals four x, and after ten minutes there are forty litres.' },
        { say: 'Every pair of values in the table gives the same k, which is how we know the relationship really is proportional. In the next lesson, we sort the real numbers into sets. See you there!' },
      ],
    },
  ],
};

export default video;
