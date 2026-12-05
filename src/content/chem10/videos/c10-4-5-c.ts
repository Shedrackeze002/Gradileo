import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { energyLevels } from './lib/c10-4-figures.ts';
import { concentration, oneReaction, temperature } from './lib/c10-rates.ts';

// Two kinds of reacting particles moving about in a container; most collisions just bounce.
const box = oneReaction('p', 420);
// The same reaction with few particles (dilute) and with many (concentrated), started together.
const conc = concentration('c', 400);
// The same reaction cold and hot, started together.
const hot = temperature('tp', 420);
// The energy diagram with and without a catalyst, from lesson 4.4.
const cat = figure('e', [energyLevels({ reactants: 250, peak: 400, products: 100, per: 100, step: 100, max: 500, catalyst: 300 })], 440);

const video: Explainer = {
  id: 'c10-4-5-c',
  lessonId: 'c10-4-5',
  title: 'Rates of Reaction, Part 3: Collision Theory',
  style: 'paper',
  thumbnailTitle: 'Collision Theory',
  thumbnail: 'c',
  summary:
    'Particles react only when they collide with at least the activation energy, so the rate depends on how often they collide and what fraction of the collisions succeed. Higher concentration, higher gas pressure and a larger surface area make collisions more frequent; a higher temperature makes them more frequent and more energetic; a catalyst lowers the activation energy.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Collision theory', md: 'Food keeps longer in a fridge.', question: 'Why does cold slow a reaction?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['fridge', '→', 'slower', '·', 'warm', '→', 'faster']] },
      ],
      lines: [
        { say: 'A fridge slows down the reactions that make food go bad.', show: 'hook' },
        { say: 'A factory does the opposite, heating its reactions to speed them up.', show: 'x' },
        { say: 'But why should a reaction go faster or slower at all?', show: 'hook.question' },
        { say: 'By the end of this part, you will use the particle model to explain what changes the rate of a reaction.' },
      ],
    },
    {
      chapter: 'Collisions',
      layout: 'split',
      leftWidth: 460,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'collisions' }, box],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Collision theory', md: 'Particles react only when they **collide**, and only if the collision has at least the **activation energy**. The rate depends on how **often** particles collide and what **fraction** of the collisions succeed.' }],
      lines: [
        { say: 'Here are the reacting particles, always moving and bumping into each other and into the walls.', show: ['step', 'p', 'p.labels', 'p.tally'] },
        { say: 'Particles react only when they collide, and only if the collision has at least the activation energy that you met in lesson four point four.', show: 'def' },
        { say: 'Watch. Most collisions are too gentle, and the particles just bounce apart. Only now and then is a collision hard enough, and a blue and a yellow particle join as a new molecule.', play: 'p.go' },
        { say: 'So the rate depends on two things: how often the particles collide, and what fraction of the collisions have enough energy to succeed. Anything that increases either one makes the reaction faster.' },
      ],
    },
    {
      chapter: 'Concentration and pressure',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'concentration and pressure' }, conc],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['**Higher concentration:** more reacting particles in the same volume, so they collide more often.', '**Higher gas pressure:** gas particles crowded into a smaller space, so they collide more often.'],
        },
      ],
      lines: [
        { say: 'Here is the same reaction twice, in the same volume. The concentrated one has many more reacting particles.', show: ['step', 'c', 'c.labels', 'c.tally'] },
        { say: 'With more reacting particles in the same volume, they collide more often, so new molecules form faster. Watch the counts.', show: 'b.0', play: 'c.go', focus: 'c.b' },
        { say: 'Pressure does the same for gases. Squeeze a gas into a smaller space, and its particles are crowded together, so they collide more often.', show: 'b.1' },
      ],
    },
    {
      chapter: 'Cold and hot',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'cold and hot' }, hot],
      lines: [
        { say: 'Now the same reaction cold and hot, with the same number of particles in each.', show: ['step', 'tp', 'tp.labels', 'tp.tally', 'tp.thermo'] },
        { say: 'In the hot box, the particles move faster. They collide more often, and far more of the collisions are hard enough to react.', play: 'tp.go', focus: 'tp.b' },
      ],
    },
    {
      chapter: 'Temperature and catalysts',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'temperature and catalysts' }, cat],
      right: [
        { kind: 'callout', id: 'temp', tone: 'key', title: 'Higher temperature', md: 'Particles move faster: they collide **more often**, and **more of the collisions** have at least the activation energy.' },
        { kind: 'callout', id: 'cat', tone: 'definition', title: 'Catalyst', md: 'Speeds up a reaction without being used up. It **lowers the activation energy**, so more collisions succeed.' },
      ],
      lines: [
        { say: 'At a higher temperature, the particles move faster. They collide more often, and more of the collisions have at least the activation energy.', show: ['step', 'temp'] },
        { say: 'Temperature is the only factor that changes the energy of the collisions as well as how often they happen. That is why even a small rise in temperature can make a reaction much faster.' },
        { say: 'A catalyst is a substance that speeds up a reaction without being used up. It lowers the activation energy, so a bigger fraction of the collisions succeed.', show: ['cat', 'e.axes', 'e.curve', 'e.cat-curve', 'e.reactants', 'e.products', 'e.no-cat', 'e.cat'], focus: 'e.cat-curve' },
        { say: 'The same catalyst can be used again and again. The enzymes in living things are catalysts.' },
      ],
    },
    {
      chapter: 'Five factors',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'five factors' },
        {
          kind: 'table',
          id: 't',
          head: ['Change', 'Rate', 'Why'],
          rows: [
            ['higher **temperature**', 'faster', 'collisions more often, and more have the activation energy'],
            ['higher **concentration**', 'faster', 'more particles in the same volume: collisions more often'],
            ['higher gas **pressure**', 'faster', 'particles crowded together: collisions more often'],
            ['larger **surface area**', 'faster', 'more of the solid’s particles exposed: collisions more often'],
            ['a **catalyst**', 'faster', 'a lower activation energy: more collisions succeed'],
          ],
        },
      ],
      lines: [
        { say: 'Here are the five factors together. A larger surface area, from smaller pieces or a powder, exposes more of a solid’s particles, so collisions with them happen more often. You will look at it closely in part four.', show: ['step', 't'] },
        { say: 'Notice that concentration, pressure and surface area change only how often particles collide. A catalyst changes neither: it lowers the energy barrier instead.', focus: ['t.1', 't.2', 't.3'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which change makes the particles collide more often **and** makes more of their collisions have at least the activation energy?',
          choices: ['Increasing the concentration of a solution', 'Adding a catalyst', 'Using a powder instead of lumps', 'Raising the temperature'],
          answer: 3,
          working: 'At a higher temperature the particles move faster: they collide more often and harder, so more collisions reach the activation energy.',
        },
      ],
      lines: [
        { say: 'Your turn. Which change makes the particles collide more often, and also makes more of their collisions have at least the activation energy? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, raising the temperature. The particles move faster, so they collide more often and harder. Choices A and C make collisions more frequent, but no more energetic, and a catalyst lowers the activation energy instead.', show: 'q.answer' },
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
            ['react', '→', 'collide', '+', 'activation energy'],
            ['concentration', '·', 'pressure', '·', 'surface area', '→', 'more often'],
            ['temperature', '→', 'more often + harder', '·', 'catalyst', '→', { text: 'lower hump', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Particles react only when they collide with at least the activation energy.', show: ['step', 'recap.0'] },
        { say: 'A higher concentration, a higher gas pressure and a larger surface area make collisions more frequent.', show: 'recap.1' },
        { say: 'A higher temperature makes them more frequent and more energetic, and a catalyst lowers the activation energy.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the fridge',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the fridge', md: 'Cold particles collide less, and more gently.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['cold', '→', 'slower particles', '→', { text: 'fewer successful collisions', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the fridge. In the cold, particles move more slowly, so they collide less often.', show: ['end', 'ans.0'] },
        { say: 'Fewer of those collisions have the activation energy needed, so the reactions that spoil food happen much more slowly. In part four, you will compare experiments, starting with surface area. See you there!' },
      ],
    },
  ],
};

export default video;
