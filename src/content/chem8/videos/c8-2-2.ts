import type { Explainer } from '@/video/script.ts';
import { hammeredCopper } from '../../chem10/videos/lib/c10-particles.ts';

// The particles here are simulated (src/video/particles.ts); see hammeredCopper.
const hit = hammeredCopper('hit');

const video: Explainer = {
  id: 'c8-2-2',
  lessonId: 'c8-2-2',
  title: 'Metals and Non-metals',
  style: 'paper',
  thumbnail: 'props',
  summary:
    'Metals are shiny, conduct heat and electricity, and are malleable and ductile. Non-metals are mostly dull, brittle insulators, and many are gases. In the periodic table, metals are to the left of the zigzag line, non-metals to its right, and metalloids such as silicon sit next to it.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Metals and non-metals', md: 'Silicon is shiny like a metal, but brittle.', question: 'Is it a metal or a non-metal?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['shiny', '·', 'brittle', '·', 'silicon']] },
      ],
      lines: [
        { say: 'About three quarters of the elements are metals.', show: 'hook' },
        { say: 'A zigzag line, like a staircase, runs down the right side of the periodic table and splits the metals from the non-metals.', show: 'x' },
        { say: 'Silicon is shiny like a metal, but it shatters when you hit it. So is it a metal or a non-metal?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to compare metals and non-metals, and decide which kind an element is.' },
      ],
    },
    {
      chapter: 'Properties',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'properties' },
        {
          kind: 'table',
          id: 'props',
          head: ['Property', 'Metals', 'Non-metals'],
          rows: [
            ['appearance', 'shiny', 'usually dull'],
            ['conduct heat and electricity?', 'yes, well', 'no: insulators'],
            ['when hit', 'bend or flatten', 'shatter, if solid'],
            ['at room temperature', 'solids', 'many are gases'],
          ],
        },
        { kind: 'callout', id: 'exc', tone: 'mistake', title: 'Exceptions', md: '**Mercury** is a liquid metal. **Graphite**, a form of carbon, is a non-metal that conducts electricity.' },
      ],
      lines: [
        { say: 'Metals are usually shiny, or lustrous. Non-metals are usually dull.', show: ['step', 'props', 'props.0'], focus: 'props.0' },
        { say: 'Metals are good conductors of heat and electricity. Non-metals are poor conductors, so they are called insulators.', show: 'props.1', focus: 'props.1' },
        { say: 'Metals are malleable, which means they can be hammered into shape, and ductile, which means they can be drawn into wires. Solid non-metals are brittle: they shatter when hit.', show: 'props.2', focus: 'props.2' },
        { say: 'Metals are solids at room temperature, while many non-metals are gases, like oxygen and nitrogen.', show: 'props.3', focus: 'props.3' },
        { say: 'There are exceptions. Mercury is a metal, but it is a liquid. And graphite, a form of carbon, is a non-metal that conducts electricity.', show: 'exc' },
      ],
    },
    {
      chapter: 'Hitting, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'hitting, up close' }, hit],
      lines: [
        { say: 'Why can a metal be hammered into shape? Let’s look at a bar of copper, up close. Its atoms sit in neat layers.', show: ['step', 'hit', 'hit.labels', 'hit.key'] },
        { say: 'Now hit it, pushing the top one way and the bottom the other. The layers of atoms slide over one another, but they stay held together.', play: 'hit.hit' },
        { say: 'So the copper changes shape without breaking. That is what malleable means. A solid non-metal, like sulfur, cannot do this: it shatters instead.' },
      ],
    },
    {
      chapter: 'Using the table',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'using the table' },
        {
          kind: 'bullets',
          id: 'pos',
          items: [
            'Left of the zigzag line: **metals** (sodium, iron, copper).',
            'Right of the line: **non-metals** (carbon, oxygen, chlorine).',
            'Next to the line: **metalloids** (silicon).',
          ],
        },
      ],
      lines: [
        { say: 'You can also decide from an element’s position. To the left of the zigzag line, and in the middle of the table, are the metals, like sodium, iron and copper.', show: ['step', 'pos.0'], focus: 'pos.0' },
        { say: 'To the right of the line are the non-metals, like carbon, oxygen and chlorine. Hydrogen is the odd one out: it sits above group one, but it is a non-metal gas.', show: 'pos.1', focus: 'pos.1' },
        { say: 'Right next to the line are the metalloids, which have some properties of each. Silicon is shiny but brittle, and it conducts a little, which makes it useful in computer chips.', show: 'pos.2', focus: 'pos.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'An element is a yellow solid that shatters when hit and does not conduct electricity. What is it most likely to be?',
          choices: ['a metal', 'a metalloid', 'a non-metal', 'a liquid metal'],
          answer: 2,
          working: 'It is dull, brittle and an insulator: all non-metal properties. It could be sulfur.',
        },
      ],
      lines: [
        { say: 'Your turn. An element is a yellow solid that shatters when hit and does not conduct electricity. What is it most likely to be? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, a non-metal. It is dull, brittle and an insulator, which are all non-metal properties. In fact, this describes sulfur.', show: 'q.answer' },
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
            ['metals', '→', 'shiny, conduct, malleable'],
            ['non-metals', '→', 'dull, brittle, insulators'],
            ['left of zigzag', '→', 'metals', '·', 'right', '→', 'non-metals'],
            ['next to the line', '→', { text: 'metalloids', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Metals are shiny, conduct heat and electricity, and are malleable and ductile.', show: ['step', 'recap.0'] },
        { say: 'Non-metals are mostly dull, brittle insulators, and many are gases.', show: 'recap.1' },
        { say: 'In the periodic table, metals are to the left of the zigzag line and non-metals to its right.', show: 'recap.2' },
        { say: 'And metalloids, like silicon, sit next to the line.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to silicon',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to silicon', md: 'Silicon sits right next to the zigzag line.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['silicon', '→', { text: 'a metalloid', on: true }]] },
      ],
      lines: [
        { say: 'Now back to silicon. It sits right next to the zigzag line, and it has some properties of each kind.', show: ['end', 'ans.0'] },
        { say: 'So it is neither, and chemists call it a metalloid. Its in-between way of conducting electricity is exactly why it is used to make computer chips. Next, you will meet three famous families of elements.' },
      ],
    },
  ],
};

export default video;
