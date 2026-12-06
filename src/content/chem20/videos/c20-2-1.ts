import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts): they move by themselves, and a clip
// pushes a piston in or heats a box.

/** A liquid and a gas under pistons, to push both in. */
const states: ParticlesEl = {
  kind: 'particles',
  id: 'st',
  boxes: [
    { id: 'l', state: 'liquid', n: 30, width: 8, height: 9, piston: true, label: 'liquid' },
    { id: 'g', state: 'gas', n: 14, width: 8, height: 9, piston: true, label: 'gas' },
  ],
  clips: { push: { phases: [{ dur: 4, lid: { l: 0.4, g: 0.4 } }] } },
  height: 400,
};

/** A gas, with one particle followed in yellow, flashes where particles hit the walls, and a heat clip. */
const moving: ParticlesEl = {
  kind: 'particles',
  id: 'm',
  boxes: [{ id: 'b', state: 'gas', width: 10, height: 10, temp: 1.6, kinds: [{ n: 12, bond: 0.15, heavy: 0 }], follow: 3 }],
  clips: { warm: { phases: [{ dur: 4, heat: { b: 4.2 } }] } },
  thermometers: true,
  height: 480,
};

const video: Explainer = {
  id: 'c20-2-1',
  lessonId: 'c20-2-1',
  title: 'Gases and the Kinetic Molecular Theory, Part 1: The Properties of Gases',
  style: 'paper',
  thumbnailTitle: 'The Properties of Gases',
  thumbnail: 'm',
  summary:
    'Every gas fills its container, is easily compressed, has a low density, and mixes and diffuses. The kinetic molecular theory explains this with five ideas about tiny particles that move constantly and randomly.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The kinetic molecular theory', md: 'Perfume opened in one corner of a room.', question: 'How does the smell reach the far corner?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['perfume', '→', 'across the room']] },
      ],
      lines: [
        { say: 'Open a bottle of perfume in one corner of a room, and before long someone in the far corner can smell it.', show: 'hook' },
        { say: 'Pump air into a bicycle tyre, and the tyre grows firm.', show: 'x' },
        { say: 'Nobody carries the smell across the room, and nothing solid fills the tyre. So what is going on inside a gas?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the four properties of gases, and the kinetic molecular theory that explains them.' },
      ],
    },
    {
      chapter: 'Four properties',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'four properties' }, states],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: [
            '**It fills its container.** No fixed shape or volume.',
            '**It is easily compressed.** Liquids and solids hardly compress.',
            '**It has a low density.** $1\\ \\text{L}$ of air: about $1.2\\ \\text{g}$. $1\\ \\text{L}$ of water: about $1000\\ \\text{g}$.',
            '**It mixes and diffuses.** No stirring needed.',
          ],
        },
      ],
      lines: [
        { say: 'A solid keeps its own shape, and a liquid keeps its own volume. A gas keeps neither. Whatever it is made of, every gas shares four properties.', show: ['step', 'st', 'st.labels'] },
        { say: 'First, a gas fills its container. It has no fixed shape or volume: it spreads out to fill whatever space it is given.', show: 'b.0', focus: 'st.g' },
        { say: 'Second, a gas is easily compressed. Block the tip of a syringe and push the plunger, and the air inside is squeezed into a much smaller space. Liquids and solids hardly compress at all. Watch both pistons push in: the gas squeezes into a much smaller space, but the liquid stops the piston at once.', show: 'b.1', play: 'st.push' },
        { say: 'Third, a gas has a low density. A litre of air has a mass of only about one point two grams. A litre of liquid water has a mass of about a thousand grams.', show: 'b.2' },
        { say: 'Fourth, gases mix and diffuse. Two gases mix completely and evenly without being stirred. That is how the smell of cooking spreads from the kitchen through a whole house.', show: 'b.3' },
      ],
    },
    {
      chapter: 'A picture of a gas',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'a picture of a gas' },
        { kind: 'text', id: 'word', size: 'lg', align: 'center', md: '*Kinetic* comes from the Greek word for **motion**.' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Kinetic molecular theory', md: 'A model that explains the behaviour of gases by the **motion of their particles**. It describes an **ideal gas** with five ideas.' },
      ],
      lines: [
        { show: 'step', say: 'Tiny helium atoms and much larger carbon dioxide molecules share these properties alike. To see why, we need a picture of what the particles of a gas are doing.' },
        { say: 'The word kinetic comes from the Greek word for motion. The theory pictures a gas as a huge number of tiny particles, atoms or molecules, that never stop moving.', show: 'word' },
        { say: 'The kinetic molecular theory is a model that explains the behaviour of gases by the motion of their particles. It describes an ideal gas with five ideas.', show: 'def' },
      ],
    },
    {
      chapter: 'Five ideas',
      layout: 'split',
      leftWidth: 540,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'five ideas' }, moving],
      right: [
        {
          kind: 'bullets',
          id: 'k',
          items: [
            '**1.** Constant, random motion in **straight lines**.',
            '**2.** Particles are **tiny** compared with the gaps between them.',
            '**3.** Collisions lose **no kinetic energy** overall.',
            '**4.** Ideal gas particles **neither attract nor repel**.',
            '**5.** Average kinetic energy is proportional to the **Kelvin temperature**.',
          ],
        },
      ],
      lines: [
        { say: 'One. Gas particles move constantly and randomly, in straight lines between collisions. Follow the yellow particle as it races across the box.', show: ['step', 'm', 'm.trail', 'k.0'], focus: 'm.trail' },
        { say: 'Two. Gas particles are very small compared with the distances between them.', show: 'k.1', focus: 'm.b' },
        { say: 'Three. Collisions between gas particles, and with the walls, lose no kinetic energy overall. Each flash is a particle bouncing off a wall, as fast as it arrived.', show: ['k.2', 'm.hits'] },
        { say: 'Four. In an ideal gas, the particles do not attract or repel each other.', show: 'k.3', focus: 'm' },
        { say: 'Five. The average kinetic energy of the particles is proportional to the Kelvin temperature. Heat the gas, and watch its particles speed up.', show: ['k.4', 'm.thermo'], play: 'm.warm' },
        { say: 'The Kelvin scale, which starts at the coldest temperature possible, is the subject of the next lesson. For now, a higher temperature means faster particles.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which property is shared by **every** gas?',
          choices: ['It keeps its own volume.', 'It is easily compressed.', 'It is denser than the same substance as a liquid.', 'It must be stirred to mix with another gas.'],
          answer: 1,
          working: 'A gas is mostly empty space, so pushing on it squeezes it into a much smaller space. A gas keeps neither its shape nor its volume, has a low density, and mixes with other gases on its own.',
        },
      ],
      lines: [
        { say: 'Your turn. Which property is shared by every gas? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B: every gas is easily compressed, because it is mostly empty space. Choice A describes a liquid. A gas spreads out to fill whatever space it is given.', show: 'q.answer' },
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
            ['fills container', '·', 'compressible', '·', 'low density', '·', 'diffuses'],
            ['tiny particles', '→', 'constant random motion'],
            ['five ideas', '→', { text: 'an ideal gas', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Every gas fills its container, is easily compressed, has a low density, and mixes and diffuses.', show: ['step', 'recap.0'] },
        { say: 'The kinetic molecular theory pictures a gas as a huge number of tiny particles in constant, random motion.', show: 'recap.1' },
        { say: 'Its five ideas describe an ideal gas.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the perfume',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the perfume', md: 'Moving particles carry the smell.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['perfume particles', '→', 'random motion', '→', { text: 'spread out', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the perfume. Its particles are always moving, fast and in random directions, so they spread out among the air particles until they reach the far corner.', show: ['end', 'ans.0'] },
        { say: 'In the tyre, the same moving particles keep hitting the rubber from inside, and that steady push makes it firm. In part two, you will look more closely at kinetic energy, collisions, and the empty space in a gas. See you there!' },
      ],
    },
  ],
};

export default video;
