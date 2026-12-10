import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts). A sieve or filter holds back
// particles bigger than its holes and lets smaller ones through; a magnet pulls only the iron.

const SAND = { heavy: 2, tone: 'opp', name: 'sand' } as const;

/** Gravel and sand on a sieve, shaken through. */
const sieve: ParticlesEl = {
  kind: 'particles',
  id: 'sv',
  boxes: [{ id: 'a', state: 'liquid', width: 12, height: 12, temp: 0.2, filter: { at: 0.5, holes: 1.2 }, cross: 0.3, kinds: [{ n: 8, size: 1.8, bond: 0.3, heavy: 2, tone: 'brand', name: 'gravel' }, { n: 30, size: 0.8, bond: 0.3, ...SAND }], label: 'gravel and sand on a sieve' }],
  clips: { go: { phases: [{ dur: 1, release: ['a'] }, { dur: 8 }] } },
  height: 380,
};

/** Iron filings and sand, with a magnet held over them. */
const magnet: ParticlesEl = {
  kind: 'particles',
  id: 'mg',
  boxes: [{ id: 'a', state: 'liquid', width: 12, height: 9, temp: 0.15, cross: 0.3, kinds: [{ n: 10, bond: 0.4, heavy: 2, magnetic: true, tone: 'hyp', name: 'iron' }, { n: 26, bond: 0.4, ...SAND }], label: 'iron filings and sand' }],
  clips: { go: { phases: [{ dur: 2, magnet: { a: 1 } }, { dur: 7 }] } },
  height: 330,
};

/** Sand in water on filter paper, then let through. */
const filter: ParticlesEl = {
  kind: 'particles',
  id: 'f',
  boxes: [{ id: 'a', state: 'liquid', width: 12, height: 12, temp: 0.5, filter: { at: 0.5, holes: 1.3 }, cross: 0.3, kinds: [{ n: 10, size: 1.6, heavy: 3, tone: 'opp', name: 'sand' }, { n: 30, size: 0.8, heavy: 2, tone: 'adj', name: 'water' }], label: 'sand and water on filter paper' }],
  clips: { pour: { phases: [{ dur: 1, release: ['a'] }, { dur: 9 }] } },
  height: 460,
};

/** Salt water on filter paper: the salt goes straight through with the water. */
const salty: ParticlesEl = {
  kind: 'particles',
  id: 's',
  boxes: [{ id: 'a', state: 'liquid', width: 12, height: 12, temp: 0.5, filter: { at: 0.5, holes: 1.3 }, cross: 1.8, kinds: [{ n: 8, size: 0.8, bond: 1.2, heavy: 2, tone: 'theta', name: 'salt' }, { n: 32, size: 0.8, heavy: 2, tone: 'adj', name: 'water' }], label: 'salt water on filter paper' }],
  clips: { pour: { phases: [{ dur: 1, release: ['a'] }, { dur: 9 }] } },
  height: 460,
};

const video: Explainer = {
  id: 'c7-4-1',
  lessonId: 'c7-4-1',
  title: 'Sieving, Magnets and Filtering',
  style: 'paper',
  thumbnail: 'f',
  summary:
    'We separate a mixture using a property that is different for its parts. Sieving uses size, and a magnet pulls out iron, steel, nickel and cobalt. Filtration separates an insoluble solid from a liquid: the filtrate passes through the filter paper and the residue stays on it. Dissolved solids pass straight through, so filtration cannot separate a solution.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Separating mixtures', md: 'Sand, iron filings and salt, all mixed together.', question: 'How could we get each one back?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['sand', '+', 'iron filings', '+', 'salt']] },
      ],
      lines: [
        { say: 'A recycling plant gets lorries full of mixed rubbish, and a gold prospector shakes a pan of river gravel. Both are separating mixtures.', show: 'hook' },
        { say: 'Suppose someone tips sand, iron filings and salt together into one jar.', show: 'x' },
        { say: 'They are not chemically joined, so they can be pulled apart. So how could we get each one back?', show: 'hook.question' },
        { say: 'By the end of this video, you will know how to separate mixtures by sieving, with a magnet, and by filtration.' },
      ],
    },
    {
      chapter: 'Sieving',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'sieving' }, sieve],
      lines: [
        { say: 'Sieving uses the size of the pieces. Here are large purple pieces of gravel mixed with small orange grains of sand, sitting on a sieve.', show: ['step', 'sv', 'sv.labels'] },
        { say: 'Let’s shake it. The small grains of sand fall through the holes, and the large pieces of gravel are caught, so a sieve separates gravel from sand.', play: 'sv.go', focus: 'sv.a' },
        { say: 'And large pieces that are easy to tell apart, like red and green marbles, can simply be picked out by hand.' },
      ],
    },
    {
      chapter: 'Magnets',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'magnets' }, magnet, { kind: 'callout', id: 'mag', tone: 'key', title: 'Only a few metals are magnetic', md: 'Iron, steel, nickel and cobalt. **Not** copper, aluminium or gold.' }],
      lines: [
        { say: 'A magnet uses whether a substance is magnetic. Here are iron filings, in pink, mixed with sand.', show: ['step', 'mg', 'mg.labels'] },
        { say: 'Hold a magnet over them. The iron is pulled up out of the sand, and the sand is left behind.', play: 'mg.go', focus: 'mg.a' },
        { say: 'Only a few metals are magnetic: iron, steel, nickel and cobalt. Copper, aluminium and gold are not, so a magnet cannot separate copper from sand.', show: 'mag' },
      ],
    },
    {
      chapter: 'Filtration',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'filtration' }, filter],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Filtration', md: 'Separates an **insoluble** solid from a liquid, by pouring the mixture through filter paper in a funnel.' },
        { kind: 'bullets', id: 'words', items: ['**Filtrate**: the liquid that passes through.', '**Residue**: the solid left on the paper.', '**Decanting**: pouring off the clear liquid first.'] },
      ],
      lines: [
        { say: 'Sand and water cannot be sieved apart, because both slip through the holes of a kitchen sieve. Filter paper has holes far too small to see. Here is sand in water, on a filter paper.', show: ['step', 'f', 'f.labels', 'def'] },
        { say: 'Let’s let it through. Water particles are tiny and pass through the paper. The liquid that comes through is called the filtrate.', play: 'f.pour', show: 'words.0' },
        { say: 'The much larger sand grains are caught. The solid left on the paper is called the residue.', show: 'words.1', focus: 'f.a' },
        { say: 'If the solid settles quickly, much of the clear liquid can be poured off first. This is decanting, and it makes filtering faster.', show: 'words.2' },
      ],
    },
    {
      chapter: 'What a filter cannot do',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'what a filter cannot do' }, salty],
      right: [
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'A filter cannot catch dissolved solids', md: 'Salt water poured through filter paper comes out **just as salty**.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['50\\ \\text{g} - 32\\ \\text{g} = 18\\ \\text{g salt}'] },
      ],
      lines: [
        { say: 'Now salt water, on the same filter paper. The yellow particles are salt, dissolved in the water.', show: ['step', 's', 's.labels'] },
        { say: 'Watch. The dissolved salt particles are as small as water particles, so they pass straight through with the water. Salt water comes out just as salty. Filtration only removes solids that have not dissolved.', play: 's.pour', show: 'oops' },
        { say: 'We can use this. Fifty grams of salt and sand is stirred into water and filtered. The salt dissolves and passes through, and the dried residue, the sand, has a mass of thirty-two grams.', show: 'm', focus: 'm' },
        { say: 'So the mixture held fifty minus thirty-two, which is eighteen grams of salt.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which mixture can be separated by filtration?',
          choices: ['Sugar dissolved in water', 'Chalk powder stirred into water', 'Salt dissolved in water', 'Iron filings mixed with sulfur'],
          answer: 1,
          working: 'Chalk is insoluble, so the filter paper catches it. Dissolved sugar and salt pass through, and iron and sulfur are both dry solids, best separated with a magnet.',
        },
      ],
      lines: [
        { say: 'Your turn. Which mixture can be separated by filtration? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Chalk does not dissolve, so the filter paper catches it. Dissolved sugar and salt pass straight through, and iron is best pulled out with a magnet.', show: 'q.answer' },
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
            ['a different property', '→', 'separate'],
            ['sieve', '→', 'size', '·', 'magnet', '→', 'iron, steel, nickel, cobalt'],
            ['filter', '→', 'filtrate through', '·', 'residue stays'],
            ['dissolved solids', '→', { text: 'pass through', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. We separate a mixture using a property that is different for its parts.', show: ['step', 'recap.0'] },
        { say: 'Sieving uses size, and a magnet pulls out iron, steel, nickel and cobalt.', show: 'recap.1' },
        { say: 'Filtration separates an insoluble solid from a liquid. The filtrate passes through, and the residue stays on the paper.', show: 'recap.2' },
        { say: 'But dissolved solids pass straight through.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the jar',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the jar', md: 'One property at a time.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['magnet', '→', 'iron'], ['add water, filter', '→', 'sand stays'], ['salt water', '→', { text: 'still mixed', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the jar. First, a magnet pulls out the iron filings.', show: ['end', 'ans.0'] },
        { say: 'Then we add water, which dissolves the salt, and filter it. The sand stays on the paper as the residue.', show: 'ans.1' },
        { say: 'But the salt passes straight through the filter in the salt water, and to get it out we will need heat. Next, you will use heat to separate solutions.', show: 'ans.2' },
      ],
    },
  ],
};

export default video;
