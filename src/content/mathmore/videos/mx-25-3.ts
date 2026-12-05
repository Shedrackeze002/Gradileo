import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-25-3',
  lessonId: 'mx-25-3',
  title: 'Heron’s Formula',
  style: 'paper',
  thumbnail: 'm',
  summary: 'Heron’s formula gives the area of a triangle from its three sides. Find the semi-perimeter s = (a + b + c)/2, then Area = √(s(s − a)(s − b)(s − c)). For sides 13, 14 and 15, s = 21 and the area is √7056 = 84. The height from a side is 2 × Area ÷ base, and a quadrilateral splits into two triangles along a diagonal.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Heron’s formula', md: 'A triangular field with sides 13 m, 14 m and 15 m.', question: 'What is its area, with no height or angle?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['13', '·', '14', '·', '15']] },
      ],
      lines: [
        { say: 'A surveyor measures the three sides of a triangular field with a tape: thirteen, fourteen and fifteen metres.', show: 'hook' },
        { say: 'Measuring a height or an angle across a field is much harder.', show: 'x' },
        { say: 'The usual formulas need a height or an angle. So what is the area, from the three sides alone?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to use Heron’s formula to find the area of a triangle from its three sides.' },
      ],
    },
    {
      chapter: 'The formula',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the formula' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Heron’s formula', md: 'For sides $a$, $b$ and $c$, with semi-perimeter $s = \\dfrac{a + b + c}{2}$:' },
        { kind: 'math', id: 'm', size: 'xl', lines: ['\\text{Area} = \\sqrt{s(s - a)(s - b)(s - c)}'] },
      ],
      lines: [
        { say: 'First find the semi-perimeter, s, which is half the perimeter.', show: ['step', 'def'] },
        { say: 'Then multiply s by s minus each side in turn, and take the square root. That is the area.', show: 'm.0', focus: 'm.0' },
      ],
    },
    {
      chapter: 'A whole-number answer',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'a whole-number answer' },
        { kind: 'text', id: 'q', md: 'Find the area of a triangle with sides $13$, $14$ and $15$ cm.', size: 'md' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['s = \\dfrac{13 + 14 + 15}{2} = 21', '\\text{Area} = \\sqrt{21 \\times 8 \\times 7 \\times 6}', '= \\sqrt{7056} = 84 \\text{ cm}^2'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Use half the perimeter', md: '$s$ is $21$, not the perimeter $42$.' },
      ],
      lines: [
        { say: 'Find the area of a triangle with sides thirteen, fourteen and fifteen centimetres.', show: ['step', 'q'] },
        { say: 'The perimeter is forty-two, so the semi-perimeter is twenty-one.', show: 'm.0', focus: 'm.0' },
        { say: 'Twenty-one minus each side gives eight, seven and six.', show: 'm.1', focus: 'm.1' },
        { say: 'Their product with twenty-one is seven thousand and fifty-six, and its square root is eighty-four. The area is eighty-four square centimetres.', show: 'm.2', focus: 'm.2' },
        { say: 'Make sure to use half the perimeter. Using the whole perimeter gives a much larger, wrong answer.', show: 'oops' },
      ],
    },
    {
      chapter: 'Heights and plots',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'heights and plots' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['84 = \\dfrac{1}{2} \\times 15 \\times h \\ \\Rightarrow \\ h = \\dfrac{2 \\times 84}{15} = 11.2'] },
        { kind: 'math', id: 'n', size: 'lg', lines: ['5, 12, 13: \\ s = 15, \\ \\sqrt{15 \\times 10 \\times 3 \\times 2} = 30', '10, 13, 13: \\ s = 18, \\ \\sqrt{18 \\times 8 \\times 5 \\times 5} = 60', '\\text{plot} = 30 + 60 = 90 \\text{ m}^2'] },
      ],
      lines: [
        { say: 'The area is also a half times the base times the height. So once Heron’s formula gives the area, we can find the height from any side. From the fifteen centimetre side, the height is eleven point two centimetres.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'A diagonal splits a quadrilateral into two triangles. A plot with sides five, twelve, ten and thirteen metres has a diagonal of thirteen metres.', show: 'n.0', focus: 'n.0' },
        { say: 'The first triangle has sides five, twelve and thirteen, and its area is thirty. The second has sides ten, thirteen and thirteen, and its area is sixty.', show: 'n.1', focus: 'n.1' },
        { say: 'So the plot has an area of ninety square metres.', show: 'n.2', focus: 'n.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A field has sides $8$ m, $11$ m and $13$ m. Find its area.',
          choices: ['$43.82$ m²', '$32.00$ m²', '$87.64$ m²', '$1920$ m²'],
          answer: 0,
          working: '$s = 16$, so the area is $\\sqrt{16 \\times 8 \\times 5 \\times 3} = \\sqrt{1920} \\approx 43.82$ m².',
        },
      ],
      lines: [
        { say: 'Your turn. A field has sides of eight, eleven and thirteen metres. Find its area. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. The semi-perimeter is sixteen, so the area is the square root of sixteen times eight times five times three, which is the square root of one thousand nine hundred and twenty, about forty-three point eight two square metres. Choice D forgets the square root.', show: 'q.answer' },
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
            ['s', '=', 'half the perimeter'],
            ['area', '=', { text: '√(s(s − a)(s − b)(s − c))', on: true }],
            ['height', '=', '2 × area ÷ side'],
            ['quadrilateral', '→', 'two triangles'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The semi-perimeter is half the perimeter.', show: ['step', 'recap.0'] },
        { say: 'Heron’s formula gives the area as the square root of s times s minus each side.', show: 'recap.1' },
        { say: 'The height from a side is twice the area divided by that side.', show: 'recap.2' },
        { say: 'And a quadrilateral splits into two triangles along a diagonal, so add their areas.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the field',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the field', md: 'Half the perimeter is 21.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['√(21 × 8 × 7 × 6)', '=', '√7056', '=', { text: '84 m²', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the field. The perimeter is forty-two metres, so the semi-perimeter is twenty-one.', show: ['end', 'ans.0'] },
        { say: 'Subtract each side from twenty-one to get eight, seven and six. Then the area is the square root of twenty-one times eight times seven times six.' },
        { say: 'That is the square root of seven thousand and fifty-six, which is exactly eighty-four square metres. See you in the next lesson!' },
      ],
    },
  ],
};

export default video;
