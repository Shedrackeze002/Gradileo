import type { Explainer } from '@/video/script.ts';
import { alkaliInWater } from '../../chem10/videos/lib/c10-particles.ts';

// The particles here are simulated (src/video/particles.ts); see alkaliInWater.
const group1 = alkaliInWater('g1');

const video: Explainer = {
  id: 'c8-2-3',
  lessonId: 'c8-2-3',
  title: 'Families of Elements',
  style: 'paper',
  thumbnail: 'water',
  summary:
    'Group 1, the alkali metals, are soft, very reactive metals that react with water to give hydrogen and an alkaline solution, and they get more reactive down the group. Group 17, the halogens, are reactive non-metals that get darker and less reactive down the group. Group 18, the noble gases, are very unreactive.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Families of elements', md: 'Potassium bursts into flame in water. Neon never reacts.', question: 'Why do they behave so differently?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['potassium', '→', 'lilac flame', '·', 'neon', '→', 'nothing']] },
      ],
      lines: [
        { say: 'Drop a small piece of potassium into water, and it whizzes around and bursts into a lilac flame.', show: 'hook' },
        { say: 'Neon in a glass tube glows red, but it never reacts with anything.', show: 'x' },
        { say: 'Both are elements. So why do they behave so differently?', show: 'hook.question' },
        { say: 'By the end of this video, you will have met three famous families of elements and the way each one behaves.' },
      ],
    },
    {
      chapter: 'Group 1: the alkali metals',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'group 1: the alkali metals' },
        { kind: 'math', id: 'eq', size: 'md', lines: ['\\text{sodium} + \\text{water} \\rightarrow \\text{sodium hydroxide} + \\text{hydrogen}'] },
        {
          kind: 'table',
          id: 'water',
          head: ['Metal', 'With water'],
          rows: [
            ['lithium', 'fizzes steadily'],
            ['sodium', 'melts into a ball and whizzes around'],
            ['potassium', 'bursts into a lilac flame'],
          ],
        },
      ],
      lines: [
        { say: 'The alkali metals are group one: lithium, sodium, potassium and the elements below. They are soft enough to cut with a knife, and very reactive, so they are stored under oil.', show: ['step', 'eq'] },
        { say: 'With water, they give off hydrogen gas and make a hydroxide, which dissolves to give an alkaline solution. That is how they got their name.' },
        { say: 'Lithium fizzes steadily. Sodium melts into a ball and whizzes around. Potassium bursts into a lilac flame.', show: ['water', 'water.0', 'water.1', 'water.2'] },
      ],
    },
    {
      chapter: 'Group 1, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'group 1, up close' }, group1],
      lines: [
        { say: 'Let’s watch all three in water, up close: lithium, sodium and potassium, each a small piece in the same amount of water.', show: ['step', 'g1', 'g1.labels', 'g1.thermo'] },
        { say: 'Where water meets the metal, hydrogen is set loose and bubbles away, and the metal dissolves. Lithium reacts slowly, sodium faster, and potassium fastest of all.', play: 'g1.drop' },
        { say: 'Potassium also gives out the most heat, so its water warms fastest. So the alkali metals get more reactive down the group.', focus: 'g1.k' },
      ],
    },
    {
      chapter: 'Halogens and noble gases',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'halogens and noble gases' },
        {
          kind: 'table',
          id: 'hal',
          head: ['Halogen', 'At room temperature'],
          rows: [
            ['fluorine', 'pale yellow gas'],
            ['chlorine', 'green gas'],
            ['bromine', 'red-brown liquid'],
            ['iodine', 'grey-black solid'],
          ],
        },
        { kind: 'callout', id: 'noble', tone: 'key', title: 'Group 18: noble gases', md: 'Helium, neon, argon: colourless gases that are **very unreactive**.' },
      ],
      lines: [
        { say: 'The halogens are group seventeen: fluorine, chlorine, bromine and iodine. They are reactive non-metals.', show: ['step', 'hal'] },
        { say: 'Down the group they get darker, and they change from gases to a liquid to a solid. And unlike group one, they get less reactive down the group.', show: ['hal.0', 'hal.1', 'hal.2', 'hal.3'] },
        { say: 'Chlorine kills bacteria, so small amounts are used to make drinking water and swimming pools safe.' },
        { say: 'The noble gases are group eighteen. They are very unreactive, and that is what makes them useful. Argon fills light bulbs, and neon glows red in signs.', show: 'noble' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Helium and hydrogen are both less dense than air. Why are party balloons filled with helium?',
          choices: ['helium is a metal', 'helium is unreactive, so it cannot burn', 'helium is an alkali metal', 'hydrogen is denser than air'],
          answer: 1,
          working: 'Hydrogen is flammable and can explode. Helium is a noble gas, so it does not react and cannot burn.',
        },
      ],
      lines: [
        { say: 'Your turn. Helium and hydrogen are both less dense than air. Why are party balloons filled with helium? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Hydrogen is flammable and can explode, but helium is a noble gas. It is unreactive, so it cannot burn.', show: 'q.answer' },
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
            ['group 1', '→', 'soft, very reactive', '·', 'more down the group'],
            ['+ water', '→', 'hydrogen', '+', 'alkali'],
            ['group 17', '→', 'halogens', '·', 'less down the group'],
            ['group 18', '→', { text: 'noble gases, unreactive', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Group one, the alkali metals, are soft and very reactive, and get more reactive down the group.', show: ['step', 'recap.0'] },
        { say: 'With water, they give hydrogen and an alkaline solution.', show: 'recap.1' },
        { say: 'Group seventeen, the halogens, are reactive non-metals that get less reactive down the group.', show: 'recap.2' },
        { say: 'And group eighteen, the noble gases, are very unreactive.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the two elements',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two elements', md: 'Each belongs to a different family.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['potassium', '→', 'group 1', '·', 'neon', '→', { text: 'group 18', on: true }]] },
      ],
      lines: [
        { say: 'Now back to potassium and neon. Potassium is an alkali metal in group one, and the alkali metals are the most reactive metals of all.', show: ['end', 'ans.0'] },
        { say: 'Neon is a noble gas in group eighteen, the family that almost never reacts. Their behaviour comes from the family each one belongs to. Next, you will use patterns like these to make predictions.' },
      ],
    },
  ],
};

export default video;
