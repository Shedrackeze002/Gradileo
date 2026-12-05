import type { Explainer, ParticlesEl } from '@/video/script.ts';

/**
 * A gas in a cylinder with a piston (simulated, src/video/particles.ts), with a gauge, a volume
 * reading and a thermometer: in one change it is heated by a third (in kelvins) and squeezed to
 * five eighths of its volume, so its pressure, volume and temperature all change at once (the
 * pressure to 100 × 4/3 ÷ 5/8 ≈ 213 kPa).
 */
const states: ParticlesEl = {
  kind: 'particles',
  id: 's',
  boxes: [{ id: 'b', state: 'gas', width: 8, height: 11, temp: 1.5, lid: 0.8, piston: true, kinds: [{ n: 14, bond: 0.15, heavy: 0 }] }],
  clips: { change: { phases: [{ dur: 6, heat: { b: 2 }, lid: { b: 0.5 } }] } },
  gauge: { box: 'b', start: 100 },
  volume: { box: 'b', start: 4, decimals: 2 },
  thermometers: true,
  height: 480,
};

const video: Explainer = {
  id: 'c20-2-5',
  lessonId: 'c20-2-5',
  title: 'The Combined Gas Law, Part 1: Three Laws in One',
  style: 'paper',
  thumbnailTitle: 'Three Laws in One',
  thumbnail: 's',
  summary:
    "Boyle's, Charles's and Gay-Lussac's laws each hold one quantity fixed. The combined gas law, P₁V₁/T₁ = P₂V₂/T₂, links pressure, volume and Kelvin temperature for a fixed amount of gas, and holding one quantity constant cancels it to give each of the three earlier laws.",
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The combined gas law', md: 'A weather balloon rises into thinner, colder air.', question: 'Does it grow or shrink?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['lower pressure', '→', 'swell', '·', 'colder', '→', 'shrink']] },
      ],
      lines: [
        { say: 'A weather balloon rises through the sky.', show: 'hook' },
        { say: 'As it climbs, the air pressure around it falls, which lets it swell, but the air also gets colder, which makes it shrink.', show: 'x' },
        { say: 'Which effect wins?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the combined gas law, which handles pressure, volume and temperature changing together.' },
      ],
    },
    {
      chapter: 'Three laws so far',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'three laws so far' },
        {
          kind: 'table',
          id: 't',
          head: ['Law', 'Held constant', 'Relationship', 'Equation'],
          rows: [
            ["Boyle's law", 'temperature', '$V$ inversely proportional to $P$', '$P_1V_1 = P_2V_2$'],
            ["Charles's law", 'pressure', '$V$ directly proportional to $T$', '$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$'],
            ["Gay-Lussac's law", 'volume', '$P$ directly proportional to $T$', '$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}$'],
          ],
        },
        { kind: 'text', id: 'k', size: 'md', md: 'Each law is for a fixed amount of gas, with temperatures in kelvins.' },
      ],
      lines: [
        { say: 'Boyle’s law: at constant temperature, the volume of a gas is inversely proportional to its pressure. P one V one equals P two V two.', caption: 'Boyle’s law: at constant temperature, the volume of a gas is inversely proportional to its pressure. P₁V₁ = P₂V₂.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Charles’s law: at constant pressure, the volume is directly proportional to the Kelvin temperature.', show: 't.1', focus: 't.1' },
        { say: 'And Gay-Lussac’s law: at constant volume, the pressure is directly proportional to the Kelvin temperature.', show: 't.2', focus: 't.2' },
        { say: 'Each law is for a fixed amount of gas, and lets only two quantities change. In the weather balloon, all three change at once.', show: 'k', focus: 't' },
      ],
    },
    {
      chapter: 'The combined gas law',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'the combined gas law' }, states],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Combined gas law', md: 'For a fixed amount of gas, with both temperatures in kelvins:' },
        { kind: 'math', id: 'm', size: 'xl', lines: ['\\dfrac{P_1V_1}{T_1} = \\dfrac{P_2V_2}{T_2}'] },
        { kind: 'text', id: 'w', size: 'md', md: 'The pressure times the volume, divided by the Kelvin temperature, **stays the same**.' },
      ],
      lines: [
        { say: 'Picture a gas in a cylinder with a movable piston. Before a change, it has a pressure, P one, a volume, V one, and a temperature, T one.', caption: 'Picture a gas in a cylinder with a movable piston. Before a change, it has a pressure, P₁, a volume, V₁, and a temperature, T₁.', show: ['step', 's', 's.gauge', 's.volume', 's.thermo'] },
        { say: 'Now heat it and push the piston in at the same time. After the change, all three are different. No gas gets in or out, so the amount of gas is fixed.', play: 's.change', focus: ['s.gauge', 's.volume', 's.thermo'] },
        { say: 'The combined gas law links them: P one V one over T one equals P two V two over T two.', caption: 'The combined gas law links them: P₁V₁/T₁ = P₂V₂/T₂.', show: ['def', 'm'], focus: 's' },
        { say: 'The pressure times the volume, divided by the Kelvin temperature, stays the same. Both temperatures must be in kelvins.', show: 'w' },
      ],
    },
    {
      chapter: 'Cancelling to the other laws',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'cancelling to the other laws' },
        {
          kind: 'table',
          id: 't',
          head: ['Held constant', 'It cancels', 'Leaving'],
          rows: [
            ['temperature, $T_1 = T_2$', '$\\dfrac{P_1V_1}{\\cancel{T_1}} = \\dfrac{P_2V_2}{\\cancel{T_2}}$', "$P_1V_1 = P_2V_2$, Boyle's law"],
            ['pressure, $P_1 = P_2$', '$\\dfrac{\\cancel{P_1}V_1}{T_1} = \\dfrac{\\cancel{P_2}V_2}{T_2}$', "$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$, Charles's law"],
            ['volume, $V_1 = V_2$', '$\\dfrac{P_1\\cancel{V_1}}{T_1} = \\dfrac{P_2\\cancel{V_2}}{T_2}$', "$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}$, Gay-Lussac's law"],
          ],
        },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'One law to remember', md: 'If you remember the combined gas law, you have all three of the others: cross out whatever stays the same.' },
      ],
      lines: [
        { show: 'step', say: 'Each earlier law is the combined gas law with one quantity held constant. That quantity appears on both sides, so it cancels.' },
        { say: 'Hold the temperature constant, and the temperatures cancel, leaving P one V one equals P two V two: Boyle’s law.', caption: 'Hold the temperature constant, and the temperatures cancel, leaving P₁V₁ = P₂V₂: Boyle’s law.', show: 't.0', focus: 't.0' },
        { say: 'Hold the pressure constant, and the pressures cancel. V one over T one equals V two over T two: Charles’s law.', caption: 'Hold the pressure constant, and the pressures cancel. V₁/T₁ = V₂/T₂: Charles’s law.', show: 't.1', focus: 't.1' },
        { say: 'Hold the volume constant, and the volumes cancel. P one over T one equals P two over T two: Gay-Lussac’s law.', caption: 'Hold the volume constant, and the volumes cancel. P₁/T₁ = P₂/T₂: Gay-Lussac’s law.', show: 't.2', focus: 't.2' },
        { say: 'So you need to remember only one law: cross out whatever stays the same.', show: 'tip', focus: 't' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A fixed amount of gas is heated in a sealed rigid container, so its **volume** stays the same. Which law is left when the volume cancels from $\\dfrac{P_1V_1}{T_1} = \\dfrac{P_2V_2}{T_2}$?',
          choices: ['$P_1V_1 = P_2V_2$', '$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2}$', '$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}$', '$P_1T_1 = P_2T_2$'],
          answer: 2,
          working: "With $V_1 = V_2$, the volumes cancel, leaving $\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}$: Gay-Lussac's law.",
        },
      ],
      lines: [
        { say: 'Your turn. A gas is heated in a sealed rigid container, so its volume stays the same. Which law is left when the volume cancels? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, Gay-Lussac’s law: P one over T one equals P two over T two. Choice B is left when the pressure stays the same instead.', caption: 'The answer is C, Gay-Lussac’s law: P₁/T₁ = P₂/T₂. Choice B is left when the pressure stays the same instead.', show: 'q.answer' },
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
            ['P₁V₁/T₁', '=', 'P₂V₂/T₂'],
            ['temperatures', '→', 'kelvins'],
            ['hold one constant', '→', { text: 'an earlier law', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. For a fixed amount of gas, P one V one over T one equals P two V two over T two.', caption: 'So, to recap. For a fixed amount of gas, P₁V₁/T₁ = P₂V₂/T₂.', show: ['step', 'recap.0'] },
        { say: 'Both temperatures must be in kelvins.', show: 'recap.1' },
        { say: 'Hold one quantity constant and it cancels, leaving an earlier law.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the balloon',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the balloon', md: 'The pressure drop wins.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['101 → 26 kPa', '·', '288 → 223 K', '→', { text: 'V × 3', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the weather balloon. At about ten kilometres up, the pressure falls from a hundred and one to about twenty-six kilopascals, nearly a quarter.', show: ['end', 'ans.0'] },
        { say: 'The temperature falls only from about two hundred and eighty-eight to two hundred and twenty-three kelvins. Put both in the combined gas law, and the balloon ends up about three times bigger. In part two, you will use the combined gas law to find a new volume. See you there!' },
      ],
    },
  ],
};

export default video;
