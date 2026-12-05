import type { Explainer, MotionBody, MotionEl } from '@/video/script.ts';
import { collision } from '@/video/motion.ts';

// Lesson 1.3, part 3, made for a viewer who asked us to "compare a semi VS semi. Head on." (a
// comment on the exam question video about a truck hitting a car, December 2026). Two loaded
// semis of 32,000 kg meet head on at 15 m/s: the third law makes the two forces equal, equal masses
// make the two changes in velocity equal, and a total momentum of zero leaves the wreck at rest.
// Then a loaded semi meets an empty one of 16,000 kg: the forces are still equal, but the empty
// truck's velocity changes twice as much, and the wreck moves off at 5 m/s.
//
// The crashes are worked out from their forces (src/video/motion.ts): the cabs crumple 1.5 m
// each, so at a closing speed of 30 m/s the crash lasts 0.1 s, the time the narration uses
// (4,800,000 N on each truck, and 3,200,000 N with the empty one).

const SPAN: [number, number] = [0, 80];
const SQUEEZE = 1.5;

/** A semi 14 m long that starts 15 m from the middle of the road, so the two meet after a second. */
const semi = (id: string, side: -1 | 1, mass: number, label: string, tone: 'adj' | 'opp'): MotionBody => ({
  id,
  shape: 'truck',
  mass,
  label,
  x: 40 + side * 22,
  v: -side * 15,
  width: 14,
  tone,
});

/** A head-on crash between two semis: they lock together, with every clip a picture can need. */
function crash(a: MotionBody, b: MotionBody, names: [string, string], lane: string, height: number): MotionEl {
  const [approach, touch, away] = collision(a, b, { type: 'stick', after: 1.3, slow: 22, squeeze: SQUEEZE, note: 'Slow motion', names });
  return {
    kind: 'motion',
    id: 'sim',
    span: SPAN,
    height,
    lanes: [{ surface: 'smooth', label: lane }],
    bodies: [a, b],
    forceScale: 2.8e-5,
    velocityScale: 7,
    momentumMax: 480000,
    momentumMin: -480000,
    poster: 'pair',
    clips: {
      // Most of the way to the crash, then held there.
      come: { reset: true, phases: [{ dur: 0.72 }] },
      // Up to the crash, then held still at the moment of contact with the two forces drawn.
      pair: { reset: true, phases: [approach, { dur: 1, freeze: true, forces: touch.forces }] },
      all: { reset: true, phases: [approach, touch, away] },
    },
  };
}

const twin = (height: number, bars = false): MotionEl => {
  const el = crash(semi('A', -1, 32000, 'Truck A', 'adj'), semi('B', 1, 32000, 'Truck B', 'opp'), ['B on A', 'A on B'], 'Each truck: 32,000 kg', height);
  return bars ? el : { ...el, momentumMax: undefined, momentumMin: undefined };
};
const mixed = (height: number, bars = false): MotionEl => {
  const el = crash(semi('A', -1, 32000, 'Loaded', 'adj'), semi('B', 1, 16000, 'Empty', 'opp'), ['Empty on loaded', 'Loaded on empty'], 'Loaded: 32,000 kg. Empty: 16,000 kg', height);
  return bars ? el : { ...el, momentumMax: undefined, momentumMin: undefined };
};

const video: Explainer = {
  id: 'p30-1-3-c',
  lessonId: 'p30-1-3',
  title: 'Semi vs Semi: A Head-On Crash',
  style: 'paper',
  thumbnailTitle: 'Semi vs Semi',
  thumbnail: 'sim',
  summary:
    'A viewer asked us to compare a semi against a semi, head on. Two loaded semis meet at 15 m/s: which one pushes harder, and what happens to each? We use Newton\'s third law to compare the forces, momentum to find out why the wreck stops dead, and then crash a loaded semi into an empty one to see who feels the bigger jolt.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Semi against semi', md: 'Two loaded semis meet head on.', question: 'Which one pushes harder?' },
        twin(290),
      ],
      lines: [
        { say: 'One of our viewers asked us to compare a semi against a semi, head on. So let us do exactly that.', show: 'hook' },
        { say: 'Two loaded semis, each with a mass of 32,000 kilograms, which is about seventy thousand pounds, drive towards each other at fifteen metres per second. That is about thirty-four miles an hour.', show: ['sim', 'sim.velocity'], play: 'sim.come', playDelay: 2.5 },
        { say: 'Which truck pushes harder in the crash? And what changes when one of them is running empty?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to work out what happens to each truck, with two ideas: Newton\'s third law, and momentum.' },
      ],
    },
    {
      chapter: 'The forces',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 1, label: 'the forces' },
        twin(330),
        { kind: 'math', id: 'm', size: 'md', lines: ['F_{\\text{A on B}} = F_{\\text{B on A}}'] },
      ],
      lines: [
        { say: 'Here is the moment they meet, frozen. Truck A pushes on truck B, and truck B pushes back on truck A.', show: ['step', 'sim', 'sim.velocity'], play: 'sim.pair', playDelay: 0.6 },
        { say: 'Newton\'s third law says that these two forces are always equal in size and opposite in direction. Look at the arrows: they are exactly the same length.', show: 'm' },
        { say: 'So neither truck pushes harder. That would still be true if one of them were a small car, because the law holds whatever the masses are.' },
      ],
    },
    {
      chapter: 'The speeds',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 2, label: 'same mass, same change' },
        twin(330),
        {
          kind: 'cards',
          id: 'dv',
          size: 'md',
          rows: [
            ['Truck A', '+15 → 0 m/s', { text: 'Δv = −15 m/s', tone: 'adj', on: true }],
            ['Truck B', '−15 → 0 m/s', { text: 'Δv = +15 m/s', tone: 'opp', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'Now let the crash play, in slow motion.', show: ['step', 'sim', 'sim.velocity'], play: 'sim.all', playDelay: 0.4 },
        { say: 'Each truck feels the same force, and each has the same mass. Newton\'s second law says that acceleration is force divided by mass, so both trucks slow down at exactly the same rate.' },
        { say: 'Truck A goes from fifteen metres per second to zero.', show: 'dv.0' },
        { say: 'Truck B goes from fifteen metres per second the other way, to zero. Equal forces and equal masses give equal changes in velocity.', show: 'dv.1' },
        { say: 'The cabs crumple into each other, and the wreck stops dead, right where they met.', focus: 'sim.A' },
      ],
    },
    {
      chapter: 'The momentum',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 3, label: 'momentum before and after' },
        twin(400, true),
        {
          kind: 'math',
          id: 'p',
          size: 'md',
          lines: ['\\adj{32{,}000 \\times 15} + \\opp{32{,}000 \\times (-15)} = \\adj{480{,}000} \\opp{{}- 480{,}000} = \\good{0}'],
        },
      ],
      lines: [
        { say: 'Why does the wreck stop dead? Momentum tells us. Momentum is mass times velocity, and the bars under the road show it for each truck.', show: ['step', 'sim', 'sim.bars'], play: 'sim.come', playDelay: 1.5 },
        { say: 'Truck A has 32,000 times fifteen, which is positive 480,000 kilogram metres per second. Truck B has just as much, but it points the other way, so it is negative 480,000.', show: 'p' },
        { say: 'Add them, and the total is zero. In a crash, the total momentum stays the same, so it is still zero afterwards. Watch the total bar as they hit.', show: 'sim.total', play: 'sim.all', playDelay: 2.5 },
        { say: 'A wreck with no momentum is not moving. That is why it stops right where the trucks met.', focus: 'sim.total' },
      ],
    },
    {
      chapter: 'How hard they push',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 4, label: 'how hard' },
        {
          kind: 'math',
          id: 'f',
          size: 'lg',
          lines: ['\\Delta p = 480{,}000\\ \\text{kg·m/s} \\qquad \\Delta t = 0.1\\ \\text{s}', 'F = \\dfrac{\\Delta p}{\\Delta t} = \\dfrac{480{,}000}{0.1} = \\good{4{,}800{,}000\\ \\text{N}}'],
        },
        { kind: 'cards', id: 'w', size: 'md', rows: [[{ text: '4,800,000 N', on: true }, '>', '15 ×', 'the weight of a loaded semi']] },
      ],
      lines: [
        { say: 'So how big is that force? Each truck\'s momentum changed by 480,000 kilogram metres per second.', show: ['step', 'f.0'] },
        { say: 'Say the crash is over in about a tenth of a second, while the cabs crumple.' },
        { say: 'Force is the change in momentum divided by the time it takes. So 480,000 divided by 0.1 is 4,800,000 newtons, on each truck.', show: 'f.1' },
        { say: 'That is more than fifteen times the weight of a whole loaded semi, pressing on each cab, for a tenth of a second.', show: 'w.0' },
      ],
    },
    {
      chapter: 'Loaded against empty',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 5, label: 'loaded against empty' },
        mixed(330),
        { kind: 'math', id: 'm', size: 'md', lines: ['F_{\\text{loaded on empty}} = F_{\\text{empty on loaded}} = 3{,}200{,}000\\ \\text{N}'] },
      ],
      lines: [
        { say: 'Now for the twist. One semi is loaded, at 32,000 kilograms. The other is running empty, at 16,000 kilograms, about thirty-five thousand pounds. Both still travel at fifteen metres per second.', show: ['step', 'sim', 'sim.velocity'], play: 'sim.pair', playDelay: 4 },
        { say: 'Which one pushes harder now? Still neither. The third law does not care about mass, so the forces are equal and opposite again.', focus: 'sim.B' },
        { say: 'Each force is smaller this time, 3,200,000 newtons, but the two are exactly the same size.', show: 'm' },
      ],
    },
    {
      chapter: 'Who feels it more',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 6, label: 'who feels it more' },
        mixed(400, true),
        {
          kind: 'cards',
          id: 'dv',
          size: 'md',
          rows: [
            ['Loaded', '+15 → +5 m/s', { text: 'Δv = −10 m/s', tone: 'adj', on: true }],
            ['Empty', '−15 → +5 m/s', { text: 'Δv = +20 m/s', tone: 'opp', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'Now look at the momentum bars. Before the crash, the loaded truck has 480,000 kilogram metres per second, and the empty one has negative 240,000, so the total is positive 240,000.', show: ['step', 'sim', 'sim.velocity', 'sim.bars', 'sim.total'], play: 'sim.come', playDelay: 0.5 },
        { say: 'Now watch the crash, in slow motion.', play: 'sim.all', playDelay: 0.4 },
        { say: 'After they lock together, the whole wreck of 48,000 kilograms still carries 240,000. Divide, and it moves off at five metres per second, the way the loaded truck was going.', focus: 'sim.total' },
        { say: 'So the loaded truck\'s velocity changed by ten metres per second.', show: 'dv.0' },
        { say: 'The empty truck was stopped and then shoved backwards: a change of twenty metres per second. That is twice as much.', show: 'dv.1' },
        { say: 'Same force, half the mass, so twice the change. Over a tenth of a second, that is about twenty times the pull of gravity for the driver of the empty rig, and about ten for the loaded one.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A 30,000 kg semi moving east at 20 m/s hits a 20,000 kg semi moving west at 20 m/s, head on, and they lock together. What is the velocity of the wreck just after the crash?',
          choices: ['$0$ m/s', '$4$ m/s east', '$4$ m/s west', '$20$ m/s east'],
          answer: 1,
          working: 'Total momentum: $30{,}000 \\times 20 + 20{,}000 \\times (-20) = 200{,}000$ kg·m/s, so $v = 200{,}000 \\div 50{,}000 = 4$ m/s east.',
        },
      ],
      lines: [
        { say: 'Your turn. A semi of 30,000 kilograms moves east at twenty metres per second. It hits a semi of 20,000 kilograms moving west at twenty metres per second, head on, and they lock together. What is the velocity of the wreck just after the crash? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'Take east as positive. The total momentum is 600,000 plus negative 400,000, which is 200,000. Divide by the total mass of 50,000 kilograms, and you get four metres per second, east. That is choice B.', show: 'q.answer' },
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
            [{ text: 'the two forces', on: true }, '=', 'equal and opposite, always'],
            ['equal masses', '→', 'equal changes in velocity'],
            ['total momentum', '=', 'the same before and after'],
            ['the lighter truck', '→', { text: 'the bigger jolt', tone: 'opp', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a head-on crash, the two trucks always push on each other with equal and opposite forces.', show: ['step', 'recap.0'] },
        { say: 'With equal masses, their velocities change by the same amount.', show: 'recap.1' },
        { say: 'The total momentum is the same before and after, which tells you how the wreck moves.', show: 'recap.2' },
        { say: 'And the lighter truck always gets the bigger change in velocity, so its driver feels the bigger jolt.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'The crash at Crush',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Texas, 1896', md: 'A railway crashed two engines head on, on purpose.' },
        { kind: 'cards', id: 'facts', size: 'md', rows: [['15 September 1896'], ['about 40,000 people watched'], ['equal forces', '→', 'both boilers burst']] },
      ],
      lines: [
        {
          say: 'One last story. On the fifteenth of September, eighteen ninety-six, near Waco, Texas, a railway company crashed two of its own steam engines into each other, head on, on purpose, as a show.',
          caption: 'One last story. On 15 September 1896, near Waco, Texas, a railway company crashed two of its own steam engines into each other, head on, on purpose, as a show.',
          show: ['end', 'facts.0'],
        },
        { say: 'About forty thousand people came to watch. It was called the Crash at Crush.', caption: 'About 40,000 people came to watch. It was called the Crash at Crush.', show: 'facts.1' },
        { say: 'The two engines hit each other with equal and opposite forces, just like our trucks. Nobody expected what came next: both boilers exploded, and flying metal killed two people in the crowd.', show: 'facts.2' },
        { say: 'Engines or semis, the physics is the same: equal forces, every time. The mass you carry decides how big your jolt is. So drive safe out there.' },
      ],
    },
  ],
};

export default video;
