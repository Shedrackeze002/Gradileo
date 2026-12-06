import type { Explainer } from '@/video/script.ts';
import { marbleInAcid } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-4-1-b',
  lessonId: 'c10-4-1',
  title: 'Word Equations and Conservation of Mass, Part 2: Identifying the Products',
  style: 'paper',
  thumbnailTitle: 'Identifying the Products',
  thumbnail: 'mc',
  summary:
    'Simple tests identify a product that a description does not name: hydrogen burns with a squeaky pop, oxygen relights a glowing splint, carbon dioxide turns limewater milky, and water turns white anhydrous copper(II) sulfate blue. Name the product the test shows, then write the word equation.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Testing for products', md: 'Marble chips fizz in acid.', question: 'Which gas is in the bubbles?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['marble', '+', 'acid', '→', 'bubbles', '→', '?']] },
      ],
      lines: [
        { say: 'Drop marble chips into acid, and they fizz.', show: 'hook' },
        { say: 'But bubbles of every gas look the same: hydrogen, oxygen and carbon dioxide are all colourless.', show: 'x' },
        { say: 'So which gas is in these bubbles?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to use four simple tests to identify a gas or water, and write the word equation.' },
      ],
    },
    {
      chapter: 'Four tests',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'four tests' },
        {
          kind: 'table',
          id: 't',
          head: ['Substance', 'Test', 'Result if present'],
          rows: [
            ['hydrogen', 'hold a lighted splint at the mouth of the tube', 'burns with a squeaky pop'],
            ['oxygen', 'put a glowing splint into the gas', 'the splint relights'],
            ['carbon dioxide', 'bubble the gas through limewater', 'the limewater turns milky'],
            ['water', 'add the liquid to white anhydrous copper(II) sulfate', 'the solid turns blue'],
          ],
        },
      ],
      lines: [
        { say: 'For hydrogen, hold a lighted splint at the mouth of the test tube. If the gas is hydrogen, it burns with a squeaky pop.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'For oxygen, put a glowing splint into the gas. Oxygen makes the splint relight.', show: 't.1', focus: 't.1' },
        { say: 'For carbon dioxide, bubble the gas through limewater. Carbon dioxide turns the limewater milky.', show: 't.2', focus: 't.2' },
        { say: 'And for water, add the liquid to white anhydrous copper two sulfate. Water turns the solid blue.', caption: 'And for water, add the liquid to white anhydrous copper(II) sulfate. Water turns the solid blue.', show: 't.3', focus: 't.3' },
        { say: 'Each test picks out one substance. A gas that pops is hydrogen, and a gas that turns limewater milky is carbon dioxide.', focus: 't' },
      ],
    },
    {
      chapter: 'Marble chips in acid',
      layout: 'split',
      leftWidth: 440,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'marble chips in acid' }, marbleInAcid('mc', 420)],
      right: [
        { kind: 'text', id: 'q', size: 'md', md: 'Marble chips, which are calcium carbonate, fizz in dilute hydrochloric acid, making calcium chloride and water. The gas given off turns limewater milky. Write the word equation.' },
        { kind: 'bullets', id: 's', items: ['A gas that turns limewater milky is **carbon dioxide**.', '**Reactants:** calcium carbonate and hydrochloric acid. **Products:** calcium chloride, water and carbon dioxide.'] },
        { kind: 'text', id: 'a', size: 'md', md: '**calcium carbonate + hydrochloric acid → calcium chloride + water + carbon dioxide**' },
      ],
      lines: [
        { say: 'Here is an example. Marble chips, which are calcium carbonate, fizz in dilute hydrochloric acid, making calcium chloride and water. The gas given off turns limewater milky.', show: ['step', 'q', 'mc', 'mc.labels'], play: 'mc.fizz' },
        { say: 'First, name the gas. A gas that turns limewater milky is carbon dioxide.', show: 's.0' },
        { say: 'Now sort the substances. Calcium carbonate and hydrochloric acid are used up, so they are the reactants. Calcium chloride, water and carbon dioxide are new, so they are the products.', show: 's.1' },
        { say: 'So calcium carbonate plus hydrochloric acid gives calcium chloride plus water plus carbon dioxide. A reaction can have three products, each separated by a plus sign.', show: 'a' },
      ],
    },
    {
      chapter: 'A water plant in light',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'a water plant in light' },
        { kind: 'text', id: 'q', size: 'md', md: 'A water plant in bright light turns carbon dioxide and water into glucose, and bubbles of a gas rise from its leaves. The gas relights a glowing splint. Write the word equation for this reaction, photosynthesis.' },
        { kind: 'bullets', id: 's', items: ['A gas that relights a glowing splint is **oxygen**.', '**Reactants:** carbon dioxide and water. **Products:** glucose and oxygen. Light is energy, not a substance.'] },
        { kind: 'text', id: 'a', size: 'md', md: '**carbon dioxide + water → glucose + oxygen**' },
      ],
      lines: [
        { say: 'One more. A water plant is placed in bright light. It turns carbon dioxide and water into glucose, and bubbles of a gas rise from its leaves. The gas relights a glowing splint.', show: ['step', 'q'] },
        { say: 'A gas that relights a glowing splint is oxygen.', show: 's.0' },
        { say: 'Carbon dioxide and water are the reactants. Glucose and oxygen are the products. The light supplies energy, but it is not a substance, so it is left out.', show: 's.1' },
        { say: 'So for photosynthesis, carbon dioxide plus water gives glucose plus oxygen.', show: 'a' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A small piece of sodium is placed on water. Sodium hydroxide forms and dissolves, and the gas given off burns with a squeaky pop. Which word equation describes the reaction?',
          choices: ['sodium + water → sodium hydroxide + hydrogen', 'sodium + water → sodium hydroxide + oxygen', 'sodium hydroxide + hydrogen → sodium + water', 'sodium + water → sodium oxide + hydrogen'],
          answer: 0,
          working: 'A gas that burns with a squeaky pop is hydrogen. Reactants: sodium and water. Products: sodium hydroxide and hydrogen.',
        },
      ],
      lines: [
        { say: 'Your turn. A small piece of sodium is placed on water. Sodium hydroxide forms and dissolves, and the gas given off burns with a squeaky pop. Which word equation describes the reaction? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. A gas that burns with a squeaky pop is hydrogen, so sodium plus water gives sodium hydroxide plus hydrogen. Choice B names oxygen, but oxygen relights a glowing splint. It does not pop.', show: 'q.answer' },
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
            ['hydrogen', '→', 'squeaky pop', '·', 'oxygen', '→', 'relights splint'],
            ['CO₂', '→', 'limewater milky', '·', 'water', '→', 'copper sulfate blue'],
            ['test', '→', 'name product', '→', { text: 'word equation', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Hydrogen burns with a squeaky pop, and oxygen relights a glowing splint.', show: ['step', 'recap.0'] },
        { say: 'Carbon dioxide turns limewater milky, and water turns white anhydrous copper two sulfate blue.', caption: 'Carbon dioxide turns limewater milky, and water turns white anhydrous copper(II) sulfate blue.', show: 'recap.1' },
        { say: 'Name the product the test shows, then write the word equation.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the marble',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the marble', md: 'The gas turns limewater milky.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['limewater', '→', 'milky', '→', { text: 'carbon dioxide', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the marble chips. Bubble the gas through limewater, and the limewater turns milky, so the gas is carbon dioxide.', show: ['end', 'ans.0'] },
        { say: 'Marble is calcium carbonate, so the word equation is calcium carbonate plus hydrochloric acid gives calcium chloride, water and carbon dioxide. In part three, you will see why mass is conserved, and use it to find a missing mass. See you there!' },
      ],
    },
  ],
};

export default video;
