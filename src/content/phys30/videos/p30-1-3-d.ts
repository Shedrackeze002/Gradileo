import type { Explainer, MotionBody, MotionEl, MotionPhase } from '@/video/script.ts';
import { collision } from '@/video/motion.ts';

// Lesson 1.3, part 4, made for the same viewer as p30-1-3-c, a truck driver who asked for two
// EMPTY semis meeting head on at 65 mph each (a reply on the exam question video about a truck
// hitting a car, December 2026). It is a general physics model with round numbers, not a
// reconstruction of any real crash, and the video says so at the start and the end.
//
// Each empty rig is taken as 15,000 kg (about 33,000 lb) at 29 m/s (65 mph). Everything is worked
// out from the forces (src/video/motion.ts): the force between the trucks rises from zero to a
// peak and falls back (`pulse`), the cabs press 2.9 m into each other, so at a closing speed of
// 58 m/s the crash lasts 0.1 s, the average force on each truck is 4,350,000 N and the peak
// 8,700,000 N. Equal masses give equal changes in velocity, a total momentum of zero leaves the
// wreck at rest, and all 12.6 MJ of kinetic energy goes into the wreckage.

const V = 29;
const EMPTY = 15000;
const LOADED = 36000;
const SQUEEZE = 2.9;
const SLOW = 25;

const semi = (id: string, side: -1 | 1, x: number, label: string, tone: 'adj' | 'opp', mass = EMPTY, lane?: number): MotionBody => ({
  id,
  shape: 'truck',
  mass,
  label,
  x,
  v: -side * V,
  width: 14,
  tone,
  ...(lane === undefined ? {} : { lane }),
});

/** Two empty semis 70 m apart on a 100 m stretch of road: at 65 mph each they meet in 1.2 s. */
const truckA = semi('A', -1, 8, 'Truck A', 'adj');
const truckB = semi('B', 1, 92, 'Truck B', 'opp');
const [approach, rise, fall, after] = collision(truckA, truckB, {
  type: 'stick',
  after: 1.2,
  slow: SLOW,
  squeeze: SQUEEZE,
  pulse: true,
  note: 'Slow motion',
  names: ['B on A', 'A on B'],
});
/** The moment of the hardest push, half way through the crash, held still with its forces. */
const peak: MotionPhase = { dur: 1.2, freeze: true, forces: fall.forces };

/**
 * The crash alone, from the instant the bumpers touch, with the force on truck B drawn against
 * time as it acts: the graph starts at contact, so its time axis is the crash's 100 ms.
 */
const [gRise, gFall, gAfter] = collision(semi('A', -1, 43, 'Truck A', 'adj'), semi('B', 1, 57, 'Truck B', 'opp'), {
  type: 'stick',
  after: 0.04,
  slow: SLOW,
  squeeze: SQUEEZE,
  pulse: true,
  note: 'Slow motion',
  names: ['B on A', 'A on B'],
});
const graphed: MotionEl = {
  kind: 'motion',
  id: 'sim',
  span: [0, 100],
  height: 560,
  lanes: [{ surface: 'smooth', label: 'Each truck: 15,000 kg' }],
  bodies: [semi('A', -1, 43, 'Truck A', 'adj'), semi('B', 1, 57, 'Truck B', 'opp')],
  forceScale: 1.9e-5,
  velocityScale: 5,
  graph: { of: ['B'], y: 'impulse', seconds: 0.12, max: 9000000, force: 'A on B', ms: true },
  clips: { all: { reset: true, phases: [gRise, gFall, { ...gAfter, slow: SLOW, note: 'Slow motion' }] } },
};

interface CrashOptions {
  height: number;
  bars?: boolean;
  energy?: boolean;
}

/** The two empty semis on one road, with every clip a scene can need. */
function crash({ height, bars, energy }: CrashOptions): MotionEl {
  return {
    kind: 'motion',
    id: 'sim',
    span: [0, 100],
    height,
    lanes: [{ surface: 'smooth', label: 'Each truck: 15,000 kg' }],
    bodies: [truckA, truckB],
    forceScale: 1.9e-5,
    velocityScale: 5,
    ...(bars ? { momentumMax: 435000, momentumMin: -435000 } : {}),
    ...(energy ? { energy: { of: ['A', 'B'], max: 7000000, bars: ['kinetic' as const], system: ['kinetic' as const, 'lost' as const], labels: { A: 'Truck A', B: 'Truck B' } } } : {}),
    poster: 'pair',
    clips: {
      // At full speed, most of the way to the crash.
      come: { reset: true, phases: [{ dur: 1.05 }] },
      // At full speed up to the crash, then held still at the moment of contact.
      meet: { reset: true, phases: [approach, { dur: 1, freeze: true }] },
      // Up to the crash, through the rising half in slow motion, then held at the peak.
      pair: { reset: true, phases: [approach, rise, peak] },
      all: { reset: true, phases: [approach, rise, fall, after] },
    },
  };
}

/** The gap of 290 m that two trucks at 65 mph each close in five seconds. */
const far: MotionEl = {
  kind: 'motion',
  id: 'far',
  span: [0, 324],
  height: 300,
  lanes: [{ surface: 'smooth' }],
  bodies: [semi('A', -1, 10, 'A', 'adj'), semi('B', 1, 314, 'B', 'opp')],
  velocityScale: 2.4,
  clips: { close: { reset: true, phases: [{ dur: 5 }, { dur: 1, freeze: true }] } },
};

/** Truck A brakes at 4 m/s² for the last two seconds (29 to 21 m/s); truck B does not. */
const BRAKE = 4;
const brakingA: MotionBody = semi('A', -1, 8, 'Braking', 'adj');
const steadyB: MotionBody = semi('B', 1, 130, 'Not braking', 'opp');
const atContactA: MotionBody = { ...brakingA, x: brakingA.x + V * 2 - (BRAKE * 2 * 2) / 2, v: V - BRAKE * 2 };
const atContactB: MotionBody = { ...steadyB, x: steadyB.x - V * 2 };
// They touch just as the braking ends, so the collision has no approach: [touch, after].
const [braceTouch, braceAfter] = collision(atContactA, atContactB, { type: 'stick', after: 1.2, slow: SLOW, squeeze: 2.5, note: 'Slow motion', hidden: true });
const braking: MotionEl = {
  kind: 'motion',
  id: 'sim',
  span: [0, 140],
  height: 440,
  lanes: [{ surface: 'smooth', label: 'Each truck: 15,000 kg' }],
  bodies: [brakingA, steadyB],
  forceScale: 1e-3,
  velocityScale: 4,
  clips: {
    go: {
      reset: true,
      phases: [
        { dur: 2, forces: [{ on: 'A', name: 'Brakes', n: -EMPTY * BRAKE, resist: true, tone: 'bad' }] },
        braceTouch,
        braceAfter,
      ],
    },
  },
};

/** The same crash with two empty trucks and two loaded ones, side by side: equal touch times. */
const pairs: Array<[MotionBody, MotionBody]> = [
  [semi('eA', -1, 8, 'Empty', 'adj', EMPTY, 0), semi('eB', 1, 92, 'Empty', 'opp', EMPTY, 0)],
  [semi('lA', -1, 8, 'Loaded', 'adj', LOADED, 1), semi('lB', 1, 92, 'Loaded', 'opp', LOADED, 1)],
];
const bothPhases = (): MotionPhase[] => {
  const each = pairs.map(([a, b]) => collision(a, b, { type: 'stick', after: 1, slow: SLOW, squeeze: SQUEEZE, pulse: true, note: 'Slow motion', names: ['', ''] }));
  return each[0].map((ph, i) => ({ ...ph, forces: each.flatMap((phases) => phases[i].forces ?? []) }));
};
const [bApproach, bRise] = bothPhases();
const both: MotionEl = {
  kind: 'motion',
  id: 'sim',
  span: [0, 100],
  height: 540,
  lanes: [
    { surface: 'smooth', label: 'Empty: 15,000 kg each' },
    { surface: 'smooth', label: 'Loaded: 36,000 kg each' },
  ],
  bodies: pairs.flat(),
  forceScale: 0.95e-5,
  velocityScale: 4,
  clips: {
    pair: { reset: true, phases: [bApproach, bRise, { dur: 1.2, freeze: true, forces: bothPhases()[2].forces }] },
    all: { reset: true, phases: bothPhases() },
  },
};

const video: Explainer = {
  id: 'p30-1-3-d',
  lessonId: 'p30-1-3',
  title: 'Two Empty Semis Head On at 65 mph',
  style: 'paper',
  thumbnailTitle: 'Empty Semis, 65 mph',
  thumbnail: 'sim',
  summary:
    'A truck driver who watches the channel asked us to model two empty semis meeting head on at 65 mph each. We follow the forces through the crash as they rise and fall, see why the two trucks always push on each other equally, and use momentum and energy to find how hard each truck is stopped, where all that energy goes, and why a load or a second of braking changes the numbers. This is a general physics model with round numbers, not a reconstruction of any real crash.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Semi against semi', md: 'Two empty semis meet head on at 65 mph.', question: 'What happens to each truck?' },
        crash({ height: 235 }),
        { kind: 'cards', id: 'note', size: 'md', rows: [[{ text: 'General physics, not a reconstruction of any real crash' }]] },
      ],
      lines: [
        { say: 'A truck driver who watches this channel asked us for a video of two empty semis meeting head on, each one going sixty-five miles an hour. So that is what we will build, with real physics.', show: 'hook' },
        { say: 'Each rig, tractor and empty trailer together, has a mass of about 15,000 kilograms, which is about thirty-three thousand pounds. Sixty-five miles an hour is about twenty-nine metres per second.', show: ['sim', 'sim.velocity'], play: 'sim.come', playDelay: 3 },
        { say: 'What happens to each truck in the crash, how hard does each one get stopped, and where does all that energy go?', show: 'hook.question' },
        { say: 'One thing before we start. We use round numbers and a simple model, so this is general physics, and not a reconstruction of any real crash.', show: 'note.0' },
      ],
    },
    {
      chapter: 'Seconds to react',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 1, label: 'seconds to react' },
        far,
        { kind: 'cards', id: 'gap', size: 'md', rows: [['29 + 29', '=', { text: '58 m/s', on: true }, '≈ 130 mph'], ['290 m', '÷', '58 m/s', '=', { text: '5 s', tone: 'opp', on: true }]] },
      ],
      lines: [
        { say: 'Start before the crash. Each truck covers twenty-nine metres every second, towards the other one, so the gap between them closes at fifty-eight metres per second. That is like one truck standing still and the other coming at it at a hundred and thirty miles an hour.', show: ['step', 'far', 'far.velocity', 'gap.0'] },
        { say: 'Here the two trucks start 290 metres apart, about three football fields. Watch the clock.', show: ['far.clock', 'gap.1'], play: 'far.close', playDelay: 2.5 },
        { say: 'Five seconds, and the whole gap is gone. A driver who spots the other truck late may have only a second or two to do anything at all.' },
      ],
    },
    {
      chapter: 'The forces',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 2, label: 'the forces' },
        crash({ height: 360 }),
        { kind: 'math', id: 'm', size: 'md', lines: ['F_{\\text{A on B}} = -F_{\\text{B on A}} \\quad \\text{at every instant}'] },
      ],
      lines: [
        { say: 'Here are the trucks at the moment their bumpers touch. At that instant, neither one is pushing yet.', show: ['step', 'sim', 'sim.velocity'], play: 'sim.meet', playDelay: 0.5 },
        { say: 'Now we play the first twentieth of a second, twenty-five times slower. As the fronts crush, the push between them grows, and we stop at its peak.', play: 'sim.pair', playDelay: 2.5 },
        { say: 'Truck A pushes on truck B, and truck B pushes back on truck A. At the peak, each push is about 8,700,000 newtons.', focus: 'sim.B' },
        { say: 'Newton\'s third law says these two forces are always equal in size and opposite in direction, and that is true at every instant of the crash, while they grow and while they fade.', show: 'm' },
      ],
    },
    {
      chapter: 'The crash in slow motion',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 3, label: 'the crash in slow motion' },
        graphed,
      ],
      lines: [
        { say: 'Now the whole crash, from the instant the bumpers touch, slowed down twenty-five times. The graph above the road draws the force on truck B as it acts, in milliseconds.', show: ['step', 'sim', 'sim.velocity', 'sim.graph'] },
        { say: 'Watch the arrows grow as the cabs crumple into each other, peak half way through, and shrink to nothing as both trucks come to a stop.', play: 'sim.all', playDelay: 1.5 },
        { say: 'The whole crash is over in a tenth of a second, while the two fronts crush 2.9 metres into each other between them.', focus: 'sim.graph' },
        { say: 'The area under the graph is the impulse, the push multiplied by the time it lasts. It is what changes each truck\'s momentum.' },
      ],
    },
    {
      chapter: 'The speeds and the momentum',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 4, label: 'speeds and momentum' },
        crash({ height: 400, bars: true }),
        {
          kind: 'cards',
          id: 'dv',
          size: 'md',
          rows: [
            ['Truck A', '+29 → 0 m/s', { text: 'Δv = −29 m/s', tone: 'adj', on: true }],
            ['Truck B', '−29 → 0 m/s', { text: 'Δv = +29 m/s', tone: 'opp', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'Momentum is mass times velocity, and the bars under the road show it. Truck A has 15,000 times twenty-nine, which is 435,000 kilogram metres per second. Truck B has just as much the other way.', show: ['step', 'sim', 'sim.velocity', 'sim.bars'], play: 'sim.come', playDelay: 4 },
        { say: 'So the total is zero. The forces in a crash are inside the pair of trucks, so the total momentum does not change, and it is still zero afterwards.', show: 'sim.total', play: 'sim.all', playDelay: 4 },
        { say: 'A wreck with no momentum is not moving, so it stops dead, right where they met.', focus: 'sim.total' },
        { say: 'Both trucks got the same force for the same time, and they have the same mass, so each one\'s velocity changed by exactly twenty-nine metres per second.', show: ['dv.0', 'dv.1'] },
        { say: 'This means each truck stops just as it would if it drove into a solid wall at sixty-five. A head-on crash between equal trucks is not like hitting a wall at a hundred and thirty, even though the closing speed is a hundred and thirty.' },
      ],
    },
    {
      chapter: 'How hard',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 5, label: 'how hard' },
        {
          kind: 'math',
          id: 'f',
          size: 'lg',
          lines: [
            '\\Delta p = 15{,}000 \\times 29 = 435{,}000\\ \\text{kg·m/s}',
            'F_{\\text{avg}} = \\dfrac{\\Delta p}{\\Delta t} = \\dfrac{435{,}000}{0.1} = \\good{4{,}350{,}000\\ \\text{N}}',
            'a_{\\text{avg}} = \\dfrac{29}{0.1} = 290\\ \\text{m/s}^2 \\approx \\opp{30\\,g}',
          ],
        },
      ],
      lines: [
        { say: 'So how hard is each truck stopped? Its momentum changes by 435,000 kilogram metres per second.', show: ['step', 'f.0'] },
        { say: 'That change happens in a tenth of a second. Force is the change in momentum divided by the time, so the average force on each truck is 4,350,000 newtons. The peak we saw is twice that, because the force rises and falls.', show: 'f.1' },
        { say: 'Divide the change in velocity by the time, and each truck slows at 290 metres per second squared on average. That is about thirty times the pull of gravity, and anything loose in the cab gets thrown forward with it.', show: 'f.2' },
      ],
    },
    {
      chapter: 'Where the energy goes',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 6, label: 'where the energy goes' },
        crash({ height: 440, energy: true }),
        { kind: 'math', id: 'ke', size: 'md', lines: ['E_k = \\tfrac{1}{2} m v^2 = \\tfrac{1}{2} \\times 15{,}000 \\times 29^2 \\approx 6.3\\ \\text{MJ each}'] },
      ],
      lines: [
        { say: 'Momentum tells us how the trucks move. Energy tells us how much damage there is to do. Kinetic energy is a half times mass times velocity squared.', show: ['step', 'sim', 'sim.energy', 'ke'] },
        { say: 'Each truck carries about 6.3 million joules, so the pair carries about 12.6 million. Watch the bars as they hit.', show: 'sim.total', play: 'sim.all', playDelay: 2.5 },
        { say: 'Every joule of it is gone, because the wreck ends at rest. It goes into crushing steel, tearing metal, heat and sound, all in a tenth of a second.', focus: 'sim.total' },
        { say: 'Because the speed is squared, sixty-five miles an hour carries more than three and a half times the energy of thirty-four miles an hour. Dropping each truck off a building fourteen storeys high would give it the same energy.' },
      ],
    },
    {
      chapter: 'Empty against loaded',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 7, label: 'empty against loaded' }, both],
      lines: [
        { say: 'Now put two empty trucks on one road and two loaded trucks, of 36,000 kilograms each, on another, all at sixty-five, and let the fronts crush the same distance.', show: ['step', 'sim', 'sim.velocity'], play: 'sim.pair', playDelay: 4 },
        { say: 'Look at the forces at the peak. The loaded trucks push on each other far harder, 2.4 times as hard, because there is 2.4 times the momentum to stop in the same time.', focus: 'sim.lA' },
        { say: 'Now let both crashes finish. Every truck still changes its velocity by twenty-nine metres per second, loaded or empty.', play: 'sim.all', playDelay: 1.5 },
      ],
    },
    {
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 7, label: 'empty against loaded' },
        {
          kind: 'bars',
          id: 'e',
          items: [
            { label: 'Empty pair: 12.6 MJ', value: 12.6, tone: 'adj' },
            { label: 'Loaded pair: 30.3 MJ', value: 30.3, tone: 'opp' },
          ],
        },
        { kind: 'math', id: 'ke', size: 'md', lines: ['2 \\times \\tfrac{1}{2} \\times 36{,}000 \\times 29^2 \\approx 30.3\\ \\text{MJ}'] },
      ],
      lines: [
        { say: 'The difference is in the energy. The empty pair carries 12.6 million joules into the crash.', show: ['step', 'e.0'] },
        { say: 'The loaded pair carries 30.3 million, and every joule of it has to go into the wreck.', show: ['e.1', 'ke'] },
        { say: 'The front of a truck can only crush so far before the crushing reaches the cab. That is why a crash between two loaded trucks is so much worse.' },
      ],
    },
    {
      chapter: 'Every second of braking',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 8, label: 'every second of braking' },
        braking,
        {
          kind: 'cards',
          id: 'brk',
          size: 'md',
          rows: [
            ['29 → 21 m/s', '→', { text: 'half the energy', tone: 'adj', on: true }],
            ['Δv for each truck', '=', { text: '25 m/s, not 29', tone: 'good', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'What if one driver gets on the brakes? Say truck A brakes hard for the last two seconds, slowing at four metres per second squared, while truck B keeps coming at twenty-nine.', show: ['step', 'sim', 'sim.velocity'], play: 'sim.go', playDelay: 4.5 },
        { say: 'Truck A hits at twenty-one metres per second instead of twenty-nine. Because energy goes with the speed squared, that takes away almost half of its kinetic energy.', show: 'brk.0' },
        { say: 'The wreck now moves off slowly, four metres per second, in the direction truck B was going. With equal masses, the two trucks still share the change in velocity equally: twenty-five metres per second each instead of twenty-nine.', show: 'brk.1' },
        { say: 'So a second or two of braking helps both trucks, not only the one that brakes.' },
      ],
    },
    {
      chapter: 'What the model leaves out',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 9, label: 'what the model leaves out' },
        {
          kind: 'cards',
          id: 'out',
          size: 'md',
          rows: [['trucks that hit off-centre'], ['cabs that tear off their frames'], ['how strong each frame and cab is'], ['trailers that push from behind, and fire']],
        },
        { kind: 'callout', id: 'gen', tone: 'key', title: 'General physics', md: 'Round numbers and a simple model. It is **not a reconstruction** of any real crash.' },
      ],
      lines: [
        { say: 'Real crashes are messier than this model. Trucks rarely meet exactly square, so one side of a cab can take most of the crush.', show: ['step', 'out.0'] },
        { say: 'A cab can tear off its frame, which changes how the forces reach the driver.', show: 'out.1' },
        { say: 'How strong each frame and cab is decides how deep the crush goes, and a trailer keeps pushing from behind, while fuel can catch fire.', show: ['out.2', 'out.3'] },
        { say: 'Physics gives the forces and the energy, but it cannot tell us why one person walks away from a crash and another does not. So treat this as general physics, not a reconstruction of any real crash.', show: 'gen' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Two empty semis of 15,000 kg each meet head on and lock together. One moves at 30 m/s and the other at 20 m/s. By how much does the velocity of each truck change?',
          choices: ['$5$ m/s each', '$30$ m/s and $20$ m/s', '$25$ m/s each', '$50$ m/s each'],
          answer: 2,
          working: 'Total momentum: $15{,}000 \\times 30 - 15{,}000 \\times 20 = 150{,}000$ kg·m/s, so the wreck moves at $150{,}000 \\div 30{,}000 = 5$ m/s. The fast truck goes from $30$ to $5$ and the slow one from $-20$ to $5$: $25$ m/s each.',
        },
      ],
      lines: [
        { say: 'Your turn. Two empty semis of 15,000 kilograms each meet head on and lock together. One is moving at thirty metres per second, and the other at twenty. By how much does the velocity of each truck change? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The total momentum is 450,000 minus 300,000, which is 150,000. Divide by the total mass of 30,000 kilograms, and the wreck moves at five metres per second. The fast truck goes from thirty to five and the slow one from minus twenty to five, so each changes by twenty-five. That is choice C.', show: 'q.answer' },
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
            [{ text: 'the two forces', on: true }, '=', 'equal and opposite, at every instant'],
            ['equal trucks', '→', 'like hitting a wall at 65, not at 130'],
            ['empty pair at 65 mph', '=', '12.6 MJ, gone in 0.1 s'],
            ['loaded', '→', { text: '2.4 times the force and the energy', tone: 'opp', on: true }],
            ['braking', '→', 'smaller jolt for both trucks'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a head-on crash, the two trucks push on each other with equal and opposite forces at every instant, while the force rises and falls.', show: ['step', 'recap.0'] },
        { say: 'Two equal trucks at the same speed each stop as if they hit a solid wall at their own speed.', show: 'recap.1' },
        { say: 'Two empty semis at sixty-five carry about 12.6 million joules, and all of it goes into the wreck in a tenth of a second.', show: 'recap.2' },
        { say: 'Loaded trucks bring 2.4 times the force and the energy.', show: 'recap.3' },
        { say: 'And any braking before the crash makes the jolt smaller for both trucks.', show: 'recap.4' },
      ],
    },
    {
      chapter: 'The fastest man on Earth',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'New Mexico, 1954', md: 'A doctor rode a rocket sled to 632 mph and stopped in 1.4 seconds.' },
        { kind: 'cards', id: 'facts', size: 'md', rows: [['10 December 1954'], ['46 times the pull of gravity'], ['strapped in tight', '→', 'the force spread over the body']] },
      ],
      lines: [
        {
          say: 'One last story. On the tenth of December, nineteen fifty-four, in New Mexico, an air force doctor called John Paul Stapp rode a rocket sled to 632 miles an hour, and then stopped in about 1.4 seconds.',
          caption: 'One last story. On 10 December 1954, in New Mexico, an air force doctor called John Paul Stapp rode a rocket sled to 632 miles an hour, and then stopped in about 1.4 seconds.',
          show: ['end', 'facts.0'],
        },
        { say: 'For a moment he was stopped at about forty-six times the pull of gravity. He came away bruised and hurt, with broken bones, but alive.', show: 'facts.1' },
        { say: 'He had been strapped in tight, so the force was spread over his whole body, and he spent years after that pushing for lap and shoulder belts in cars.', show: 'facts.2' },
        { say: 'The physics of a crash is the same for a sled or a semi: the change in momentum is fixed, so what helps is a longer stop, a slower speed and a belt that spreads the force. So buckle up, and drive safe out there.' },
      ],
    },
  ],
};

export default video;
