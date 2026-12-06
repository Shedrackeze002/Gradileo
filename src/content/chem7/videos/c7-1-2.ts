import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts). A helium atom has about a seventh of
// the mass of an average air particle (`mass`), so at the same temperature it moves faster.

/** Air and helium under pistons: both are particles that fill their box and push back. */
const gases: ParticlesEl = {
  kind: 'particles',
  id: 'g',
  boxes: [
    { id: 'a', state: 'gas', kinds: [{ n: 18, tone: 'adj', name: 'air' }], height: 8, piston: true, label: 'air' },
    { id: 'h', state: 'gas', kinds: [{ n: 18, mass: 0.15, size: 0.7, tone: 'theta', name: 'helium' }], height: 8, piston: true, label: 'helium' },
  ],
  clips: { push: { phases: [{ dur: 5, lid: { a: 0.5, h: 0.5 } }, { dur: 3 }] } },
  height: 430,
};

const video: Explainer = {
  id: 'c7-1-2',
  lessonId: 'c7-1-2',
  title: 'What Is Matter?',
  style: 'paper',
  thumbnail: 'def',
  summary:
    'Matter is anything that has mass and takes up space: solids, liquids and gases, including air. Light, sound and heat are forms of energy, not matter. A property is something we can observe or measure about a substance; qualitative properties are described in words and quantitative properties are numbers, and properties help us identify and choose substances.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'What counts as matter?', md: 'A stone, a balloon full of air, the light from a lamp.', question: 'Which of them are matter?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['stone', '·', 'air', '·', 'light']] },
      ],
      lines: [
        { say: 'Chemistry is the study of matter.', show: 'hook' },
        { say: 'A stone is clearly matter. But what about the air inside a balloon, or the light from a lamp?', show: 'x' },
        { say: 'Only some of them pass the scientist’s test. So which of them are matter?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the test for matter, and how scientists describe a substance by its properties.' },
      ],
    },
    {
      chapter: 'The test for matter',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the test for matter' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Matter', md: 'Anything that has **mass** and takes up space (has **volume**).' },
        { kind: 'bullets', id: 'ex', items: ['Matter: a brick, water, the air in a tyre, steam.', 'Not matter: light, sound, heat, electricity. These are forms of **energy**.'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Light in weight is still matter', md: 'Helium makes a balloon float, but a full balloon has **more** mass than an empty one.' },
      ],
      lines: [
        { say: 'Matter is anything that has mass and takes up space. Mass is the amount of matter in an object, and volume is the space it takes up.', show: ['step', 'def'] },
        { say: 'Solids, liquids and gases are all matter. Gases are easy to forget because most are invisible, but a blown-up balloon has a little more mass than an empty one, because the air inside has mass.', show: 'ex.0' },
        { say: 'Light, sound, heat and electricity are not matter. They are forms of energy. They have no mass, and they take up no space.', show: 'ex.1' },
        { say: 'Be careful with gases that are very light. Helium is so light that it lifts a balloon, but it still has mass, so it is still matter.', show: 'oops' },
      ],
    },
    {
      chapter: 'Gases, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'gases, up close' }, gases],
      lines: [
        { say: 'Let’s look inside two gases. Each box holds particles that are far apart and fly in every direction: air on the left, and helium on the right.', show: ['step', 'g', 'g.labels'] },
        { say: 'Every one of those particles has a little mass, so a box of gas has mass too. Helium’s particles are the lightest of all, which is why they dash about faster, but they are still particles, so helium is still matter.', show: 'g.hits' },
        { say: 'A gas takes up space as well. Let’s push a piston into each box. The particles crowd together and hit the walls more often, so they push back. The piston cannot squash them away to nothing.', play: 'g.push' },
      ],
    },
    {
      chapter: 'Properties',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'properties' },
        { kind: 'callout', id: 'prop', tone: 'definition', title: 'Property', md: 'Something about a substance that we can **observe** or **measure**.' },
        {
          kind: 'table',
          id: 't',
          head: ['Kind', 'Described by', 'Example'],
          rows: [
            ['qualitative', 'words', 'a shiny grey metal'],
            ['quantitative', 'a number', 'it melts at 327 °C'],
          ],
        },
        { kind: 'bullets', id: 'words', items: ['**Malleable**: can be hammered into shape. **Brittle**: shatters.', '**Conductor**: lets heat or electricity through. **Soluble**: dissolves.'] },
      ],
      lines: [
        { say: 'Every substance has its own set of properties. A property is something about a substance that we can observe or measure.', show: ['step', 'prop'] },
        { say: 'A qualitative property is described in words, such as a shiny grey metal. A quantitative property is measured as a number, such as a melting point.', show: 't', focus: 't' },
        { say: 'You will use some property words often. Malleable means it can be hammered into a new shape, like aluminium foil, and brittle means it shatters, like glass.', show: 'words.0' },
        { say: 'A conductor lets heat or electricity pass through, like copper, and a soluble substance dissolves in water, like sugar.', show: 'words.1' },
      ],
    },
    {
      chapter: 'Using properties as clues',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'using properties as clues' },
        { kind: 'text', id: 'puz', md: 'A shiny grey solid **conducts electricity** and is **pulled by a magnet**. Is it copper, iron or sulfur?' },
        { kind: 'bullets', id: 'steps', items: ['Sulfur is yellow and does not conduct: ruled out.', 'Copper conducts, but it is not magnetic: ruled out.', 'So it is **iron**.'] },
      ],
      lines: [
        { say: 'Properties work like clues. Here is a shiny grey solid that conducts electricity and is pulled by a magnet. Is it copper, iron or sulfur?', show: ['step', 'puz'] },
        { say: 'Test one property at a time and rule out what does not fit. Sulfur is a yellow non-metal that does not conduct, so it is out.', show: 'steps.0' },
        { say: 'Copper conducts, but it is reddish-brown and not magnetic, so it is out as well.', show: 'steps.1' },
        { say: 'Only iron fits every clue.', show: 'steps.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which of these is NOT matter?',
          choices: ['The steam from a kettle', 'The air inside a football', 'The helium in a party balloon', 'The sound of a bell'],
          answer: 3,
          working: 'Sound is energy carried by vibrations; it has no mass. Steam, air and helium all have mass and take up space.',
        },
      ],
      lines: [
        { say: 'Your turn. Which of these is not matter? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, the sound of a bell. Sound is a form of energy, with no mass. Steam, air and helium are all gases, and gases are matter.', show: 'q.answer' },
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
            ['matter', '=', 'mass', '+', 'takes up space'],
            ['light, sound, heat', '→', 'energy, not matter'],
            ['property', '→', 'observe or measure'],
            ['properties', '→', 'identify', '·', 'choose'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Matter is anything that has mass and takes up space, and that includes gases such as air.', show: ['step', 'recap.0'] },
        { say: 'Light, sound, heat and electricity are forms of energy, not matter.', show: 'recap.1' },
        { say: 'A property is something we can observe or measure, described in words or as a number.', show: 'recap.2' },
        { say: 'And properties help us identify a substance, and choose the right one for a job.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the balloon',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the balloon', md: 'Air has mass and takes up space.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['stone', '✓', '·', 'air', '✓', '·', { text: 'light ✗', on: true }]] },
      ],
      lines: [
        { say: 'Now back to our three things. The stone has mass and takes up space, so it is matter.', show: ['end', 'ans.0'] },
        { say: 'The air in the balloon is matter too. It fills the balloon, and a full balloon weighs a tiny bit more than an empty one.' },
        { say: 'The light from the lamp has no mass and fills no space, so it is a form of energy, not matter. Next, you will measure mass and volume.' },
      ],
    },
  ],
};

export default video;
