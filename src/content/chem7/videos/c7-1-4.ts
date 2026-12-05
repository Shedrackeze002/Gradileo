import type { Explainer, ParticleBox, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts). Each lump's particles are the same
// size as the water's; `heavy` sets how hard gravity pulls each one, so a lump of heavy particles
// is denser than the water and sinks, and a lump of light ones floats.

/** Water with a lump of solid held just above it, to drop in. */
const lumpOver = (id: string, heavy: number, tone: 'theta' | 'opp', name: string, label: string): ParticleBox => ({
  id,
  state: 'liquid',
  kinds: [{ n: 12, bond: 10, heavy, tone, name }, { n: 44, heavy: 1, tone: 'adj', name: 'water' }],
  lump: true,
  above: 0.3,
  hold: true,
  cross: 0.3,
  width: 10,
  height: 11,
  temp: 0.47,
  level: id === 'b',
  label,
});

/** Water with another liquid in a tube over it, to pour in. */
const pourOnto = (id: string, liquid: { heavy: number; tone: 'theta' | 'hyp'; name: string }, label: string): ParticleBox => ({
  id,
  state: 'liquid',
  kinds: [{ n: 36, heavy: 1, tone: 'adj', name: 'water' }, { n: 18, bond: 2, ...liquid }],
  reserve: [1],
  cross: 0.3,
  width: 10,
  height: 12,
  temp: 0.5,
  label,
});

/** Oil and syrup poured onto water: one stays on top, the other sinks through. */
const layers: ParticlesEl = {
  kind: 'particles',
  id: 'ly',
  boxes: [pourOnto('o', { heavy: 0.6, tone: 'theta', name: 'oil' }, 'oil onto water'), pourOnto('s', { heavy: 5, tone: 'hyp', name: 'syrup' }, 'syrup onto water')],
  clips: { pour: { phases: [{ dur: 6, add: { o: 18, s: 18 } }, { dur: 10 }] } },
  key: true,
  speed: 2,
  height: 460,
};

/** A light lump and a dense one dropped onto water. */
const floatSink: ParticlesEl = {
  kind: 'particles',
  id: 'fs',
  boxes: [lumpOver('a', 0.1, 'theta', 'cork', 'less dense than water'), lumpOver('b', 10, 'opp', 'iron', 'denser than water')],
  clips: { drop: { phases: [{ dur: 0.6, release: ['a', 'b'] }, { dur: 8 }] } },
  height: 460,
};

const video: Explainer = {
  id: 'c7-1-4',
  lessonId: 'c7-1-4',
  title: 'Density',
  style: 'paper',
  thumbnail: 't',
  summary:
    'Density is mass divided by volume, in grams per cubic centimetre, and it tells how tightly matter is packed. Every piece of the same substance has the same density, whatever its size. A solid less dense than a liquid floats on it and a denser one sinks; water’s density is 1 g/cm³. Liquids that do not mix form layers, densest at the bottom.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Density', md: 'A kilogram of feathers and a kilogram of iron.', question: 'Which is heavier?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['1 kg feathers', '·', '1 kg iron']] },
      ],
      lines: [
        { say: 'Here is an old riddle.', show: 'hook' },
        { say: 'Take a kilogram of feathers and a kilogram of iron.', show: 'x' },
        { say: 'One fills a big sack, and the other fits in your hand. So which is heavier?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to calculate density, and use it to predict what floats and what sinks.' },
      ],
    },
    {
      chapter: 'What density is',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'what density is' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Density', md: 'The mass of a substance in each unit of its volume: how tightly its matter is packed.' },
        { kind: 'math', id: 'f', size: 'lg', lines: ['\\text{density} = \\dfrac{\\text{mass}}{\\text{volume}}', '\\dfrac{54\\ \\text{g}}{20\\ \\text{cm}^3} = 2.7\\ \\text{g/cm}^3'] },
      ],
      lines: [
        { say: 'Density is the mass of a substance in each unit of its volume. It tells us how tightly its matter is packed.', show: ['step', 'def'] },
        { say: 'To find it, divide the mass by the volume. With the mass in grams and the volume in cubic centimetres, the density is in grams per cubic centimetre.', show: 'f.0', focus: 'f.0' },
        { say: 'A metal block has a mass of fifty-four grams and a volume of twenty cubic centimetres. Fifty-four divided by twenty is two point seven grams per cubic centimetre.', show: 'f.1', focus: 'f.1' },
      ],
    },
    {
      chapter: 'Identifying a substance',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'identifying a substance' },
        { kind: 'table', id: 't', head: ['Substance', 'Density (g/cm³)'], rows: [['cork', '0.24'], ['ice', '0.92'], ['water', '1.00'], ['aluminium', '2.7'], ['iron', '7.9'], ['gold', '19.3']] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Size does not matter', md: 'Cut a block in half: half the mass and half the volume, so the **same** density.' },
      ],
      lines: [
        { say: 'Every substance has its own density, so we can use it to identify a substance. Our block, at two point seven, could be aluminium.', show: ['step', 't'], focus: 't.3' },
        { say: 'Density does not depend on the size of the piece. Cut a block in half, and each half has half the mass and half the volume, so mass divided by volume stays the same.', show: 'oops' },
        { say: 'The formula also turns round. Mass is density times volume, so ten cubic centimetres of iron has a mass of seven point nine times ten, which is seventy-nine grams.', focus: 't.4' },
      ],
    },
    {
      chapter: 'Floating and sinking',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'floating and sinking' },
        { kind: 'callout', id: 'rule', tone: 'key', title: 'Floating', md: 'A solid **floats** on a liquid if it is **less dense** than the liquid, and **sinks** if it is **denser**.' },
        { kind: 'math', id: 'toy', size: 'lg', lines: ['\\dfrac{30\\ \\text{g}}{40\\ \\text{cm}^3} = 0.75\\ \\text{g/cm}^3 < 1'] },
        { kind: 'bullets', id: 'lay', items: ['Liquids that do not mix form **layers**: the densest at the bottom.'] },
      ],
      lines: [
        { say: 'A solid floats on a liquid if it is less dense than the liquid, and sinks if it is denser. Water has a density of one gram per cubic centimetre.', show: ['step', 'rule'] },
        { say: 'So a huge log floats while a small pebble sinks. Floating depends on density, not on size. Ice, at zero point nine two, floats just below the surface, which is why most of an iceberg is underwater.' },
        { say: 'A toy has a mass of thirty grams and a volume of forty cubic centimetres. Its density is zero point seven five, which is less than one, so it floats.', show: 'toy', focus: 'toy' },
        { say: 'Liquids that do not mix stack up the same way. Honey sinks below water, and vegetable oil floats on top.', show: 'lay' },
      ],
    },
    {
      chapter: 'Floating, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'floating, up close' }, floatSink],
      lines: [
        { say: 'Let’s watch floating and sinking up close. Each box holds water, the blue particles, with a lump of solid held just above it.', show: ['step', 'fs', 'fs.labels'] },
        { say: 'The particles of the two lumps are the same size, but each orange particle has far more mass than a water particle, and each yellow one far less. So the orange lump is denser than water, and the yellow lump is less dense.' },
        { say: 'Let’s drop them in. The dense lump pushes the water aside and sinks straight to the bottom, and the water rises round it.', play: 'fs.drop', show: 'fs.level', focus: 'fs.b' },
        { say: 'The light lump cannot push its way down. Gravity pulls the water particles harder than the lump’s, so the water stays underneath, and the lump floats.', focus: 'fs.a' },
      ],
    },
    {
      chapter: 'Layers, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'layers, up close' }, layers],
      lines: [
        { say: 'Liquids work the same way. Here are two beakers of water, with oil in the tube over one and syrup over the other.', show: ['step', 'ly', 'ly.labels', 'ly.key'] },
        { say: 'Let’s pour them in. The oil is less dense than water, so it stays on top as a layer of its own. The syrup is denser, so it sinks through the water and gathers at the bottom.', play: 'ly.pour' },
        { say: 'Neither mixes with the water, so each ends up in a layer, with the densest liquid at the bottom and the least dense at the top.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A stone has a mass of 60 g and a volume of 24 cm³. What is its density, and does it float in water?',
          choices: ['0.4 g/cm³, so it floats', '2.5 g/cm³, so it floats', '2.5 g/cm³, so it sinks', '36 g/cm³, so it sinks'],
          answer: 2,
          working: '60 ÷ 24 = 2.5 g/cm³. That is more than 1 g/cm³, the density of water, so the stone sinks.',
        },
      ],
      lines: [
        { say: 'Your turn. A stone has a mass of sixty grams and a volume of twenty-four cubic centimetres. What is its density, and does it float? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. Sixty divided by twenty-four is two point five grams per cubic centimetre. That is denser than water, so the stone sinks.', show: 'q.answer' },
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
            ['density', '=', 'mass ÷ volume', '·', 'g/cm³'],
            ['same substance', '→', 'same density'],
            ['less dense', '→', 'floats', '·', 'denser', '→', 'sinks'],
            ['water', '=', { text: '1 g/cm³', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Density is mass divided by volume, in grams per cubic centimetre.', show: ['step', 'recap.0'] },
        { say: 'Every piece of the same substance has the same density, whatever its size.', show: 'recap.1' },
        { say: 'A solid that is less dense than a liquid floats on it, and a denser one sinks.', show: 'recap.2' },
        { say: 'And water’s density is one gram per cubic centimetre.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the riddle',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the riddle', md: 'Same mass, very different density.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['feathers', '→', 'big volume, low density'], ['iron', '→', { text: 'small volume, high density', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the riddle. Neither is heavier, because both have a mass of one kilogram.', show: ['end', 'ans.0'] },
        { say: 'The feathers spread that mass through a huge volume, so their density is tiny.', show: 'ans.1' },
        { say: 'The iron packs the same mass into a small block, so its density is high, and that is why it sinks in water while a feather floats. Next, you will meet the particle model, which explains solids, liquids and gases.' },
      ],
    },
  ],
};

export default video;
