import type { Explainer, WorldCam, WorldEl, WorldShot, WorldTruck } from '@/video/script.ts';
import { MODELS } from '@/video/world/models.ts';

// Lesson 1.3, part 4, made for the same viewer as p30-1-3-c, a truck driver who asked for two
// EMPTY semis meeting head on at 65 mph each (a reply on the exam question video about a truck
// hitting a car, December 2026). It is a general physics model with round numbers, not a
// reconstruction of any real crash, and the video says so at the start and the end.
//
// The crash is shown in a realistic 3D world (src/video/world/), with the physics worked out from
// the forces (src/video/world/crash.ts). Each empty rig is taken as 15,000 kg (about 33,000 lb) at
// 29 m/s (65 mph). The force between the trucks rises from zero to a peak and falls back while the
// cabs press 2.9 m into each other, so at a closing speed of 58 m/s the crash lasts 0.1 s, the
// average force on each truck is 4,350,000 N and the peak 8,700,000 N. Equal masses give equal
// changes in velocity, a total momentum of zero leaves the wreck at rest, and all 12.6 MJ of
// kinetic energy goes into the wreckage.

const V = 29;
const EMPTY = 15000;
const LOADED = 36000;
const SQUEEZE = 2.9;
/** Slow motion: one second of the crash takes 25 seconds of video. */
const SLOW = 1 / 25;
/** The near lane of the road (the world's lanes are at z = -1.8 and z = +1.8). */
const Z = -1.8;

const truck = (id: string, v: number, over: Partial<WorldTruck> = {}): WorldTruck => ({
  id,
  label: `Truck ${id}`,
  mass: EMPTY,
  v,
  model: id === 'A' ? 'classic' : 'modern',
  tone: id === 'A' ? 'adj' : 'opp',
  trailer: 'EMPTY · 15,000 kg',
  ...over,
});
const cam = (at: WorldCam['at'], look: WorldCam['look'], fov = 32): WorldCam => ({ at, look, fov });

/** Side on to the point where the trucks meet, close enough to see the fronts crush. */
const SIDE = cam([0, 3.6, 21], [0, 2.6, Z], 30);
const SIDE_IN = cam([0.5, 3.4, 18], [0, 2.5, Z], 30);
/** High and wide, with room under the trucks for the bars. */
const HIGH = cam([-4, 11, 36], [0, -1.2, Z], 34);

/** The crash from 20 ms before the bumpers touch (start a clip there): slow motion through it, then real time as the wreck settles. */
const crashShots = (camA: WorldCam, camB: WorldCam): WorldShot[] => [
  { dur: 0.5, speed: SLOW, cam: camA, camTo: camA },
  { dur: 3, speed: SLOW, cam: camA, camTo: camB },
  { dur: 1.2, speed: SLOW, speedTo: 1, cam: camB },
  { dur: 1.5, cam: camB },
];
/** Real time for `real` seconds, then half a second slowing into slow motion, reaching 20 ms before contact. */
const RAMP = 0.5;
const runUp = (real: number) => -0.02 - real - (RAMP * (1 + SLOW)) / 2;
const intoSlow = (real: number, c: WorldCam, c2: WorldCam = c): WorldShot[] => [
  { dur: real, cam: c, camTo: c2 },
  { dur: RAMP, speedTo: SLOW, cam: c2 },
];

/** The two empty semis on one road, with every clip a scene can need. */
function crash(height: number, extra: Partial<WorldEl> = {}): WorldEl {
  return {
    kind: 'world',
    id: 'sim',
    scene: 'semis',
    trucks: [truck('A', V), truck('B', -V)],
    squeeze: SQUEEZE,
    height,
    momentumMax: 500000,
    energyMax: 7000000,
    clips: {
      // Following truck A down the road, with truck B coming the other way.
      come: { from: -5.5, phases: [{ dur: 4.2, follow: 'A', cam: cam([-34, 8, 10], [50, 0.5, Z], 26), camTo: cam([-28, 6.5, 9], [50, 1, Z], 26) }] },
      // At full speed up to the crash, then held still at the moment of contact.
      meet: { from: -1.2, phases: [{ dur: 1.2, cam: SIDE }, { dur: 1, speed: 0, cam: SIDE }] },
      // From the touch, through the rising half in slow motion, then held at the peak.
      pair: { from: -0.02, phases: [{ dur: 0.5, speed: SLOW, cam: SIDE }, { dur: 1.25, speed: SLOW, cam: SIDE, camTo: SIDE_IN }, { dur: 1.6, speed: 0, cam: SIDE_IN, camTo: cam([7, 6.5, 15], [0, 2.8, Z], 30) }] },
      all: { from: -0.02, phases: crashShots(SIDE, SIDE_IN) },
      // From above, before and through the crash, with room for the bars.
      high: { from: -2.6, phases: [{ dur: 2.2, cam: HIGH }, { dur: 0.6, speed: 0, cam: HIGH }] },
      hit: { from: runUp(0.8), phases: [...intoSlow(0.8, HIGH), ...crashShots(HIGH, HIGH)] },
    },
    poster: ['meet', 0],
    thumb: ['pair', 2.9],
    ...extra,
  };
}

/** The gap of 290 m that two trucks at 65 mph each close in five seconds, seen from high above. */
const far: WorldEl = {
  ...crash(330),
  id: 'far',
  clips: { close: { from: -5, phases: [{ dur: 5, follow: 'A', cam: cam([-34, 10, 11], [70, 0, Z], 30), camTo: cam([-30, 9, 13], [40, 0.5, Z], 32) }, { dur: 1, speed: 0, follow: 'A', cam: cam([-30, 9, 13], [40, 0.5, Z], 32) }] } },
  poster: ['close', 0],
};

/** Truck A brakes at 4 m/s² for the last two seconds (29 to 21 m/s); truck B does not. */
const BRAKE = 4;
const braking: WorldEl = {
  kind: 'world',
  id: 'sim',
  scene: 'semis',
  trucks: [truck('A', V, { label: 'Truck A', trailer: 'BRAKING', brake: { decel: BRAKE, seconds: 2 } }), truck('B', -V, { trailer: 'NOT BRAKING' })],
  squeeze: 2.5,
  height: 400,
  clips: {
    go: {
      from: runUp(2.6),
      phases: [
        { dur: 2.6, cam: cam([-40, 9, 46], [-24, 0.5, Z], 36), camTo: cam([-14, 6, 34], [-4, 1, Z], 34) },
        { dur: RAMP, speedTo: SLOW, cam: cam([-14, 6, 34], [-4, 1, Z], 34), camTo: cam([-6, 4.5, 26], [0, 2, Z], 32) },
        { dur: 3.5, speed: SLOW, cam: cam([-6, 4.5, 26], [0, 2, Z], 32) },
        { dur: 1, speed: SLOW, speedTo: 1, cam: cam([-6, 4.5, 26], [0, 2, Z], 32) },
        { dur: 2, cam: cam([-6, 4.5, 26], [0, 2, Z], 32), camTo: cam([-8, 5, 28], [-2, 1.6, Z], 32) },
      ],
    },
  },
  poster: ['go', 0],
};

/** High over the near side of the road, to see both lanes. */
const TWO = cam([8, 22, 24], [0, 1, 0], 36);
const TWO_IN = cam([6, 20, 21], [0, 1.5, 0], 36);

/** Two empty trucks in the near lane and two loaded ones in the far lane, meeting at the same moment. */
const both: WorldEl = {
  kind: 'world',
  id: 'sim',
  scene: 'semis',
  trucks: [
    truck('A', V, { id: 'lA', label: 'Loaded', mass: LOADED, trailer: 'LOADED · 36,000 kg', tone: 'good' }),
    truck('B', -V, { id: 'lB', label: 'Loaded', mass: LOADED, trailer: 'LOADED · 36,000 kg', tone: 'theta' }),
    truck('A', V, { id: 'eA', label: 'Empty', lane: 1, trailer: 'EMPTY · 15,000 kg' }),
    truck('B', -V, { id: 'eB', label: 'Empty', lane: 1, trailer: 'EMPTY · 15,000 kg' }),
  ],
  squeeze: SQUEEZE,
  height: 500,
  clips: {
    pair: { from: runUp(0.6), phases: [...intoSlow(0.6, TWO), { dur: 0.5, speed: SLOW, cam: TWO }, { dur: 1.25, speed: SLOW, cam: TWO }, { dur: 1.6, speed: 0, cam: TWO, camTo: TWO_IN }] },
    all: { from: -0.02, phases: crashShots(TWO, TWO_IN) },
  },
  poster: ['pair', 0],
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
  credits: [MODELS.classic.credit, MODELS.modern.credit],
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Semi against semi', md: 'Two empty semis meet head on at 65 mph.', question: 'What happens to each truck?' },
        crash(250),
        { kind: 'cards', id: 'note', size: 'md', rows: [[{ text: 'General physics, not a reconstruction of any real crash' }]] },
      ],
      lines: [
        { say: 'A truck driver who watches this channel asked us for a video of two empty semis meeting head on, each one going sixty-five miles an hour. So that is what we will build, with real physics.', show: 'hook' },
        { say: 'Each rig, tractor and empty trailer together, has a mass of about 15,000 kilograms, which is about thirty-three thousand pounds. Sixty-five miles an hour is about twenty-nine metres per second.', show: ['sim', 'sim.velocity'], play: 'sim.come', playDelay: 1 },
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
        { say: 'Here the two trucks start 290 metres apart, about three football fields. Watch the clock, which counts down to the moment they meet.', show: ['far.clock', 'gap.1'], play: 'far.close', playDelay: 3.5 },
        { say: 'Five seconds, and the whole gap is gone. A driver who spots the other truck late may have only a second or two to do anything at all.' },
      ],
    },
    {
      chapter: 'The forces',
      layout: 'center',
      main: [
        { kind: 'step', id: 'step', n: 2, label: 'the forces' },
        crash(400),
        { kind: 'math', id: 'm', size: 'md', lines: ['F_{\\text{A on B}} = -F_{\\text{B on A}} \\quad \\text{at every instant}'] },
      ],
      lines: [
        { say: 'Here are the trucks at the moment their bumpers touch. At that instant, neither one is pushing yet.', show: ['step', 'sim', 'sim.velocity', 'sim.forces'], play: 'sim.meet', playDelay: 0.5 },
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
        crash(470),
      ],
      lines: [
        { say: 'Now the whole crash, from the instant the bumpers touch, slowed down twenty-five times. The graph in the corner draws the force on truck B as it acts, in milliseconds.', show: ['step', 'sim', 'sim.velocity', 'sim.forces', 'sim.graph', 'sim.clock'] },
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
        crash(400),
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
        { say: 'Momentum is mass times velocity, and the bars show it. Truck A has 15,000 times twenty-nine, which is 435,000 kilogram metres per second. Truck B has just as much the other way.', show: ['step', 'sim', 'sim.velocity', 'sim.bars'], play: 'sim.high', playDelay: 4 },
        { say: 'So the total is zero. The forces in a crash are inside the pair of trucks, so the total momentum does not change, and it is still zero afterwards.', show: 'sim.total', play: 'sim.hit', playDelay: 4 },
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
        crash(440),
        { kind: 'math', id: 'ke', size: 'md', lines: ['E_k = \\tfrac{1}{2} m v^2 = \\tfrac{1}{2} \\times 15{,}000 \\times 29^2 \\approx 6.3\\ \\text{MJ each}'] },
      ],
      lines: [
        { say: 'Momentum tells us how the trucks move. Energy tells us how much damage there is to do. Kinetic energy is a half times mass times velocity squared.', show: ['step', 'sim', 'sim.energy', 'ke'] },
        { say: 'Each truck carries about 6.3 million joules, so the pair carries about 12.6 million. Watch the bars as they hit.', show: 'sim.total', play: 'sim.hit', playDelay: 2.5 },
        { say: 'Every joule of it is gone, because the wreck ends at rest. It goes into crushing steel, tearing metal, heat and sound, all in a tenth of a second.', focus: 'sim.total' },
        { say: 'Because the speed is squared, sixty-five miles an hour carries more than three and a half times the energy of thirty-four miles an hour. Dropping each truck off a building fourteen storeys high would give it the same energy.' },
      ],
    },
    {
      chapter: 'Empty against loaded',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 7, label: 'empty against loaded' }, both],
      lines: [
        { say: 'Now put two empty trucks in one lane and two loaded trucks, of 36,000 kilograms each, in the other, all at sixty-five, and let the fronts crush the same distance.', show: ['step', 'sim', 'sim.labels', 'sim.forces'], play: 'sim.pair', playDelay: 4 },
        { say: 'Look at the forces at the peak. The loaded trucks push on each other far harder, 2.4 times as hard, because there is 2.4 times the momentum to stop in the same time.' },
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
        { say: 'What if one driver gets on the brakes? Say truck A brakes hard for the last two seconds, slowing at four metres per second squared, while truck B keeps coming at twenty-nine.', show: ['step', 'sim', 'sim.velocity', 'sim.forces'], play: 'sim.go', playDelay: 4.5 },
        { say: 'Truck A hits at twenty-one metres per second instead of twenty-nine. Because energy goes with the speed squared, that takes away almost half of its kinetic energy.', show: 'brk.0' },
        { say: 'The wreck now moves off at four metres per second, in the direction truck B was going, before it skids to a stop. With equal masses, the two trucks still share the change in velocity equally: twenty-five metres per second each instead of twenty-nine.', show: 'brk.1' },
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
