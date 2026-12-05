import type { Explainer, ParticlesEl } from '@/video/script.ts';

/**
 * A gas in a rigid container (simulated, src/video/particles.ts), coloured by speed: heated, its
 * particles speed up and hit the walls more often and harder, and with the walls fixed the pressure
 * doubles as the Kelvin temperature doubles; cooled, it falls back.
 */
const rigid: ParticlesEl = {
  kind: 'particles',
  id: 'r',
  boxes: [{ id: 'b', state: 'gas', width: 9, height: 9, temp: 1.2, kinds: [{ n: 14, bond: 0.15, heavy: 0 }], heatColor: [0.5, 4] }],
  clips: {
    heat: { phases: [{ dur: 5, heat: { b: 2.4 } }] },
    cool: { phases: [{ dur: 5, heat: { b: 1.2 } }] },
  },
  gauge: { box: 'b', start: 100 },
  thermometers: true,
  height: 440,
};

/** The aerosol can of the worked example: 250 kPa at 295.15 K, warmed to 338.15 K. */
const can: ParticlesEl = {
  kind: 'particles',
  id: 'can',
  boxes: [{ id: 'b', state: 'gas', width: 7, height: 10, temp: 1.6, kinds: [{ n: 14, bond: 0.15, heavy: 0 }], label: 'sealed can' }],
  clips: { heat: { phases: [{ dur: 5, heat: { b: (1.6 * 338.15) / 295.15 } }] } },
  gauge: { box: 'b', start: 250 },
  thermometers: { marks: [{ at: (1.6 * 338.15) / 295.15, label: '65 °C' }] },
  height: 460,
};

const video: Explainer = {
  id: 'c20-2-4-c',
  lessonId: 'c20-2-4',
  title: "Charles's Law and Gay-Lussac's Law, Part 3: Gay-Lussac's Law",
  style: 'paper',
  thumbnailTitle: "Gay-Lussac's Law",
  thumbnail: 'r',
  summary:
    "A gas in a rigid container cannot expand, so heating it makes its faster particles hit the walls more often and harder, and the pressure rises. Gay-Lussac's law: at constant volume, P₁/T₁ = P₂/T₂, with temperatures in kelvins. A can at 250 kPa and 22 °C reaches 286 kPa at 65 °C. Never heat a sealed container.",
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Gay-Lussac’s law', md: 'An aerosol can at 300 kPa warms from 20 °C to 50 °C.', question: 'What is the new pressure?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['300 kPa', '·', '20 °C', '→', '50 °C']] },
      ],
      lines: [
        { say: 'Leave a sealed aerosol can in hot sunshine, and the pressure inside it rises.', show: 'hook' },
        { say: 'Say the gas starts at three hundred kilopascals and twenty degrees Celsius, and the sun warms it to fifty.', show: 'x' },
        { say: 'The can cannot grow, so the gas pushes harder instead. How much harder?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to use Gay-Lussac’s law, and see why a sealed container must never be heated.' },
      ],
    },
    {
      chapter: 'Heating at constant volume',
      layout: 'split',
      leftWidth: 640,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'heating at constant volume' }, rigid],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['A **rigid** container cannot expand.', 'Heated particles move faster: they hit the walls **more often and harder**.', 'The walls cannot move, so the **pressure rises**.'],
        },
      ],
      lines: [
        { say: 'A gas in a rigid container, such as a steel gas cylinder or an aerosol can, cannot expand.', show: ['step', 'r', 'r.hits', 'r.thermo', 'r.gauge', 'b.0'] },
        { say: 'When it is heated, its particles move faster, and hit the walls more often and harder.', show: 'b.1', play: 'r.heat', focus: ['r.thermo', 'r.hits'] },
        { say: 'The walls cannot move outwards, so the pressure rises: doubling the Kelvin temperature has doubled it. Cooling the gas does the opposite.', show: 'b.2', play: 'r.cool', playDelay: 4, focus: 'r.gauge' },
        { say: 'Measured in kelvins, the pressure of the gas is directly proportional to its temperature. And graphs of pressure against Celsius temperature point back to absolute zero, too.' },
      ],
    },
    {
      chapter: 'Gay-Lussac’s law',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'Gay-Lussac’s law' },
        { kind: 'callout', id: 'law', tone: 'key', title: 'Gay-Lussac’s law', md: 'For a fixed amount of gas at constant volume, the pressure is directly proportional to the **Kelvin** temperature.' },
        { kind: 'math', id: 'm', size: 'xl', lines: ['\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}'] },
        { kind: 'math', id: 'solve', size: 'lg', lines: ['P_2 = P_1 \\times \\dfrac{T_2}{T_1} \\qquad T_2 = T_1 \\times \\dfrac{P_2}{P_1}'] },
      ],
      lines: [
        { say: 'Gay-Lussac’s law says that for a fixed amount of gas at constant volume, the pressure is directly proportional to the Kelvin temperature. P one over T one equals P two over T two.', caption: 'Gay-Lussac’s law says that for a fixed amount of gas at constant volume, the pressure is directly proportional to the Kelvin temperature. P₁/T₁ = P₂/T₂.', show: ['step', 'law', 'm'], focus: 'm' },
        { say: 'The law is named after the French chemist Joseph Louis Gay-Lussac. Some books call it Amontons’s law, or simply the pressure law.' },
        { say: 'To use it, solve for P two equals P one times T two over T one, or for T two equals T one times P two over P one, with temperatures in kelvins.', caption: 'To use it, solve for P₂ = P₁ × T₂/T₁, or for T₂ = T₁ × P₂/P₁, with temperatures in kelvins.', show: 'solve', focus: 'solve' },
      ],
    },
    {
      chapter: 'A heated aerosol can',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'a heated aerosol can' }, can],
      right: [
        { kind: 'text', id: 'q', size: 'md', md: 'The gas in a sealed aerosol can is at $250\\ \\text{kPa}$ and $22^\\circ\\text{C}$. What is its pressure at $65^\\circ\\text{C}$, to the nearest whole number? Use $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$.' },
        { kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['T_1 = 22 + 273.15 = 295.15\\ \\text{K}', 'T_2 = 65 + 273.15 = 338.15\\ \\text{K}', 'P_2 = 250 \\times \\dfrac{338.15}{295.15} = 286.42\\ldots', 'P_2 = 286\\ \\text{kPa}'] },
      ],
      lines: [
        { say: 'The gas in a sealed aerosol can is at two hundred fifty kilopascals and twenty-two degrees Celsius. What is its pressure at sixty-five degrees Celsius, to the nearest whole number?', show: ['step', 'q', 'can', 'can.labels', 'can.thermo', 'can.gauge'] },
        { say: 'Change both temperatures to kelvins. T one is two hundred ninety-five point one five kelvins, and T two is three hundred thirty-eight point one five kelvins.', show: ['m.0', 'm.1'], focus: ['m.0', 'm.1'] },
        { say: 'P two equals two hundred fifty, times three hundred thirty-eight point one five over two hundred ninety-five point one five. That is two hundred eighty-six point four two.', show: 'm.2', focus: 'm.2' },
        { say: 'To the nearest whole number, the pressure is two hundred eighty-six kilopascals. The can got hotter, so the pressure went up.', show: 'm.3', focus: 'm.3' },
        { say: 'Warm the can to sixty-five degrees Celsius, and its gauge climbs from two hundred fifty to two hundred eighty-six kilopascals.', play: 'can.heat', focus: ['can.thermo', 'can.gauge'] },
      ],
    },
    {
      chapter: 'Never heat a sealed container',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'never heat a sealed container' }, { kind: 'callout', id: 'warn', tone: 'mistake', title: 'Never heat a sealed container', md: 'Its gas has no room to expand, so the pressure keeps rising with the Kelvin temperature until the container may **burst**. Aerosol cans warn: do not heat, pierce or burn, even when empty.' }],
      lines: [
        { say: 'A sealed container gives its gas no room to expand, so heating it raises the pressure inside. In a fire, the temperature can climb by hundreds of degrees, and the pressure keeps rising with the Kelvin temperature until the container bursts.', show: ['step', 'warn'] },
        { say: 'That is why aerosol cans carry warnings not to heat them, pierce them or throw them on a fire, even when they seem empty, and why gas cylinders are stored away from heat.' },
        { say: 'A pressure cooker has a valve that lets gas escape before the pressure gets too high.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'The gas in a rigid sealed flask is at $120\\ \\text{kPa}$ and $10^\\circ\\text{C}$. What is its pressure at $90^\\circ\\text{C}$, to the nearest whole number? Use $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$.',
          choices: ['$1080\\ \\text{kPa}$', '$154\\ \\text{kPa}$', '$94\\ \\text{kPa}$', '$200\\ \\text{kPa}$'],
          answer: 1,
          working: '$T_1 = 283.15\\ \\text{K}$ and $T_2 = 363.15\\ \\text{K}$. $P_2 = 120 \\times \\dfrac{363.15}{283.15} = 153.90\\ldots = 154\\ \\text{kPa}$.',
        },
      ],
      lines: [
        { say: 'Your turn. The gas in a rigid sealed flask is at one hundred twenty kilopascals and ten degrees Celsius. What is its pressure at ninety degrees Celsius, to the nearest whole number? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, one hundred fifty-four kilopascals. In kelvins, the temperatures are two hundred eighty-three point one five and three hundred sixty-three point one five. Choice A uses the Celsius temperatures, and choice C has the fraction upside down: a hotter gas cannot have a lower pressure.', show: 'q.answer' },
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
            ['rigid container', '→', 'hotter', '→', 'higher P'],
            ['P₁/T₁', '=', 'P₂/T₂', '·', 'kelvins'],
            ['sealed container', '→', { text: 'never heat', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a rigid container, a hotter gas has a higher pressure, because its particles hit the walls more often and harder.', show: ['step', 'recap.0'] },
        { say: 'Gay-Lussac’s law: at constant volume, P one over T one equals P two over T two, with temperatures in kelvins.', caption: 'Gay-Lussac’s law: at constant volume, P₁/T₁ = P₂/T₂, with temperatures in kelvins.', show: 'recap.1' },
        { say: 'And never heat a sealed container.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the can',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the can', md: 'Pressure follows the Kelvin temperature.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['300 × 323.15 ÷ 293.15', '≈', { text: '331 kPa', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the can. At constant volume, P two equals P one times T two over T one, in kelvins.', show: ['end', 'ans.0'] },
        { say: 'That is three hundred times three hundred and twenty-three point one five over two hundred and ninety-three point one five, about three hundred and thirty-one kilopascals. In a fire it would keep rising until the can burst. In part four, you will work back from a volume or a pressure to find a temperature. See you there!' },
      ],
    },
  ],
};

export default video;
