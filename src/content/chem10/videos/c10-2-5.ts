import type { AtomsEl, Explainer } from '@/video/script.ts';
import { periodicTable } from '@/video/chem.ts';
import { figure } from '@/video/solids.ts';

// The main groups of periods 1 to 5, with the families coloured.
const table = figure(
  'pt',
  [
    periodicTable({
      upTo: 54,
      highlights: [
        { id: 'alkali', cells: ['Li', 'Na', 'K', 'Rb'], tone: 'opp' },
        { id: 'earth', cells: ['Be', 'Mg', 'Ca', 'Sr'], tone: 'theta' },
        { id: 'halogens', cells: ['F', 'Cl', 'Br', 'I'], tone: 'good' },
        { id: 'noble', cells: ['He', 'Ne', 'Ar', 'Kr', 'Xe'], tone: 'adj' },
        { id: 'h', cells: ['H'], tone: 'hyp' },
      ],
    }),
  ],
  480,
);

// Sodium and magnesium (src/video/atoms.ts): in the clip `lose` sodium loses its one outer
// electron, then magnesium loses its two, one at a time.
const twoAtoms: AtomsEl = {
  kind: 'atoms',
  id: 'at',
  span: [12, 7],
  atoms: [
    { id: 'na', symbol: 'Na', protons: 11, at: [3, 3.5], tone: 'opp', name: 'sodium' },
    { id: 'mg', symbol: 'Mg', protons: 12, at: [8.8, 3.5], tone: 'theta', name: 'magnesium' },
  ],
  clips: {
    lose: {
      phases: [
        { dur: 0.4 },
        { dur: 1.4, give: [{ from: 'na', to: null, n: 1 }] },
        { dur: 1 },
        { dur: 1.4, give: [{ from: 'mg', to: null, n: 1 }] },
        { dur: 1.4, give: [{ from: 'mg', to: null, n: 1 }] },
        { dur: 0.6 },
      ],
    },
  },
  poster: 'lose',
  height: 460,
};

const video: Explainer = {
  id: 'c10-2-5',
  lessonId: 'c10-2-5',
  title: 'Families of Elements, Part 1: The Families',
  style: 'paper',
  thumbnailTitle: 'The Families',
  thumbnail: 'pt',
  summary:
    'Group 1 is the alkali metals, group 2 the alkaline earth metals, groups 3 to 12 the transition metals, group 17 the halogens and group 18 the noble gases; hydrogen is not an alkali metal. The alkaline earth metals are less reactive than group 1 but also more reactive down the group, and the transition metals are hard, dense, high-melting and much less reactive, often forming coloured compounds and acting as catalysts.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Families of elements', md: 'Sodium races across water. Iron sits for days.', question: 'Why are metals so different?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['sodium', '→', 'fizzes', '·', 'iron', '→', 'slow rust']] },
      ],
      lines: [
        { say: 'Drop a small piece of sodium into water, and it fizzes and races across the surface.', show: 'hook' },
        { say: 'A piece of iron sits in water for days before it even begins to rust.', show: 'x' },
        { say: 'Both are metals. So why are they so different?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the families of the periodic table, and meet the alkaline earth metals and the transition metals.' },
      ],
    },
    {
      chapter: 'The families',
      layout: 'split',
      leftWidth: 540,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'the families' }, table],
      right: [
        {
          kind: 'table',
          id: 't',
          head: ['Group', 'Family', 'Outer electrons'],
          rows: [
            ['1', '[[opp:alkali\u00a0metals]]', '1'],
            ['2', '[[theta:alkaline earth metals]]', '2'],
            ['3–12', 'transition\u00a0metals', 'varies'],
            ['17', '[[good:halogens]]', '7'],
            ['18', '[[adj:noble\u00a0gases]]', '8 (helium 2)'],
          ],
        },
      ],
      lines: [
        { say: 'Several groups have family names of their own.', show: ['step', 'pt.table'] },
        { say: 'Group one is the alkali metals, very reactive metals with one outer electron.', show: ['pt.alkali', 't.0'], focus: 't.0' },
        { say: 'Group two is the alkaline earth metals, with two outer electrons.', show: ['pt.earth', 't.1'], focus: 't.1' },
        { say: 'Groups three to twelve are the transition metals, such as iron, copper and zinc, which this table leaves out.', show: 't.2', focus: 't.2' },
        { say: 'Group seventeen is the halogens, reactive non-metals with seven outer electrons.', show: ['pt.halogens', 't.3'], focus: 't.3' },
        { say: 'Group eighteen is the noble gases, very unreactive gases with full outer shells.', show: ['pt.noble', 't.4'], focus: 't.4' },
        { say: 'Hydrogen sits at the top of group one, with one outer electron, but it is a non-metal gas, not an alkali metal.', show: 'pt.h', focus: 'pt.h' },
      ],
    },
    {
      chapter: 'Alkaline earth metals',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'alkaline earth metals' }, twoAtoms],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: [
            '$2$ outer electrons; harder and denser than group 1',
            '**Less reactive** than group 1: they must lose two electrons, not one',
            'More reactive **down** the group: magnesium reacts very slowly with cold water; calcium fizzes steadily',
          ],
        },
      ],
      lines: [
        { say: 'The alkaline earth metals in group two have two outer electrons. They are harder and denser than the group one metals beside them.', show: ['step', 'b.0', 'at', 'at.labels', 'at.arrangement'], focus: 'b.0' },
        { say: 'They are also less reactive, because they must lose two electrons instead of one. Watch sodium lose its one, then magnesium its two.', show: ['b.1', 'at.charges'], play: 'at.lose', focus: 'b.1' },
        { say: 'Like group one, they become more reactive down the group. Magnesium reacts only very slowly with cold water, while calcium, below it, fizzes steadily.', show: 'b.2', focus: 'b.2' },
      ],
    },
    {
      chapter: 'Transition metals',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'transition metals' },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            'Harder, stronger and denser than the alkali metals, with much higher melting points (except mercury, a liquid)',
            'Far less reactive: iron rusts slowly; copper, silver and gold hardly react with water',
            'Often form **coloured compounds**, such as blue copper(II) sulfate',
            'Often useful as **catalysts**, which speed up reactions',
            'Can often form more than one ion: $\\ce{Fe^2+}$ and $\\ce{Fe^3+}$',
          ],
        },
      ],
      lines: [
        { show: 'step', say: 'The transition metals are the metals of everyday life: iron in steel, copper in electrical wires, and gold and silver in jewellery.' },
        { say: 'Compared with the alkali metals, they are harder, stronger and denser, with much higher melting points. Mercury is the exception: it is a liquid.', show: 'b.0', focus: 'b.0' },
        { say: 'They are far less reactive. Iron rusts slowly, and copper, silver and gold hardly react with water at all.', show: 'b.1', focus: 'b.1' },
        {
          say: 'They often form coloured compounds, such as blue copper two sulfate. And they are often useful as catalysts, which speed up reactions: iron is used in making ammonia.',
          caption: 'They often form coloured compounds, such as blue copper(II) sulfate. And they are often useful as catalysts, which speed up reactions: iron is used in making ammonia.',
          show: ['b.2', 'b.3'],
          focus: ['b.2', 'b.3'],
        },
        { say: 'And they can often form more than one ion: iron can form an ion with a charge of two plus, and one with a charge of three plus.', show: 'b.4', focus: 'b.4' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which family of elements is described here: colourless gases that exist as single atoms and hardly ever react, because their outer shells are full?',
          choices: ['The noble gases', 'The halogens', 'The alkali metals', 'The transition metals'],
          answer: 0,
          working: 'These are the noble gases, in group 18. The halogens are reactive, and exist as molecules of two atoms.',
        },
      ],
      lines: [
        { say: 'Your turn. Which family of elements is this: colourless gases that exist as single atoms, and hardly ever react, because their outer shells are full? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, the noble gases, in group eighteen. The halogens are reactive, and exist as molecules of two atoms.', show: 'q.answer' },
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
            ['group 1', '→', 'alkali', '·', 'group 2', '→', 'alkaline earth', '·', '3–12', '→', 'transition'],
            ['group 17', '→', 'halogens', '·', 'group 18', '→', 'noble gases'],
            ['transition metals', '→', 'hard, dense', '·', { text: 'less reactive', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Group one is the alkali metals, group two the alkaline earth metals, and groups three to twelve the transition metals.', show: ['step', 'recap.0'] },
        { say: 'Group seventeen is the halogens, and group eighteen the noble gases.', show: 'recap.1' },
        { say: 'The transition metals are hard, dense and much less reactive, with coloured compounds, and they act as catalysts.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the two metals',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two metals', md: 'They belong to different families.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['sodium', '→', 'group 1', '·', 'iron', '→', { text: 'transition metal', on: true }]] },
      ],
      lines: [
        { say: 'Now back to sodium and iron. Sodium is an alkali metal in group one, the most reactive family of metals.', show: ['end', 'ans.0'] },
        { say: 'Iron is a transition metal: hard, dense and much less reactive, which is why it is useful for building, and why it rusts so slowly. In part two, you will meet the alkali metals up close. See you there!' },
      ],
    },
  ],
};

export default video;
