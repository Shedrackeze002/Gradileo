import type { Explainer } from '@/video/script.ts';
import { diffusion, squeeze } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-1-b',
  lessonId: 'c10-1-1',
  title: 'States of Matter and the Particle Model, Part 2: Explaining Properties',
  style: 'paper',
  thumbnailTitle: 'Explaining Properties',
  thumbnail: 'd',
  summary:
    'The particle model explains why a gas can be compressed but a liquid hardly at all, why liquids flow and take the shape of their container, why solids keep their shape, and why smells spread by diffusion. Particles never grow or shrink: only the spaces between them change.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Properties of the three states', md: 'A sealed syringe of air, and one of water.', question: 'Why does only the air squash?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['syringe of air', '·', 'syringe of water']] },
      ],
      lines: [
        { say: 'Push in the plunger of a sealed syringe of air, and it moves a long way.', show: 'hook' },
        { say: 'Try the same with a syringe of water, and it will not move at all.', show: 'x' },
        { say: 'Both are fluids, sealed in the same syringe. So why does only the air squash?', show: 'hook.question' },
        { say: 'By the end of this part, you will use the particle model to explain the properties of solids, liquids and gases.' },
      ],
    },
    {
      chapter: 'Compressing a gas',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'compressing a gas' }, squeeze('sy', 380)],
      right: [
        { kind: 'callout', id: 'gas', tone: 'key', title: 'Gases can be compressed', md: 'Their particles are **far apart**, with empty space between them.' },
        { kind: 'callout', id: 'liq', tone: 'key', title: 'Liquids hardly compress', md: 'Their particles are **already touching**, with almost no space between them.' },
      ],
      lines: [
        { say: 'Here are a solid, a liquid and a gas, each sealed under a piston like the plunger of a syringe. In the gas, the particles are far apart, with empty space between them.', show: ['step', 'sy', 'sy.labels'], focus: 'sy.g' },
        { say: 'Now push each piston down with the same push. The gas squashes easily: its particles are squeezed closer together, into that empty space. That is why a gas can be compressed.', play: 'sy.push', show: 'gas' },
        { say: 'The liquid hardly moves. Its particles are already touching, so there is almost no space to push them into.', show: 'liq', focus: 'sy.l' },
        { say: 'Solids hardly compress either, for the same reason: their particles are already touching.', focus: 'sy.s' },
      ],
    },
    {
      chapter: 'Shape, volume and flow',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'shape, volume and flow' },
        {
          kind: 'table',
          id: 't',
          head: ['', 'Solid', 'Liquid', 'Gas'],
          rows: [
            ['Shape', 'fixed', 'takes the shape of its container', 'fills its whole container'],
            ['Volume', 'fixed', 'fixed', 'not fixed: fills the container'],
            ['Compressed?', 'no', 'hardly at all', 'yes, easily'],
            ['Flows?', 'no', 'yes', 'yes'],
          ],
        },
      ],
      lines: [
        { say: 'The same idea explains every property in this table. A solid keeps its shape and does not flow, because its particles are held in fixed positions.', show: ['step', 't'], focus: 't' },
        { say: 'A liquid flows and takes the shape of its container, because its particles can slide past one another. But it keeps a fixed volume, because the particles stay close together.', focus: ['t.0', 't.1', 't.3'] },
        { say: 'A gas flows too, and spreads out to fill every part of its container, because nothing holds its particles together.', focus: ['t.0', 't.1'] },
      ],
    },
    {
      chapter: 'Diffusion',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'diffusion' }, diffusion('d', 440)],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Diffusion', md: 'The spreading of particles from where there are **many** to where there are **few**.' },
        { kind: 'bullets', id: 'ex', items: ['A smell spreads across a room in a few minutes.', 'A drop of food colouring takes far longer to spread through still water.', 'Gas particles move faster, and have more space to move into.'] },
      ],
      lines: [
        { say: 'Particles that are always moving spread out. The spreading of particles from where there are many to where there are few is called diffusion.', show: ['step', 'def'] },
        { say: 'Here are two gases and two liquids, each pair kept apart by a wall. Watch as the walls lift. Nobody stirs them: the particles spread out by their own movement.', show: ['d', 'd.labels'], play: 'd.lift' },
        { say: 'The gases mix far faster than the liquids. In the same way, a smell spreads across a room in a few minutes, but a drop of food colouring takes far longer to spread through a glass of still water.', show: ['ex.0', 'ex.1'], focus: 'd.g' },
        { say: 'The difference is that gas particles move faster, and have much more space to move into.', show: 'ex.2' },
      ],
    },
    {
      chapter: 'Particles never change size',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'particles never change size' }, squeeze('sq', 380)],
      right: [{ kind: 'callout', id: 'oops', tone: 'mistake', title: 'Particles do not grow or shrink', md: 'Compress a gas, and the **spaces** between its particles get smaller, not the particles. Heat a solid, and its particles **vibrate more** and push one another slightly further apart; they do not get bigger.' }],
      lines: [
        { say: 'Watch the gas being squeezed again. Its particles stay just as big as before. When a gas is compressed, its particles do not get smaller. The spaces between them do.', show: ['step', 'sq', 'sq.labels', 'oops'], play: 'sq.push', focus: 'sq.g' },
        { say: 'In the same way, when a solid is heated and expands, its particles do not get bigger. They vibrate more, and push one another slightly further apart.', focus: 'sq' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Why does a liquid take the shape of its container? Use the particle model.',
          choices: [
            'Its particles are far apart, with a lot of space between them.',
            'Its particles are held in fixed positions by strong forces.',
            'Its particles grow larger to fill the container.',
            'Its particles are not held in fixed positions, so they can slide past one another.',
          ],
          answer: 3,
          working: 'Liquid particles stay close together but can move over one another, so the liquid flows into the shape of its container.',
        },
      ],
      lines: [
        { say: 'Your turn. Why does a liquid take the shape of its container? Use the particle model. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Liquid particles are not held in place, so they slide past one another into the shape of the container. Choice A describes a gas, and particles never grow, so C is wrong.', show: 'q.answer' },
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
            ['gas', '→', 'far apart', '→', { text: 'compressible', on: true }],
            ['liquids', '→', 'flow', '·', 'solids', '→', 'keep shape'],
            ['diffusion', '→', 'many to few'],
            ['particles', '→', 'never grow or shrink'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Gases can be compressed because their particles are far apart. In liquids and solids, the particles are already touching.', show: ['step', 'recap.0'] },
        { say: 'Liquids flow because their particles slide past one another, and solids keep their shape because their particles are held in place.', show: 'recap.1' },
        { say: 'Diffusion is the spreading of particles from where there are many to where there are few.', show: 'recap.2' },
        { say: 'And particles never grow or shrink.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the syringes',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the syringes', md: 'Gas particles have space to move into.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['air', '→', 'gaps close up', '·', 'water', '→', { text: 'already touching', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the syringes. In the air, the particles are far apart, so pushing the plunger simply closes up the empty space between them.', show: ['end', 'ans.0'] },
        { say: 'In the water, the particles are already touching, and they cannot shrink, so there is nowhere for them to go and the plunger will not move. In part three, you will name the changes of state, and see which ones take in energy. See you there!' },
      ],
    },
  ],
};

export default video;
