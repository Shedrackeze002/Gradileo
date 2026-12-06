import type { Explainer, ParticlesEl } from '@/video/script.ts';

/**
 * The worked example (simulated, src/video/particles.ts): a gas under a free piston, 2.40 L at
 * 300 K, warmed to 360 K, when the volume reads 2.88 L and the pressure has not changed.
 */
const balloon: ParticlesEl = {
  kind: 'particles',
  id: 'v',
  boxes: [{ id: 'b', state: 'gas', width: 8, height: 12, temp: 1.5, lid: 0.5, piston: true, kinds: [{ n: 12, bond: 0.15, heavy: 0 }] }],
  clips: { warm: { phases: [{ dur: 5, heat: { b: 1.8 }, lid: { b: 0.6 } }] } },
  gauge: { box: 'b', start: 100 },
  volume: { box: 'b', start: 2.4, decimals: 2 },
  thermometers: { marks: [{ at: 1.8, label: '360 K' }] },
  height: 500,
};

const video: Explainer = {
  id: 'c20-2-4-b',
  lessonId: 'c20-2-4',
  title: "Charles's Law and Gay-Lussac's Law, Part 2: Using Charles's Law",
  style: 'paper',
  thumbnailTitle: "Using Charles's Law",
  thumbnail: 'v',
  summary:
    "Solve Charles's law for the new volume, V₂ = V₁ × T₂/T₁, with both temperatures in kelvins: 3.50 L at 20 °C becomes 4.28 L at 85 °C. Using Celsius temperatures instead gives 14.9 L, which is far too large, because Celsius temperatures do not start at absolute zero.",
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Using Charles’s law', md: '2.0 L of air at 20 °C is warmed to 50 °C.', question: 'What is its new volume?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['2.0 L', '·', '20 °C', '→', '50 °C']] },
      ],
      lines: [
        { say: 'Warm the air in a balloon, and it swells. By how much?', show: 'hook' },
        { say: 'Take two point nought litres of air at twenty degrees Celsius, and warm it to fifty degrees at constant pressure.', show: 'x' },
        { say: 'The temperature in degrees Celsius has more than doubled. Does the volume double too?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to use Charles’s law to find a new volume, from temperatures in kelvins or degrees Celsius.' },
      ],
    },
    {
      chapter: 'Kelvin temperatures',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'Kelvin temperatures' }, balloon],
      right: [
        { kind: 'math', id: 'law', size: 'md', align: 'left', lines: ['V_2 = V_1 \\times \\dfrac{T_2}{T_1} \\qquad T_2 = T_1 \\times \\dfrac{V_2}{V_1}'] },
        { kind: 'text', id: 'q', size: 'md', md: 'A balloon holds $2.40\\ \\text{L}$ of gas at $300\\ \\text{K}$. At the same pressure, what is its volume at $360\\ \\text{K}$, to the nearest hundredth?' },
        { kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\dfrac{360}{300} = 1.2', 'V_2 = 2.40 \\times \\dfrac{360}{300} = 2.88\\ \\text{L}'] },
      ],
      lines: [
        { say: 'Solve Charles’s law for the unknown. V two equals V one times T two over T one. Or, for a temperature, T two equals T one times V two over V one. Both temperatures must be in kelvins.', caption: 'Solve Charles’s law for the unknown. V₂ = V₁ × T₂/T₁. Or, for a temperature, T₂ = T₁ × V₂/V₁. Both temperatures must be in kelvins.', show: ['step', 'law'] },
        { say: 'A balloon holds two point four zero litres of gas at three hundred kelvins. At the same pressure, what is its volume at three hundred sixty kelvins, to the nearest hundredth?', show: ['q', 'v', 'v.thermo', 'v.volume', 'v.gauge'] },
        { say: 'The Kelvin temperature is multiplied by three hundred sixty over three hundred, which is one point two. So the volume is multiplied by one point two as well.', show: 'm.0', focus: 'm.0' },
        { say: 'V two equals two point four zero times three hundred sixty over three hundred, which is two point eight eight litres.', caption: 'V₂ = 2.40 × 360/300, which is 2.88 L.', show: 'm.1', focus: 'm.1' },
        { say: 'Warm the gas to three hundred sixty kelvins, and the piston slides out until the volume reads two point eight eight litres, with the pressure unchanged.', play: 'v.warm', focus: ['v.thermo', 'v.volume'] },
      ],
    },
    {
      chapter: 'Celsius temperatures',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'Celsius temperatures' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'A gas has a volume of $3.50\\ \\text{L}$ at $20^\\circ\\text{C}$. The pressure stays the same. What is its volume at $85^\\circ\\text{C}$, to the nearest hundredth? Use $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['T_1 = 20 + 273.15 = 293.15\\ \\text{K}', 'T_2 = 85 + 273.15 = 358.15\\ \\text{K}', 'V_2 = 3.50 \\times \\dfrac{358.15}{293.15} = 4.276\\ldots = 4.28\\ \\text{L}'] },
      ],
      lines: [
        { say: 'Most temperatures are measured in degrees Celsius, so change them to kelvins first. A gas has a volume of three point five zero litres at twenty degrees Celsius. At the same pressure, what is its volume at eighty-five degrees Celsius?', show: ['step', 'q'] },
        { say: 'T one is twenty plus two hundred seventy-three point one five: two hundred ninety-three point one five kelvins.', show: 'm.0', focus: 'm.0' },
        { say: 'T two is eighty-five plus two hundred seventy-three point one five: three hundred fifty-eight point one five kelvins.', show: 'm.1', focus: 'm.1' },
        { say: 'V two equals three point five zero, times three hundred fifty-eight point one five over two hundred ninety-three point one five. That is four point two seven six, or four point two eight litres to the nearest hundredth.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Using degrees Celsius',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'using degrees Celsius' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\bad{3.50 \\times \\dfrac{85}{20} = 14.9\\ \\text{L}}'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Using degrees Celsius', md: 'Celsius temperatures do not start at absolute zero, so the volume is **not proportional** to them. A gas at $0^\\circ\\text{C}$ would even mean dividing by zero. Always change to **kelvins** first.' },
      ],
      lines: [
        { say: 'Here is the mistake to avoid. With Celsius temperatures, three point five zero times eighty-five over twenty is fourteen point nine litres.', show: ['step', 'm'] },
        { say: 'That is more than four times the volume, when the Kelvin temperature rose by only about a fifth.' },
        { say: 'Celsius temperatures do not start at absolute zero, so the volume is not proportional to them. A gas at zero degrees Celsius would even mean dividing by zero. Always change to kelvins first.', show: 'oops' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A gas has a volume of $5.00\\ \\text{L}$ at $15^\\circ\\text{C}$. The pressure stays the same. What is its volume at $75^\\circ\\text{C}$, to the nearest hundredth? Use $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$.',
          choices: ['$25.00\\ \\text{L}$', '$4.14\\ \\text{L}$', '$6.04\\ \\text{L}$', '$1.00\\ \\text{L}$'],
          answer: 2,
          working: '$T_1 = 288.15\\ \\text{K}$ and $T_2 = 348.15\\ \\text{K}$. $V_2 = 5.00 \\times \\dfrac{348.15}{288.15} = 6.04\\ \\text{L}$.',
        },
      ],
      lines: [
        { say: 'Your turn. A gas has a volume of five point zero zero litres at fifteen degrees Celsius. The pressure stays the same. What is its volume at seventy-five degrees Celsius, to the nearest hundredth? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, six point zero four litres. In kelvins, the temperatures are two hundred eighty-eight point one five and three hundred forty-eight point one five. Choice A uses the Celsius temperatures, and five times the volume is far too much.', show: 'q.answer' },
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
            ['V₂', '=', 'V₁ × T₂ ÷ T₁'],
            ['°C', '+ 273.15', '→', 'K first'],
            ['Celsius', '→', { text: 'wrong answer', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Charles’s law gives the new volume: V two equals V one times T two over T one.', caption: 'So, to recap. Charles’s law gives the new volume: V₂ = V₁ × T₂/T₁.', show: ['step', 'recap.0'] },
        { say: 'Change Celsius temperatures to kelvins first, by adding two hundred seventy-three point one five.', show: 'recap.1' },
        { say: 'Using Celsius temperatures gives a wrong answer, or even a division by zero.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the air',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the air', md: 'Change to kelvins first.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['2.0 × 323.15 ÷ 293.15', '=', { text: '2.2 L', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the air. In kelvins, the temperature goes from two hundred and ninety-three point one five to three hundred and twenty-three point one five.', show: ['end', 'ans.0'] },
        { say: 'So V two is two point nought times three hundred and twenty-three point one five over two hundred and ninety-three point one five, about two point two litres. It grows by a tenth, nowhere near double. In part three, you will heat a gas that cannot expand, with Gay-Lussac’s law. See you there!' },
      ],
    },
  ],
};

export default video;
