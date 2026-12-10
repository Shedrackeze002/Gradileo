import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts). The stone's particles hold tightly
// together and are pulled down far harder than the water's, so the stone sinks and the water it
// pushes aside raises the level (the part `level`).

/** A stone held over water in a cylinder, to lower in. */
const stone: ParticlesEl = {
  kind: 'particles',
  id: 'd',
  boxes: [
    {
      id: 'c',
      state: 'liquid',
      kinds: [{ n: 10, bond: 10, heavy: 10, tone: 'opp', name: 'stone' }, { n: 44, heavy: 1, tone: 'adj', name: 'water' }],
      lump: true,
      above: 0.3,
      hold: true,
      cross: 0.3,
      width: 9,
      height: 12,
      temp: 0.47,
      level: true,
      label: 'a stone lowered into water',
    },
  ],
  clips: { drop: { phases: [{ dur: 0.6, release: ['c'] }, { dur: 9 }] } },
  key: true,
  height: 480,
};

const video: Explainer = {
  id: 'c7-1-3',
  lessonId: 'c7-1-3',
  title: 'Measuring Mass and Volume',
  style: 'paper',
  thumbnail: 'disp',
  summary:
    'Mass is measured with a balance and the volume of a liquid with a measuring cylinder, read at the bottom of the meniscus with your eye level. One millilitre is one cubic centimetre. The volume of an irregular solid is the rise in the water level when it sinks (displacement). Multiply by 1000 to change to the smaller unit and divide by 1000 to change to the bigger one.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Measuring volume', md: 'A key is lowered into water. The level rises from 50 mL to 58 mL.', question: 'What is the key’s volume?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['50 mL', '→', 'key goes in', '→', '58 mL']] },
      ],
      lines: [
        { say: 'Chemists measure all the time, and a measurement is only useful if it is read correctly and has the right unit.', show: 'hook' },
        { say: 'Here is a puzzle. A measuring cylinder holds fifty millilitres of water, and a small key is lowered in. The level rises to fifty-eight millilitres.', show: 'x' },
        { say: 'A key has no length, width and height to multiply. So what is its volume?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to read a measuring cylinder, find the volume of an odd-shaped object, and change between units.' },
      ],
    },
    {
      chapter: 'Reading a measuring cylinder',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'reading a measuring cylinder' },
        { kind: 'bullets', id: 'tools', items: ['**Mass**: a balance, in grams or kilograms.', '**Volume of a liquid**: a measuring cylinder, in millilitres or litres.', '$1\\ \\text{mL} = 1\\ \\text{cm}^3$'] },
        { kind: 'callout', id: 'men', tone: 'key', title: 'The meniscus', md: 'Water curves up at the glass. Put your eye **level** with it and read the **bottom** of the curve.' },
      ],
      lines: [
        { say: 'We measure mass with a balance, in grams or kilograms, and the volume of a liquid with a measuring cylinder, in millilitres or litres.', show: ['step', 'tools.0', 'tools.1'] },
        { say: 'Solids are measured in cubic centimetres, and one cubic centimetre is exactly the same volume as one millilitre.', show: 'tools.2', focus: 'tools.2' },
        { say: 'In a narrow cylinder, water curves up where it touches the glass. This curve is called the meniscus. Crouch so your eye is level with it, and read the scale at the bottom of the curve.', show: 'men' },
        { say: 'Looking down from above makes the reading too high, and looking up from below makes it too low.' },
      ],
    },
    {
      chapter: 'Volume by displacement',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'volume by displacement' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Displacement', md: 'A solid that sinks pushes aside its own volume of water, so the rise in the level is its volume.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{volume} = \\text{final reading} - \\text{first reading}', '= 48 - 35 = 13\\ \\text{cm}^3'] },
      ],
      lines: [
        { say: 'A box has a volume you can calculate. But what about a stone or a key? For a solid that sinks, we use displacement.', show: ['step', 'def'] },
        { say: 'A sinking solid pushes aside, or displaces, a volume of water equal to its own volume. So its volume is the final reading minus the first reading.', show: 'm.0', focus: 'm.0' },
        { say: 'A cylinder holds thirty-five millilitres of water. A stone is lowered in, and the level rises to forty-eight. The stone’s volume is thirteen cubic centimetres.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Displacement, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'displacement, up close' }, stone],
      lines: [
        { say: 'Here is displacement up close. The blue particles are water in a cylinder, and the orange ones are a stone held just above it. The dashed line marks the water level now.', show: ['step', 'd', 'd.labels', 'd.key', 'd.level'] },
        { say: 'Let’s lower the stone in. It sinks, and every water particle in its way has to move. They cannot go down through the stone, so they are pushed up, and the level rises.', play: 'd.drop', focus: 'd.c' },
        { say: 'The water now fills the space below the yellow line, stone and all. So the rise from the dashed line to the yellow line is exactly the space the stone takes up: its volume.' },
      ],
    },
    {
      chapter: 'Changing units',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'changing units' },
        { kind: 'table', id: 't', head: ['Mass', 'Volume'], rows: [['1 kg = 1000 g', '1 L = 1000 mL'], ['1 g = 1000 mg', '1 mL = 1 cm³']] },
        { kind: 'math', id: 'c', size: 'lg', lines: ['2.5\\ \\text{L} = 2.5 \\times 1000 = 2500\\ \\text{mL}', '750\\ \\text{g} = 750 \\div 1000 = 0.75\\ \\text{kg}'] },
      ],
      lines: [
        { say: 'Units of mass and volume are linked by thousands. One kilogram is a thousand grams, and one litre is a thousand millilitres.', show: ['step', 't'], focus: 't' },
        { say: 'To change to a smaller unit, multiply by a thousand, because there will be more of the smaller units. Two point five litres is two thousand five hundred millilitres.', show: 'c.0', focus: 'c.0' },
        { say: 'To change to a bigger unit, divide by a thousand. Seven hundred and fifty grams is zero point seven five kilograms.', show: 'c.1', focus: 'c.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A measuring cylinder holds 60 mL of water. A key is dropped in and the level rises to 67 mL. What is the volume of the key?',
          choices: ['7 cm³', '67 cm³', '127 cm³', '60 cm³'],
          answer: 0,
          working: 'The rise in the level is the key’s volume: 67 − 60 = 7 mL, and 1 mL = 1 cm³.',
        },
      ],
      lines: [
        { say: 'Your turn. A cylinder holds sixty millilitres of water. A key is dropped in, and the level rises to sixty-seven. What is the volume of the key? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. The rise is sixty-seven minus sixty, which is seven millilitres, or seven cubic centimetres.', show: 'q.answer' },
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
            ['eye level', '·', 'bottom of the meniscus'],
            ['1 mL', '=', '1 cm³'],
            ['irregular solid', '→', 'rise in water level'],
            ['× 1000', '→', 'smaller unit', '·', '÷ 1000', '→', 'bigger unit'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Read a measuring cylinder with your eye level, at the bottom of the meniscus.', show: ['step', 'recap.0'] },
        { say: 'One millilitre is one cubic centimetre.', show: 'recap.1' },
        { say: 'The volume of an irregular solid is the rise in the water level when it sinks.', show: 'recap.2' },
        { say: 'And multiply by a thousand to change to the smaller unit, or divide by a thousand for the bigger one.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the key',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the key', md: 'The water rises by exactly the key’s volume.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['58 mL − 50 mL', '=', { text: '8 mL = 8 cm³', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the key. When it sinks, it pushes aside its own volume of water, so the level rises by exactly that amount.', show: ['end', 'ans.0'] },
        { say: 'Fifty-eight take away fifty is eight millilitres, and one millilitre is one cubic centimetre, so the key’s volume is eight cubic centimetres. Next, you will put mass and volume together to find density.' },
      ],
    },
  ],
};

export default video;
