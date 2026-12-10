import type { Explainer, ParticlesEl } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { charlesGraph } from './lib/c20-2a-figures.ts';

/**
 * A gas under a free piston (simulated, src/video/particles.ts): warmed, its particles speed up
 * (coloured by speed) and push the piston out, so that doubling the Kelvin temperature doubles the
 * volume while the gauge holds steady; cooled, it shrinks back.
 */
const pistonGas = (id: string): ParticlesEl => ({
  kind: 'particles',
  id,
  boxes: [{ id: 'b', state: 'gas', width: 8, height: 12, temp: 1.2, lid: 0.45, piston: true, kinds: [{ n: 12, bond: 0.15, heavy: 0 }], heatColor: [0.5, 4] }],
  clips: {
    warm: { phases: [{ dur: 6, heat: { b: 2.4 }, lid: { b: 0.9 } }] },
    cool: { phases: [{ dur: 6, heat: { b: 1.2 }, lid: { b: 0.45 } }] },
  },
  gauge: { box: 'b', start: 100 },
  volume: { box: 'b', start: 1.5, decimals: 2 },
  thermometers: true,
  height: 500,
});
const pistons = pistonGas('p');
const pistons2 = pistonGas('p2');

const graph = figure('g', [charlesGraph()], 540);

const video: Explainer = {
  id: 'c20-2-4',
  lessonId: 'c20-2-4',
  title: "Charles's Law and Gay-Lussac's Law, Part 1: Volume and Temperature",
  style: 'paper',
  thumbnailTitle: 'Volume and Temperature',
  thumbnail: 'g',
  summary:
    "At constant pressure, a gas expands as it is warmed. Graphs of volume against Celsius temperature are straight lines that all extend back to zero volume at about −273 °C: absolute zero. In kelvins, the volume is directly proportional to the temperature. This is Charles's law: V₁/T₁ = V₂/T₂.",
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Charles’s law', md: 'A balloon shrinks in freezing air and swells indoors.', question: 'How does volume depend on temperature?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['cold', '→', 'shrinks', '·', 'warm', '→', 'swells']] },
      ],
      lines: [
        { say: 'Carry a party balloon from a warm room out into freezing air, and it shrinks.', show: 'hook' },
        { say: 'Bring it back inside, and it swells again.', show: 'x' },
        { say: 'Is there a simple rule for how the volume of a gas depends on its temperature?', show: 'hook.question' },
        { say: 'By the end of this part, you will know Charles’s law, and how it leads back to absolute zero.' },
      ],
    },
    {
      chapter: 'Heating at constant pressure',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'heating at constant pressure' }, pistons],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['A piston that **slides freely** keeps the pressure on the gas the same.', 'Warmed, the gas pushes the piston out: its volume **grows**.', 'Cooled, its volume **shrinks**.'],
        },
      ],
      lines: [
        { say: 'Imagine a gas trapped under a piston that slides freely, so the pressure on the gas stays the same.', show: ['step', 'p', 'p.gauge', 'p.volume', 'p.thermo', 'b.0'], focus: 'p.gauge' },
        { say: 'As the gas is warmed, it pushes the piston out, and its volume grows. The gauge does not change.', show: 'b.1', play: 'p.warm', focus: ['p.thermo', 'p.volume'] },
        { say: 'As it is cooled, its volume shrinks. So how exactly does the volume depend on the temperature?', show: 'b.2', play: 'p.cool', focus: 'p.volume' },
      ],
    },
    {
      chapter: 'Back to absolute zero',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'back to absolute zero' }, graph],
      lines: [
        { say: 'A graph of volume against temperature in degrees Celsius is a straight line. Here are three samples of gas of different sizes, measured between minus fifty and one hundred degrees Celsius.', show: ['step', 'g.grid', 'g.axes', 'g.s1', 'g.s2', 'g.s3'] },
        { say: 'Each line has been extended backwards, to lower temperatures. All three reach zero volume at the same temperature, about minus two hundred seventy-three degrees Celsius.', show: ['g.x1', 'g.x2', 'g.x3', 'g.zero'], focus: 'g.zero' },
        { say: 'No real gas ever shrinks to nothing: every gas turns into a liquid or a solid long before it gets that cold. The dashed lines only extend the pattern beyond the measurements.', focus: ['g.x1', 'g.x2', 'g.x3'] },
        { say: 'But every gas points to the same temperature, and it turns out to be the lowest temperature there can be: absolute zero. That is zero kelvins, or minus two hundred seventy-three point one five degrees Celsius.', focus: 'g.zero' },
      ],
    },
    {
      chapter: 'Charles’s law',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'Charles’s law' },
        { kind: 'callout', id: 'dir', tone: 'definition', title: 'Directly proportional', md: 'Two quantities are **directly proportional** when their ratio stays the same. If one is multiplied by a factor, the other is multiplied by the same factor.' },
        { kind: 'callout', id: 'law', tone: 'key', title: 'Charles’s law', md: 'For a fixed amount of gas at constant pressure, the volume is directly proportional to the **Kelvin** temperature.' },
        { kind: 'math', id: 'm', size: 'xl', lines: ['\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}'] },
      ],
      lines: [
        { show: 'step', say: 'Measured in kelvins, each line on the graph would pass through the origin. Double the Kelvin temperature, and the volume doubles too.' },
        { say: 'Two quantities are directly proportional when their ratio stays the same. If one is multiplied by a factor, the other is multiplied by the same factor.', show: 'dir' },
        { say: 'Charles’s law says that for a fixed amount of gas at constant pressure, the volume is directly proportional to the Kelvin temperature: V one over T one equals V two over T two.', caption: 'Charles’s law says that for a fixed amount of gas at constant pressure, the volume is directly proportional to the Kelvin temperature: V₁/T₁ = V₂/T₂.', show: ['law', 'm'], focus: 'm' },
        { say: 'The law is named after the French scientist and balloonist Jacques Charles.' },
      ],
    },
    {
      chapter: 'Why a hotter gas takes more room',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'why a hotter gas takes more room' }, pistons2],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['Heated particles move **faster**: they hit the walls more often and harder.', 'The piston can move, so the gas **expands**.', 'Spread out, the particles hit each part of the wall less often, until the pressures **balance** again.'],
        },
      ],
      lines: [
        { say: 'The kinetic molecular theory explains Charles’s law. When a gas is heated, its particles move faster on average, so they hit the walls more often and harder.', show: ['step', 'p2', 'p2.hits', 'p2.thermo', 'p2.gauge', 'b.0'], play: 'p2.warm', focus: 'p2.hits' },
        { say: 'In a balloon, or under a free piston, the walls can move, so the gas expands.', show: 'b.1', focus: 'p2' },
        { say: 'As it spreads out, its particles reach each part of the wall less often, until the pressure inside matches the pressure outside again. So a hotter gas at the same pressure takes up more room.', show: 'b.2', focus: 'p2.gauge' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'At constant pressure, the **Kelvin** temperature of a fixed amount of gas is tripled. What happens to its volume?',
          choices: ['It triples.', 'It falls to a third.', 'It stays the same, because the pressure is constant.', 'It becomes nine times as large.'],
          answer: 0,
          working: 'By Charles’s law, the volume is directly proportional to the Kelvin temperature, so multiplying the Kelvin temperature by $3$ multiplies the volume by $3$.',
        },
      ],
      lines: [
        { say: 'Your turn. At constant pressure, the Kelvin temperature of a fixed amount of gas is tripled. What happens to its volume? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A: it triples. The volume is directly proportional to the Kelvin temperature, so both are multiplied by the same factor. Choice B is what happens when the pressure triples, by Boyle’s law.', show: 'q.answer' },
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
            ['V against °C', '→', 'all reach 0 at absolute zero'],
            ['directly proportional', '→', 'same factor'],
            ['constant P', '→', 'V ∝ T in K', '·', { text: 'V₁/T₁ = V₂/T₂', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Graphs of gas volume against Celsius temperature all extend back to zero volume at absolute zero.', show: ['step', 'recap.0'] },
        { say: 'Directly proportional quantities change by the same factor.', show: 'recap.1' },
        { say: 'And Charles’s law says that at constant pressure, the volume is directly proportional to the Kelvin temperature.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the balloon',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the balloon', md: 'Volume follows the Kelvin temperature.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['293 K', '→', '263 K', '→', 'V × 0.9', '→', { text: 'about 10% smaller', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the balloon. At constant pressure, its volume is directly proportional to its Kelvin temperature.', show: ['end', 'ans.0'] },
        { say: 'Going from twenty degrees to minus ten is two hundred and ninety-three kelvins down to two hundred and sixty-three, about a tenth less, so the balloon shrinks by about a tenth. In part two, you will use it to find a new volume. See you there!' },
      ],
    },
  ],
};

export default video;
