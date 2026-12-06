import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { testTube } from './lib/c10-1-figures.ts';
import { heatedSealed } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-5-c',
  lessonId: 'c10-1-5',
  title: 'Lab Safety and Hazard Symbols, Part 3: Protecting Yourself and Heating Safely',
  style: 'paper',
  thumbnailTitle: 'Heating Safely',
  thumbnail: 'tt',
  summary:
    'Wear safety goggles, tie back long hair, never eat, drink or taste anything in a laboratory, and waft to smell. Heat a test tube in a holder, gently, with its open end pointing away from everyone; never heat a sealed container; use the yellow safety flame when a burner is not in use; keep flammable liquids away from flames; and put hot glass on a heat-proof mat.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Working safely', md: 'A test tube of liquid is heated over a flame.', question: 'Which way should it point?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['test tube', '→', 'flame', '→', 'which way?']] },
      ],
      lines: [
        { say: 'Most laboratory accidents come from a few simple mistakes, and a few rules followed every time prevent them.', show: 'hook' },
        { say: 'Heating a test tube of liquid over a flame is one of the commonest jobs in a lab.', show: 'x' },
        { say: 'It seems harmless, yet the rule about which way to point it matters. Which way, and why?', show: 'hook.question' },
        { say: 'By the end of this part, you will know how to protect yourself, and how to heat things safely.' },
      ],
    },
    {
      chapter: 'Protect yourself',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'protect yourself' },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            'Wear **safety goggles** whenever chemicals are heated, mixed or poured: over your eyes, not on your forehead.',
            '**Tie back long hair** and tuck in loose clothing before lighting a Bunsen burner.',
            '**Never eat, drink or taste** anything in a laboratory, and wash your hands at the end.',
            'To smell a substance, only when told to, **waft** a little vapour towards your nose.',
          ],
        },
      ],
      lines: [
        { say: 'First, protect yourself. Wear safety goggles whenever chemicals are being heated, mixed or poured, and keep them over your eyes, not pushed up on your forehead.', show: ['step', 'b.0'] },
        { say: 'Tie back long hair, and tuck in loose clothing, before lighting a Bunsen burner, so that nothing can swing into the flame.', show: 'b.1' },
        { say: 'Never eat, drink or taste anything in a laboratory, and wash your hands at the end of every practical. Traces of chemicals can get onto food and into your mouth.', show: 'b.2' },
        { say: 'To smell a substance, and only when your teacher tells you to, hold it away from your face, and waft a little of the vapour towards your nose with your hand.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Heating a test tube',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'heating a test tube' }, figure('tt', [testTube()])],
      right: [
        { kind: 'callout', id: 'tube', tone: 'key', title: 'Heating a liquid', md: 'Use a **test-tube holder**, heat **gently**, and point the open end **away from everyone**: the liquid can boil suddenly and shoot out.' },
        { kind: 'callout', id: 'seal', tone: 'mistake', title: 'Never heat a sealed container', md: 'The gas inside expands and can **burst** it.' },
      ],
      lines: [
        { say: 'When heating a liquid in a test tube, hold the tube in a test-tube holder, and heat it gently.', show: ['step', 'tt.tube', 'tt.holder', 'tt.flame', 'tube'] },
        { say: 'Point the open end away from yourself and everyone else. The liquid can boil suddenly, and shoot out of the tube.', show: 'tt.away', focus: 'tt.away' },
        { say: 'And never heat a container that is sealed. The gas inside expands as it warms, and can burst the container.', show: 'seal' },
      ],
    },
    {
      chapter: 'A sealed container, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'a sealed container, up close' }, heatedSealed('sg')],
      lines: [
        { say: 'Why does a sealed container burst? Here is the gas inside one, up close, with a gauge to read its pressure.', show: ['step', 'sg', 'sg.labels', 'sg.thermo', 'sg.gauge'] },
        { say: 'Heat it, and the particles move faster. They hit the walls harder, and more often, so the pressure climbs.', show: 'sg.hits', play: 'sg.warm', focus: 'sg.gauge' },
        { say: 'The gas has nowhere to go, so the pressure keeps rising as long as the heating goes on, until the container gives way.' },
      ],
    },
    {
      chapter: 'Flames and hot glass',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'flames and hot glass' },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            'Burner not in use? Close the air hole for the yellow **safety flame**, or turn it off. Never leave a lit burner unattended.',
            'Keep **flammable liquids**, such as ethanol, well away from flames.',
            'Put hot glassware on a **heat-proof mat**: hot glass looks exactly like cold glass.',
          ],
        },
      ],
      lines: [
        { say: 'When a Bunsen burner is lit but not in use, close the air hole to give the yellow safety flame, or turn it off. The hot blue flame is hard to see, and someone could reach into it. Never leave a lit burner unattended.', show: ['step', 'b.0'] },
        { say: 'Keep flammable liquids, such as ethanol, well away from flames: their vapour catches fire easily.', show: 'b.1' },
        { say: 'And put hot glassware down on a heat-proof mat. Hot glass looks exactly like cold glass, so nobody can tell by looking.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'You are heating a liquid in a test tube over a Bunsen burner. Which way should the open end of the tube point?',
          choices: [
            'Away from yourself and everyone else.',
            'Towards yourself, so that you can see inside.',
            'Towards your partner, who is watching.',
            'Straight up, with a stopper pushed in tightly.',
          ],
          answer: 0,
          working: 'A liquid heated in a narrow tube can boil suddenly and shoot out of the open end, so it must point away from everyone. A stoppered tube could burst as the gas inside expands.',
        },
      ],
      lines: [
        { say: 'Your turn. You are heating a liquid in a test tube over a Bunsen burner. Which way should the open end of the tube point? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A: away from yourself and everyone else, because the liquid can boil suddenly and shoot out. Choice D is doubly dangerous: a stoppered tube can burst as the gas inside expands.', show: 'q.answer' },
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
            ['goggles', '·', 'hair tied back', '·', 'never taste', '·', 'waft'],
            ['test tube', '→', 'holder', '·', { text: 'away from everyone', on: true }],
            ['never heat sealed', '·', 'safety flame', '·', 'heat-proof mat'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Wear goggles, tie back long hair, never eat, drink or taste anything in a laboratory, and waft to smell.', show: ['step', 'recap.0'] },
        { say: 'Heat a test tube gently in a holder, pointing it away from everyone.', show: 'recap.1' },
        { say: 'Never heat a sealed container, use the safety flame when a burner is not in use, and put hot glass on a heat-proof mat.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the test tube',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the test tube', md: 'Liquid can spit out of the open end.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['point it', '→', { text: 'away from everyone', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the test tube. A bubble of vapour can form at the bottom and throw hot liquid out of the open end without warning.', show: ['end', 'ans.0'] },
        { say: 'So hold the tube in a holder, heat it gently near the top of the liquid, and point it away from yourself and everyone else. In part four, you will handle chemicals safely, and learn what to report. See you there!' },
      ],
    },
  ],
};

export default video;
