import type { Explainer, MotionEl, MotionForce } from '@/video/script.ts';

// Lesson 2.4: mass against weight, the gravitational field strength g and W = mg, and the same
// object on two worlds. The drops are worked out from the weights drawn (src/video/motion.ts): the
// same kilogram falls slowly on the Moon, and one and three kilograms fall together on Earth.

const weight = (on: string, n: number): MotionForce => ({ on, name: 'Weight', n, tone: 'hyp' });

/** Two columns side by side: the forces appear (`weigh`), then the bodies are let go (`drop`). */
function drops(o: { labels: [string, string]; masses: [number, number]; weights: [number, number]; names?: [string, string]; fall: number; seconds: number; forceScale: number; shape?: 'ball' | 'block'; height?: number }): MotionEl {
  const forces = [weight('left', o.weights[0]), weight('right', o.weights[1])];
  return {
    kind: 'motion',
    id: 'sim',
    vertical: true,
    span: [0, o.fall],
    height: o.height ?? 470,
    lanes: [{ label: o.labels[0] }, { label: o.labels[1] }],
    bodies: [
      { id: 'left', shape: o.shape ?? 'ball', mass: o.masses[0], label: o.names?.[0], x: 0, width: 1.2, lane: 0, tone: 'adj' },
      { id: 'right', shape: o.shape ?? 'ball', mass: o.masses[1], label: o.names?.[1], x: 0, width: 1.2, lane: 1, tone: 'opp' },
    ],
    forceScale: o.forceScale,
    velocityScale: 9,
    poster: 'weigh',
    clips: {
      weigh: { phases: [{ dur: 1, freeze: true, forces }] },
      drop: { phases: [{ dur: o.seconds, forces }] },
    },
  };
}

// The same kilogram on Earth (9.8 N) and on the Moon (1.6 N), let go for one second.
const worlds = drops({ labels: ['On Earth', 'On the Moon'], masses: [1, 1], weights: [9.8, 1.6], fall: 7, seconds: 1, forceScale: 8 });
// One kilogram and three kilograms on Earth: three times the weight, and they fall together.
const together = drops({ labels: ['1 kg on Earth', '3 kg on Earth'], masses: [1, 3], weights: [9.8, 29.4], fall: 7, seconds: 1, forceScale: 2.8 });
// A 50 kg rover on Earth (490 N) and on Mars (185 N), held one metre above the ground.
const rover = drops({ labels: ['The rover on Earth', 'The rover on Mars'], masses: [50, 50], weights: [490, 185], names: ['50 kg', '50 kg'], fall: 1, seconds: 1, forceScale: 0.2, shape: 'block', height: 320 });

const video: Explainer = {
  id: 'p10-2-4',
  lessonId: 'p10-2-4',
  title: 'Mass, Weight and Gravity',
  style: 'paper',
  thumbnail: 'sim',
  summary:
    'Mass and weight are not the same thing. Watch the same kilogram dropped on Earth and on the Moon, see why one kilogram and three kilograms fall together, and use weight = mass × g to find the weight of an object on another world.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Mass, Weight and Gravity', md: 'The same backpack, on Earth and on the Moon.', question: 'Is it lighter on the Moon?' },
        { kind: 'art', id: 'art', height: 220, items: [{ draw: 'earth', label: 'Earth', size: 1.05 }, { draw: 'moon', label: 'Moon', size: 0.8 }] },
      ],
      lines: [
        { say: 'An astronaut packs a heavy backpack on Earth. It is a real struggle to lift.', show: ['hook', 'art.0'] },
        { say: 'On the Moon, wearing that same backpack, the astronaut can bound along in great leaps.', show: 'art.1' },
        { say: 'Nothing has been taken out of the backpack. So is it lighter on the Moon, or not?', show: 'hook.question' },
        { say: 'The answer depends on what you mean by lighter. By the end of this video, you will be able to answer it exactly, using two ideas that everyday speech mixes up: mass, and weight.' },
      ],
    },
    {
      chapter: 'Mass and weight',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'mass and weight' }, worlds, { kind: 'text', id: 'mw', size: 'md', md: '**Mass**: the amount of matter, in **kg**. **Weight**: the pull of gravity, in **N**.' }],
      lines: [
        { say: 'Here is the same ball in two places, on Earth and on the Moon. Its mass is one kilogram. Mass is the amount of matter in an object, and it is the same wherever the object is.', show: ['step', 'sim'] },
        { say: 'Weight is different. Weight is the force of gravity on the object. On Earth, gravity pulls this ball down with nine point eight newtons. On the Moon, the pull is only one point six newtons.', play: 'sim.weigh', playDelay: 6.5 },
        { say: 'Now let go of both, and watch them for one second.', show: ['sim.velocity', 'sim.clock', 'sim.strobe'], play: 'sim.drop', playDelay: 1.6 },
        { say: 'On Earth, the larger weight pulled the ball down far more quickly. The mass is the same in both places, but the weight is not.', focus: 'sim.left' },
        { say: 'So mass is measured in kilograms, and weight is a force, measured in newtons.', show: 'mw', focus: 'sim' },
      ],
    },
    {
      chapter: 'Gravitational field strength',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'g, the field strength' }, together, { kind: 'math', id: 'wmg', size: 'md', lines: ['\\text{weight} = \\text{mass} \\times g \\qquad W = mg = 3 \\times 9.8 = \\good{29.4\\ \\text{N}}'] }],
      lines: [
        { say: 'How strong is the pull? On Earth, gravity pulls on every kilogram with nine point eight newtons. This number is called the gravitational field strength, and its symbol is g.', show: ['step', 'sim'], play: 'sim.weigh', playDelay: 4 },
        { say: 'So a mass of one kilogram has a weight of nine point eight newtons, and three kilograms has three times as much. Weight equals mass times g. Three times nine point eight is twenty-nine point four newtons.', show: 'wmg' },
        { say: 'Does the heavier ball fall faster? Watch.', show: ['sim.velocity', 'sim.readout', 'sim.clock', 'sim.strobe'], play: 'sim.drop', playDelay: 1.6 },
        { say: 'They fall together. The heavier ball has three times the weight, but it also has three times the mass to move. So both speed up at the same rate.', focus: ['sim.left', 'sim.right'] },
      ],
    },
    {
      chapter: 'Other worlds',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'other worlds' },
        rover,
        {
          kind: 'math',
          id: 'mars',
          size: 'md',
          lines: ['m = \\dfrac{W}{g} = \\dfrac{490}{9.8} = \\good{50\\ \\text{kg}} \\qquad W_{\\text{Mars}} = 50 \\times 3.7 = \\good{185\\ \\text{N}}'],
        },
      ],
      lines: [
        { say: 'Other worlds pull differently. On the Moon, g is one point six newtons per kilogram. On Mars, it is three point seven.', show: ['step', 'sim'] },
        { say: 'A rover has a weight of four hundred and ninety newtons on Earth, where g is nine point eight. What will it weigh on Mars? Find its mass first. Four hundred and ninety divided by nine point eight is fifty kilograms.', show: 'mars' },
        { say: 'The mass is the same on Mars. So the weight there is fifty times three point seven, which is one hundred and eighty-five newtons.', play: 'sim.weigh', playDelay: 3.5 },
        { say: 'The same rover, the same fifty kilograms, but much less weight. To compare two worlds, find the mass first, then use the new value of g.', focus: 'sim.right' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'An astronaut has a mass of 80 kg. On the Moon, g = 1.6 N/kg. What are the astronaut’s mass and weight on the Moon?',
          choices: ['13 kg and 128 N', '80 kg and 128 N', '80 kg and 784 N', '128 kg and 80 N'],
          answer: 1,
          working: 'The mass does not change: 80 kg. Weight $= mg = 80 \\times 1.6 = 128\\ \\text{N}$.',
        },
      ],
      lines: [
        { say: 'Your turn. An astronaut has a mass of eighty kilograms. On the Moon, g is one point six newtons per kilogram. What are the mass and the weight of the astronaut on the Moon? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The mass does not change, so it is still eighty kilograms. The weight is eighty times one point six, which is one hundred and twenty-eight newtons. That is choice B.', show: 'q.answer' },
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
            [{ text: 'mass', on: true }, '=', 'amount of matter', '→', 'kg, the same everywhere'],
            [{ text: 'weight', tone: 'opp', on: true }, '=', 'pull of gravity', '→', 'N, depends on where'],
            ['W', '=', 'm', '×', 'g'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Mass is the amount of matter, in kilograms, and it is the same everywhere.', show: ['step', 'recap.0'] },
        { say: 'Weight is the pull of gravity, in newtons, and it depends on where the object is.', show: 'recap.1' },
        { say: 'Weight equals mass times g. On Earth, g is nine point eight newtons per kilogram. To compare two worlds, find the mass first, then use the new value of g.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the backpack',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the backpack', md: 'A 20 kg backpack.' },
        { kind: 'bars', id: 'bars', items: [{ label: 'Weight on Earth', value: 196, tone: 'adj', note: '20 kg × 9.8 N/kg = 196 N' }, { label: 'Weight on the Moon', value: 32, tone: 'brand', note: '20 kg × 1.6 N/kg = 32 N' }] },
      ],
      lines: [
        { say: 'Now back to the backpack. Say its mass is twenty kilograms. That is twenty kilograms on Earth, and twenty kilograms on the Moon, because nothing was taken out.', show: 'end' },
        { say: 'On Earth, its weight is twenty times nine point eight, which is one hundred and ninety-six newtons.', show: 'bars.0' },
        { say: 'On the Moon, g is only one point six newtons per kilogram, so the weight is twenty times one point six, which is thirty-two newtons.', show: 'bars.1' },
        { say: 'So the backpack has the same mass, but about one sixth of the weight. That is why it feels so much lighter to carry on the Moon.' },
      ],
    },
  ],
};

export default video;
