import type { AtomsEl, Explainer } from '@/video/script.ts';
import { barGraph } from '@/video/charts.ts';
import { figure } from '@/video/solids.ts';
import { alkaliInWater } from './lib/c10-particles.ts';

// The melting points of the alkali metals, in degrees Celsius.
const melting = figure('mp', [{ points: { pad: [-1.6, 0] }, items: [] }, barGraph({ categories: ['Li', 'Na', 'K', 'Rb', 'Cs'], values: [181, 98, 63, 39, 28], max: 200, step: 50, tone: 'opp', titles: { y: 'melting point (°C)' } })], 500);

// Lithium and potassium (src/video/atoms.ts): one outer electron each, much further out in
// potassium. In the clip `lose` each loses it and becomes an ion: potassium first, as its electron
// is held less strongly.
const twoAtoms: AtomsEl = {
  kind: 'atoms',
  id: 'at',
  span: [12, 7],
  atoms: [
    { id: 'li', symbol: 'Li', protons: 3, at: [3, 3.5], tone: 'brand', name: 'lithium' },
    { id: 'k', symbol: 'K', protons: 19, at: [8.4, 3.5], tone: 'opp', name: 'potassium' },
  ],
  clips: { lose: { phases: [{ dur: 0.4 }, { dur: 1.4, give: [{ from: 'k', to: null, n: 1 }] }, { dur: 1.4 }, { dur: 1.4, give: [{ from: 'li', to: null, n: 1 }] }, { dur: 0.6 }] } },
  poster: 'lose',
  height: 480,
};

const video: Explainer = {
  id: 'c10-2-5-b',
  lessonId: 'c10-2-5',
  title: 'Families of Elements, Part 2: The Alkali Metals',
  style: 'paper',
  thumbnailTitle: 'The Alkali Metals',
  thumbnail: 'mp',
  summary:
    'The alkali metals of group 1 are soft, low-density, very reactive metals stored under oil. They react with water to form an alkaline hydroxide and hydrogen (2Na + 2H₂O → 2NaOH + H₂). Down the group they become more reactive and their melting points fall, because the single outer electron is further from the nucleus and is lost more easily.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The alkali metals', md: 'Lithium fizzes. Potassium bursts into flame.', question: 'Why does reactivity rise down the group?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Li', '→', 'fizz', '·', 'Na', '→', 'race', '·', 'K', '→', 'flame']] },
      ],
      lines: [
        { say: 'Drop potassium into water, and it bursts into a lilac flame.', show: 'hook' },
        { say: 'Lithium, two places above it in group one, just fizzes steadily.', show: 'x' },
        { say: 'Both have one outer electron. So why is potassium so much more reactive?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the alkali metals, how they react with water, and why they get more reactive down the group.' },
      ],
    },
    {
      chapter: 'Unusual metals',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'unusual metals' },
        {
          kind: 'bullets',
          id: 'b',
          items: ['Soft enough to cut with a knife', 'Shiny when freshly cut, but tarnish within seconds in air', 'Stored under oil, away from air and water', 'Lithium, sodium and potassium are less dense than water: they float'],
        },
      ],
      lines: [
        { say: 'The group one metals are unusual metals. They are soft enough to cut with a knife.', show: ['step', 'b.0'], focus: 'b.0' },
        { say: 'Their freshly cut surfaces are shiny, but they tarnish within seconds as they react with the air. So they are stored under oil, to keep air and water away.', show: ['b.1', 'b.2'], focus: ['b.1', 'b.2'] },
        { say: 'Lithium, sodium and potassium are even less dense than water, so they float on it.', show: 'b.3', focus: 'b.3' },
      ],
    },
    {
      chapter: 'Reacting with water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'reacting with water' },
        { kind: 'text', id: 'lead', size: 'md', align: 'center', md: 'Alkali metal + water → metal hydroxide (an alkaline solution) + hydrogen' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{sodium} + \\text{water} \\rightarrow \\text{sodium hydroxide} + \\text{hydrogen}', '\\ce{2Na + 2H2O -> 2NaOH + H2}'] },
      ],
      lines: [
        { say: 'All the alkali metals react with water, giving off hydrogen gas, and leaving an alkaline solution of the metal hydroxide.', show: ['step', 'lead'] },
        { say: 'Sodium and water react to form sodium hydroxide and hydrogen.', show: 'm.0', focus: 'm.0' },
        { say: 'In symbols: two N A, plus two H two O, gives two N A O H, plus H two.', caption: 'In symbols: 2Na + 2H₂O → 2NaOH + H₂.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Down the group',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'down the group' }, melting],
      right: [
        {
          kind: 'table',
          id: 't',
          head: ['Metal', 'With cold water'],
          rows: [
            ['lithium', 'fizzes steadily'],
            ['sodium', 'melts into a ball and whizzes around, fizzing'],
            ['potassium', 'whizzes around and catches fire, lilac flame'],
            ['rubidium', 'reacts violently'],
            ['caesium', 'reacts explosively'],
          ],
        },
      ],
      lines: [
        { say: 'How vigorously they react depends on where they are in the group. Lithium fizzes steadily.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Sodium melts into a ball and whizzes around, fizzing.', show: 't.1', focus: 't.1' },
        { say: 'Potassium whizzes around and catches fire with a lilac flame.', show: 't.2', focus: 't.2' },
        { say: 'Rubidium reacts violently, and caesium explosively.', show: ['t.3', 't.4'], focus: ['t.3', 't.4'] },
        {
          say: 'So going down group one, the metals become more reactive, and their melting points fall: from one hundred eighty-one degrees Celsius for lithium to twenty-eight for caesium.',
          show: ['mp.scale', 'mp.b0', 'mp.v0', 'mp.b1', 'mp.v1', 'mp.b2', 'mp.v2', 'mp.b3', 'mp.v3', 'mp.b4', 'mp.v4'],
          focus: 't',
        },
      ],
    },
    {
      chapter: 'Down the group, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'down the group, up close' }, alkaliInWater('g1')],
      lines: [
        { say: 'Let’s watch it up close: small pieces of lithium, sodium and potassium, each in water.', show: ['step', 'g1', 'g1.labels', 'g1.thermo'] },
        { say: 'Lithium gives off hydrogen slowly, sodium faster, and potassium fastest of all, getting hottest as it goes.', play: 'g1.drop' },
        { say: 'Same reaction, faster each step down the group.' },
      ],
    },
    {
      chapter: 'Why reactivity increases',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 5, label: 'why reactivity increases' }, twoAtoms],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Reactivity', md: 'How readily an element takes part in chemical reactions: how quickly and vigorously it reacts.' },
        { kind: 'bullets', id: 'b', items: ['Each alkali metal reacts by **losing** its one outer electron.', 'More shells: the outer electron is further out, held less strongly, and lost more easily.'] },
      ],
      lines: [
        { say: 'Reactivity describes how readily an element takes part in chemical reactions: how quickly and vigorously it reacts.', show: ['step', 'def'] },
        { say: 'Each alkali metal reacts by losing its single outer electron.', show: ['b.0', 'at', 'at.labels', 'at.arrangement'], focus: 'b.0' },
        { say: 'Going down the group, the atoms have more shells, so the outer electron is further from the nucleus, and is held less strongly.', show: 'b.1', focus: ['b.1', 'at'] },
        { say: 'It is lost more easily, so the metal reacts more readily. Watch potassium lose its electron first.', show: 'at.charges', play: 'at.lose' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Put potassium (atomic number $19$), lithium ($3$) and caesium ($55$), all alkali metals, in order of reactivity, most reactive first.',
          choices: ['Lithium, potassium, caesium', 'Caesium, potassium, lithium', 'Potassium, lithium, caesium', 'Caesium, lithium, potassium'],
          answer: 1,
          working: 'A larger atomic number means further down the group: lithium, then potassium, then caesium. Reactivity increases down group 1, so caesium is the most reactive.',
        },
      ],
      lines: [
        { say: 'Your turn. Put potassium, lithium and caesium, all alkali metals, in order of reactivity, most reactive first. Their atomic numbers are on the screen. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B: caesium, potassium, lithium. A larger atomic number means further down the group, and reactivity increases down group one. Choice A is the right order, but least reactive first.', show: 'q.answer' },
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
            ['soft', '·', 'low density', '·', 'stored under oil'],
            ['+ water', '→', 'hydroxide', '+', 'hydrogen'],
            ['down the group', '→', { text: 'more reactive', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The alkali metals are soft, low-density and very reactive, so they are stored under oil.', show: ['step', 'recap.0'] },
        { say: 'They react with water to form a hydroxide and hydrogen gas.', show: 'recap.1' },
        { say: 'And down group one, they become more reactive and their melting points fall, because the outer electron is further from the nucleus and is lost more easily.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to potassium',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to potassium', md: 'Its outer electron is further away.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['more shells', '→', 'weaker pull', '→', { text: 'electron lost easily', on: true }]] },
      ],
      lines: [
        { say: 'Now back to potassium. It has four shells, while lithium has two, so its outer electron is much further from the nucleus.', show: ['end', 'ans.0'] },
        { say: 'The nucleus holds it less tightly, so potassium loses that electron more easily, and it reacts far more violently. In part three, you will meet the halogens. See you there!' },
      ],
    },
  ],
};

export default video;
