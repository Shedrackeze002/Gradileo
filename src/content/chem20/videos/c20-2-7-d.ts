import type { Explainer, ParticlesEl } from '@/video/script.ts';

/**
 * A real gas (simulated, src/video/particles.ts, whose particles do take up room and attract one
 * another) at low pressure and high temperature, at high pressure, and cooled until it condenses.
 */
const conditions: ParticlesEl = {
  kind: 'particles',
  id: 'c',
  boxes: [
    { id: 'low', state: 'gas', width: 8, height: 8, temp: 2.4, kinds: [{ n: 5, heavy: 0 }], label: 'low pressure, hot' },
    { id: 'high', state: 'gas', width: 8, height: 8, temp: 1.6, kinds: [{ n: 30, heavy: 0 }], label: 'high pressure' },
    { id: 'cold', state: 'gas', width: 8, height: 8, temp: 1.6, kinds: [{ n: 12 }], label: 'cooled' },
  ],
  clips: { cool: { phases: [{ dur: 7, heat: { cold: 0.25 } }] } },
  height: 360,
};

const video: Explainer = {
  id: 'c20-2-7-d',
  lessonId: 'c20-2-7',
  title: 'The Ideal Gas Law, Part 4: Real Gases',
  style: 'paper',
  thumbnailTitle: 'Real Gases',
  thumbnail: 'c',
  summary:
    'An ideal gas obeys PV = nRT exactly, because its particles take up no space and do not attract each other; a real gas follows the law only approximately. Real gases behave most like an ideal gas at high temperature and low pressure; at high pressure and low temperature, their particles’ own volume and attractions matter, and they can condense. Gases with weak intermolecular forces, such as helium and hydrogen, are very nearly ideal.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Real gases', md: 'Squeeze and cool a gas hard enough, and it turns liquid.', question: 'When does the ideal gas law stop working?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['ideal', '→', 'PV = nRT', '·', 'real', '→', 'approximately']] },
      ],
      lines: [
        { say: 'The kinetic molecular theory pictured gas particles with no volume of their own, and no attractions between them.', show: 'hook' },
        { say: 'That picture is the ideal gas, and no real gas is exactly like it. Squeeze and cool a real gas hard enough, and it even turns into a liquid.', show: 'x' },
        { say: 'So when does the ideal gas law stop working?', show: 'hook.question' },
        { say: 'By the end of this part, you will see when real gases come close to ideal, and when they do not.' },
      ],
    },
    {
      chapter: 'Ideal and real gases',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'ideal and real gases' },
        { kind: 'callout', id: 'ideal', tone: 'definition', title: 'Ideal gas', md: 'An **ideal gas** obeys $PV = nRT$ exactly: its particles take up no space and do not attract each other.' },
        { kind: 'callout', id: 'real', tone: 'definition', title: 'Real gas', md: 'A **real gas** is any actual gas. Its particles do take up a little space and do attract each other a little, so it follows the ideal gas law only **approximately**.' },
        { kind: 'text', id: 'k', size: 'md', md: 'At everyday temperatures and pressures, most gases follow $PV = nRT$ to within a few per cent.' },
      ],
      lines: [
        { say: 'An ideal gas obeys P V equals n R T exactly. Its particles take up no space, and do not attract each other.', caption: 'An ideal gas obeys PV = nRT exactly. Its particles take up no space, and do not attract each other.', show: ['step', 'ideal'] },
        { say: 'A real gas is any actual gas. Its particles take up a little space and attract each other a little, so it follows the law only approximately.', show: 'real' },
        { say: 'Still, at everyday temperatures and pressures, most gases follow the law to within a few percent, which is why it is so useful.', show: 'k' },
      ],
    },
    {
      chapter: 'Pressure and temperature',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'pressure and temperature' },
        {
          kind: 'table',
          id: 't',
          head: ['Conditions', 'What the particles do', 'Behaviour'],
          rows: [
            ['low pressure', 'far apart, so their own volume is a tiny part of the container', 'close to ideal'],
            ['high temperature', 'move fast, so attractions barely slow them as they pass', 'close to ideal'],
            ['high pressure', 'crowded together, so their own volume takes up a noticeable part of the container', 'less ideal'],
            ['low temperature', 'move slowly, so attractions pull them towards each other', 'less ideal'],
          ],
        },
      ],
      lines: [
        { say: 'The match depends on how far apart the particles are, and how fast they move. At low pressure, they are far apart, so their own volume is a tiny part of the container.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'At high temperature, they move fast, so attractions barely slow them as they pass. Both keep a gas close to ideal.', show: 't.1', focus: 't.1' },
        { say: 'At high pressure, the particles are crowded together, so their own volume takes up a noticeable part of the container.', show: 't.2', focus: 't.2' },
        { say: 'At low temperature, they move slowly, so attractions pull them towards each other. Both make a gas less ideal.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Most like an ideal gas',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'most like an ideal gas' },
        conditions,
        { kind: 'callout', id: 'key', tone: 'key', title: 'Most like an ideal gas', md: 'Real gases behave most like an ideal gas at **high temperature and low pressure**. Cool a real gas enough, or squeeze it hard enough, and the attractions win: it **condenses** to a liquid.' },
      ],
      lines: [
        { say: 'So real gases behave most like an ideal gas at high temperature and low pressure: particles far apart and moving fast.', show: ['step', 'c', 'c.labels', 'key'], focus: 'c.low' },
        { say: 'At high pressure, their own volume matters: the particles fill a noticeable part of the box. At low temperature, attractions pull them together.', focus: 'c.high' },
        { say: 'Cool a real gas enough, or squeeze it hard enough, and the attractions win: it condenses to a liquid. An ideal gas would never condense.', play: 'c.cool', focus: 'c.cold' },
      ],
    },
    {
      chapter: 'Which is more ideal?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'which is more ideal?' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'A sample of nitrogen, $\\ce{N2}$, is studied at $50\\ \\text{kPa}$ and $150^\\circ\\text{C}$, and again at $4000\\ \\text{kPa}$ and $-50^\\circ\\text{C}$. Under which conditions does it behave more like an ideal gas?' },
        {
          kind: 'bullets',
          id: 'b',
          items: ['At $50\\ \\text{kPa}$ the particles are far apart, so their own volume hardly matters.', 'At $150^\\circ\\text{C}$ they move fast, so their attractions hardly matter.', 'So at $50\\ \\text{kPa}$ and $150^\\circ\\text{C}$: low pressure and high temperature.'],
        },
      ],
      lines: [
        {
          say: 'A sample of nitrogen is studied at fifty kilopascals and one hundred fifty degrees Celsius, and again at four thousand kilopascals and minus fifty degrees Celsius. Under which conditions is it more like an ideal gas?',
          caption: 'A sample of nitrogen is studied at 50 kPa and 150°C, and again at 4000 kPa and −50°C. Under which conditions is it more like an ideal gas?',
          show: 'q',
        },
        { say: 'At fifty kilopascals the particles are far apart, and at one hundred fifty degrees Celsius they move fast. So the first conditions are more ideal.', caption: 'At 50 kPa the particles are far apart, and at 150°C they move fast. So the first conditions are more ideal.', show: ['step', 'b.0', 'b.1', 'b.2'] },
      ],
    },
    {
      chapter: 'Intermolecular forces',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'intermolecular forces' },
        {
          kind: 'table',
          id: 't',
          head: ['Gases', 'Attractions', 'Behaviour'],
          rows: [
            ['helium and hydrogen', 'few electrons: weak London dispersion forces', 'very nearly ideal'],
            ['ammonia and sulfur dioxide', 'polar molecules: stronger attractions', 'less ideal'],
            ['chlorine', 'many electrons: stronger dispersion forces', 'less ideal'],
          ],
        },
        { kind: 'text', id: 'k', size: 'md', md: 'Squeezed hard enough at room temperature, ammonia, sulfur dioxide and chlorine condense, so they are stored as liquids in pressurised cylinders.' },
      ],
      lines: [
        { say: 'Intermolecular forces matter too. Helium and hydrogen have few electrons and weak London dispersion forces, so they behave very nearly ideally.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Polar ammonia and sulfur dioxide, and chlorine with its many electrons, attract each other more strongly, so they are less ideal.', show: ['t.1', 't.2'], focus: ['t.1', 't.2'] },
        { say: 'Squeezed hard enough at room temperature, all three condense, so they are stored as liquids in pressurised cylinders.', show: 'k', focus: 't' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Under which conditions does a sample of oxygen gas, $\\ce{O2}$, behave **most** like an ideal gas?',
          choices: ['$50\\ \\text{kPa}$ and $200^\\circ\\text{C}$', '$50\\ \\text{kPa}$ and $-20^\\circ\\text{C}$', '$2000\\ \\text{kPa}$ and $200^\\circ\\text{C}$', '$2000\\ \\text{kPa}$ and $-20^\\circ\\text{C}$'],
          answer: 0,
          working: 'Low pressure keeps the particles far apart, and high temperature keeps them moving fast, so their volume and attractions hardly matter.',
        },
      ],
      lines: [
        { say: 'Your turn. Under which conditions does a sample of oxygen gas behave most like an ideal gas? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A: the lowest pressure and the highest temperature, so the particles’ volume and attractions hardly matter. Choice D is the least ideal.', show: 'q.answer' },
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
            ['ideal', '→', 'exact', '·', 'real', '→', 'approximate'],
            ['most ideal', '→', 'high T', '·', 'low P'],
            ['high P, low T', '→', 'volume and attraction matter'],
            ['weak forces', '→', { text: 'nearly ideal', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. An ideal gas obeys P V equals n R T exactly; a real gas, only approximately.', caption: 'So, to recap. An ideal gas obeys PV = nRT exactly; a real gas, only approximately.', show: ['step', 'recap.0'] },
        { say: 'Real gases are most like an ideal gas at high temperature and low pressure.', show: 'recap.1' },
        { say: 'At high pressure and low temperature, the particles’ volume and attractions matter, and a gas can condense.', show: 'recap.2' },
        { say: 'And gases with weak intermolecular forces are very nearly ideal.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the real gas',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the real gas', md: 'Crowded, slow particles break the picture.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['high P', '→', 'particles fill space', '·', 'low T', '→', { text: 'attractions win', on: true }]] },
      ],
      lines: [
        { say: 'Now back to our question. At high pressure, the particles are packed so close that their own volume matters, and at low temperature they move slowly enough for attractions to pull them together.', show: ['end', 'ans.0'] },
        { say: 'Then the ideal gas law gives poor answers, and eventually the gas condenses. Hot gases at low pressure, like helium in a balloon, follow it very closely. That completes the ideal gas law. Well done!' },
      ],
    },
  ],
};

export default video;
