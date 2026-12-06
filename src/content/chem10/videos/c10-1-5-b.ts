import type { Explainer } from '@/video/script.ts';
import { corrosiveAcid } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-5-b',
  lessonId: 'c10-1-5',
  title: 'Lab Safety and Hazard Symbols, Part 2: Harm to People and the Environment',
  style: 'paper',
  thumbnailTitle: 'Toxic, Corrosive or Harmful?',
  thumbnail: false,
  summary:
    'Five more hazard pictograms: corrosion (corrosive), skull and crossbones (acutely toxic), exclamation mark (harmful or irritant), health hazard (serious long-term harm) and environment (poisonous to water life). The exclamation mark warns of a less severe hazard than the skull. A methanol label shows the flame, the skull and the health hazard pictograms.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Hazards to people and the environment', md: 'A skull, or an exclamation mark.', question: 'Which warns of the greater danger?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['skull and crossbones', '·', 'exclamation mark']] },
      ],
      lines: [
        { say: 'A splash of one liquid can burn your skin, and a few drops of another can kill if swallowed.', show: 'hook' },
        { say: 'Labels must tell them apart at a glance, and two of the pictograms are a skull and crossbones and an exclamation mark.', show: 'x' },
        { say: 'Both warn of harm to people. Which one warns of the greater danger?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the five pictograms for harm to people and the environment, and you will read a real label.' },
      ],
    },
    {
      chapter: 'Five more pictograms',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'five more pictograms' },
        {
          kind: 'table',
          id: 't',
          head: ['Pictogram', 'What it shows', 'What it means'],
          rows: [
            ['corrosion', 'liquid eating a hand and a metal bar', '**corrosive**'],
            ['skull and crossbones', 'a skull and crossbones', '**acutely toxic**'],
            ['exclamation mark', 'an exclamation mark (!)', '**harmful** or **irritant**'],
            ['health hazard', 'a head and chest with a star-shaped burst', '**long-term** health hazard'],
            ['environment', 'a dead tree and a dead fish', 'harms **water life**'],
          ],
        },
      ],
      lines: [
        { say: 'The corrosion pictogram shows liquid dripping from two test tubes onto a hand and a metal bar, both being eaten away. A corrosive substance, such as a concentrated acid, destroys skin and metals on contact. Wear goggles and gloves, and wash off any splash at once.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'The skull and crossbones means acutely toxic. A toxic substance is a poison, and here even a small amount, swallowed, breathed in or absorbed through the skin, can kill. Methanol carries it. Avoid all contact.', show: 't.1', focus: 't.1' },
        { say: 'The exclamation mark means harmful or irritant: it irritates the skin, eyes or airways, or harms you in larger amounts. Keep it off your skin and out of your eyes.', show: 't.2', focus: 't.2' },
        { say: 'The health hazard pictogram shows a person’s head and chest, with a star-shaped burst on the chest. The substance may cause cancer, damage organs or cause breathing problems. Do not breathe in its dust or vapour.', show: 't.3', focus: 't.3' },
        { say: 'The environment pictogram shows a dead tree and a dead fish. The substance, such as copper two sulfate, is poisonous to fish and other water life, so never pour it down the sink.', caption: 'The environment pictogram shows a dead tree and a dead fish. The substance, such as copper(II) sulfate, is poisonous to fish and other water life, so never pour it down the sink.', show: 't.4', focus: 't.4' },
      ],
    },
    {
      chapter: 'Corrosion, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'corrosion, up close' }, corrosiveAcid('ca')],
      lines: [
        { say: 'Here is what corrosive means, up close: a concentrated acid on a piece of metal.', show: ['step', 'ca', 'ca.labels'] },
        { say: 'Each acid particle that hits the metal reacts with it and carries a piece away, so the metal is eaten away, particle by particle, while hydrogen gas bubbles off.', play: 'ca.fizz' },
        { say: 'A corrosive substance attacks skin and eyes in the same way, by reacting with them, which is why a splash must be washed off at once.' },
      ],
    },
    {
      chapter: 'Skull or exclamation mark?',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'skull or exclamation mark?' }, { kind: 'callout', id: 'oops', tone: 'mistake', title: 'The exclamation mark is not the skull', md: 'The exclamation mark warns of a **less** severe hazard. The skull and crossbones warns that even a **small** amount can kill. A bottle with no pictogram is not automatically harmless: read the label, and never taste or sniff to find out.' }],
      lines: [
        { say: 'Do not mix up these two. The exclamation mark warns of a less severe hazard: irritation, or harm from a larger amount. The skull and crossbones warns that even a small amount can kill.', show: ['step', 'oops'] },
        { say: 'And a bottle with no pictogram is not automatically harmless. Still read the label, and never taste or sniff anything to find out.' },
      ],
    },
    {
      chapter: 'Reading a label',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'reading a label' },
        { kind: 'text', id: 'q', size: 'md', md: 'A bottle of methanol shows three pictograms: a **flame**, a **skull and crossbones**, and a **head and chest with a star-shaped burst**. What hazards does it have?' },
        {
          kind: 'bullets',
          id: 'steps',
          items: ['Flame: **flammable**. Keep it away from flames and sparks.', 'Skull and crossbones: **acutely toxic**. Avoid all contact.', 'Health hazard: lasting harm, here to the eyes and nerves. Do not breathe in its vapour.', 'So: no flames nearby, gloves and goggles, and a fume cupboard.'],
        },
      ],
      lines: [
        { say: 'Now a real label. A bottle of methanol shows three pictograms: a flame, a skull and crossbones, and a person’s head and chest with a star-shaped burst. What hazards does methanol have?', show: ['step', 'q'] },
        { say: 'The flame means methanol is flammable, so keep it away from flames and sparks.', show: 'steps.0' },
        { say: 'The skull and crossbones means it is acutely toxic: a small amount, swallowed or absorbed through the skin, can poison. Avoid all contact.', show: 'steps.1' },
        { say: 'The health hazard pictogram means it can cause lasting harm, here to the eyes and nerves. So: no flames nearby, gloves and goggles, and work in a fume cupboard.', show: ['steps.2', 'steps.3'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A label must warn that swallowing even a few drops of a liquid could kill. Which symbol should its red-bordered diamond show?',
          choices: ['an exclamation mark (!)', 'a dead tree and a dead fish', 'a skull and crossbones', 'a head and chest with a star-shaped burst'],
          answer: 2,
          working: 'The skull and crossbones pictogram means acutely toxic: a small amount can poison or kill. The exclamation mark warns of a less severe hazard.',
        },
      ],
      lines: [
        { say: 'Your turn. A label must warn that swallowing even a few drops of a liquid could kill. Which symbol should its red-bordered diamond show? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, the skull and crossbones, which means acutely toxic. Choice A, the exclamation mark, is the common mix-up: it warns of a less severe hazard.', show: 'q.answer' },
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
            ['corrosion', '→', 'corrosive', '·', 'skull', '→', 'acutely toxic'],
            ['exclamation mark', '→', { text: 'less severe', on: true }],
            ['health hazard', '→', 'long-term', '·', 'environment', '→', 'water life'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The corrosion pictogram means corrosive, and the skull and crossbones means acutely toxic.', show: ['step', 'recap.0'] },
        { say: 'The exclamation mark means harmful or irritant, a less severe hazard than the skull.', show: 'recap.1' },
        { say: 'The health hazard pictogram warns of long-term harm, and the environment pictogram of harm to water life.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the two pictograms',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two pictograms', md: 'The skull is the more severe.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['skull', '→', 'small dose can kill', '·', '!', '→', { text: 'harmful or irritant', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two pictograms. The skull and crossbones warns that a small amount can kill.', show: ['end', 'ans.0'] },
        { say: 'The exclamation mark warns of harm that is real but less severe, like irritated skin or a harmful dose if swallowed. So the skull warns of the greater danger. In part three, you will learn how to work safely in the laboratory. See you there!' },
      ],
    },
  ],
};

export default video;
