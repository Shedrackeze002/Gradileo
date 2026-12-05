import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts). Both bars get the same push, their
// top rows to the right and their bottom rows to the left. In pure copper the rows slide over one
// another; in brass the bigger zinc atoms sit fixed among the rows and jam them, so it hardly gives.

/** A metal's atoms: held in rows, but able to slide. */
const METAL = { bond: 3, tone: 'opp' } as const;

const layers: ParticlesEl = {
  kind: 'particles',
  id: 'sl',
  boxes: [
    { id: 'cu', state: 'solid', width: 20, height: 6, cols: 12, bare: true, kinds: [{ n: 48, ...METAL, name: 'copper' }], label: 'pure copper' },
    {
      id: 'br',
      state: 'solid',
      width: 20,
      height: 6,
      cols: 12,
      bare: true,
      pin: [1],
      kinds: [{ n: 36, ...METAL, name: 'copper' }, { n: 12, bond: 3, size: 1.35, tone: 'adj', name: 'zinc' }],
      label: 'brass, an alloy',
    },
  ],
  clips: { push: { phases: [{ dur: 4, push: { cu: 0.7, br: 0.7 } }, { dur: 1.5, push: { cu: 0, br: 0 } }] } },
  key: true,
  height: 360,
};


const video: Explainer = {
  id: 'c8-4-3',
  lessonId: 'c8-4-3',
  title: 'Metals and Alloys',
  style: 'paper',
  thumbnail: 'alloys',
  summary:
    'Metals are chosen for their properties: copper conducts, aluminium is light, steel is strong, and titanium and gold do not react. An alloy is a metal mixed with other elements, such as steel, brass and bronze. Different-sized atoms stop the layers sliding, so alloys are usually harder than pure metals. 18-carat gold is 18 ÷ 24 = 75% gold.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Metals and alloys', md: 'A pure gold ring bends easily.', question: 'Why do jewellers mix other metals into gold?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['pure gold', '→', 'soft', '→', 'bends']] },
      ],
      lines: [
        { say: 'Copper pipes carry water, aluminium cans hold drinks, and steel beams hold up skyscrapers. Each metal is chosen for its properties.', show: 'hook' },
        { say: 'Pure gold is beautiful, but it is so soft that a pure gold ring bends and scratches easily.', show: 'x' },
        { say: 'So jewellers mix other metals into it. Why does that help?', show: 'hook.question' },
        { say: 'By the end of this video, you will see how metals are chosen, and why alloys are so useful.' },
      ],
    },
    {
      chapter: 'Choosing a metal',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'choosing a metal' },
        {
          kind: 'table',
          id: 'uses',
          head: ['Metal', 'Use', 'Why'],
          rows: [
            ['copper', 'wiring, water pipes', 'conducts; easy to bend'],
            ['aluminium', 'drink cans, power cables', 'low density; resists corrosion'],
            ['steel', 'bridges, cars', 'very strong and cheap'],
            ['titanium', 'hip joints', 'strong, light, does not react'],
          ],
        },
      ],
      lines: [
        { say: 'Engineers choose a metal by asking which properties a job needs.', show: ['step', 'uses'] },
        { say: 'Copper conducts electricity and is easy to bend, so it is used for wiring and water pipes.', show: 'uses.0', focus: 'uses.0' },
        { say: 'Aluminium has a low density and resists corrosion. Copper conducts better, but overhead power cables are aluminium, because a long cable is much lighter and needs fewer pylons.', show: 'uses.1', focus: 'uses.1' },
        { say: 'Steel is very strong and cheap, so it is used for bridges. And titanium is strong, light and does not react with the body, so it is used for hip joints.', show: ['uses.2', 'uses.3'], focus: 'uses.2' },
      ],
    },
    {
      chapter: 'Alloys',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'alloys' },
        {
          kind: 'table',
          id: 'alloys',
          head: ['Alloy', 'Made of'],
          rows: [
            ['steel', 'iron and a little carbon'],
            ['stainless steel', 'iron, chromium and nickel'],
            ['brass', 'copper and zinc'],
          ],
        },
        { kind: 'math', id: 'carat', size: 'md', lines: ['\\dfrac{18}{24} \\times 100 = 75\\%'] },
      ],
      lines: [
        { say: 'An alloy is a mixture of a metal with one or more other elements. Steel is iron with a little carbon, and brass is copper and zinc.', show: ['step', 'alloys'] },
        { say: 'Pure gold is too soft for everyday jewellery, so it is alloyed with copper or silver. Pure gold is twenty-four carat, and eighteen carat gold has eighteen parts of gold in every twenty-four. That is seventy-five percent gold.', show: 'carat' },
      ],
    },
    {
      chapter: 'Layers, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'layers, up close' }, layers],
      lines: [
        { say: 'Why are alloys harder? Let’s look up close. In pure copper, the atoms are all the same size, and they sit in neat layers. In brass, bigger zinc atoms sit among the copper.', show: ['step', 'sl', 'sl.labels', 'sl.key'] },
        { say: 'Now push both the same way, the top one way and the bottom the other. In pure copper, the layers slide over one another easily, so the metal is soft and bends.', play: 'sl.push', focus: 'sl.cu' },
        { say: 'In brass, the bigger zinc atoms disrupt the layers, so they cannot slide. That is why alloys are usually harder than pure metals.', focus: 'sl.br' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Why is an alloy usually harder than the pure metal?',
          choices: ['atoms of a different size stop the layers sliding', 'the atoms in an alloy are all the same size', 'alloys contain no metal atoms', 'alloys are always heavier'],
          answer: 0,
          working: 'In a pure metal, same-sized atoms form layers that slide easily. Different-sized atoms in an alloy disrupt the layers.',
        },
      ],
      lines: [
        { say: 'Your turn. Why is an alloy usually harder than the pure metal? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. Atoms of a different size disrupt the neat layers of metal atoms, so the layers cannot slide over one another as easily.', show: 'q.answer' },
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
            ['copper conducts', '·', 'aluminium is light', '·', 'steel is strong'],
            ['alloy', '→', 'metal + other elements'],
            ['different-sized atoms', '→', { text: 'layers cannot slide', on: true }],
            ['24 carat', '=', 'pure gold'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Metals are chosen for their properties: copper conducts, aluminium is light, and steel is strong.', show: ['step', 'recap.0'] },
        { say: 'An alloy is a metal mixed with other elements, like steel, brass and bronze.', show: 'recap.1' },
        { say: 'Different-sized atoms stop the layers sliding, so alloys are usually harder.', show: 'recap.2' },
        { say: 'And gold’s purity is measured in carats, where twenty-four carat is pure.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the ring',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the ring', md: 'Other atoms stop the gold’s layers sliding.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['18 carat', '=', '18 parts gold in 24', '→', { text: 'harder', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the ring. In pure gold, all the atoms are the same size, so the layers slide over each other easily, and the ring bends.', show: ['end', 'ans.0'] },
        { say: 'Mix in copper or silver, and the different-sized atoms jam the layers. An eighteen carat ring is eighteen parts gold in twenty-four, and it is much harder. Next, you will meet the materials that are not metals.' },
      ],
    },
  ],
};

export default video;
