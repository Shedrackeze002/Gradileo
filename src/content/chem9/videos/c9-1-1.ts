import type { Explainer } from '@/video/script.ts';
import { goldFoilShots } from './lib/c9-scatter.ts';

const foil = goldFoilShots('g');

const video: Explainer = {
  id: 'c9-1-1',
  lessonId: 'c9-1-1',
  title: 'Inside the Atom',
  style: 'paper',
  thumbnail: 'parts',
  summary:
    'An atom has a tiny, dense nucleus of protons and neutrons, with electrons in shells around it. Equal numbers of protons and electrons make an atom neutral. Models of the atom changed with evidence, and the gold foil experiment showed that an atom is mostly empty space around a small positive nucleus.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Inside the atom', md: 'Alpha particles are fired at a thin sheet of gold.', question: 'Why do almost all of them pass straight through?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['alpha particles', '→', 'gold foil', '→', '?']] },
      ],
      lines: [
        { say: 'In Grade 8 you met atoms as the smallest particles of an element, and it is tempting to picture them as solid little balls.', show: 'hook' },
        { say: 'Over a hundred years ago, scientists fired tiny alpha particles at a sheet of gold only a few atoms thick.', show: 'x' },
        { say: 'Almost all of them passed straight through, as if nothing were there. Why?', show: 'hook.question' },
        { say: 'By the end of this video, you will know the three particles inside every atom, and how scientists worked out the structure of something far too small to see.' },
      ],
    },
    {
      chapter: 'Three particles',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'three particles' },
        {
          kind: 'table',
          id: 'parts',
          head: ['Particle', 'Relative charge', 'Relative mass', 'Where it is'],
          rows: [
            ['proton', '+1', '1', 'nucleus'],
            ['neutron', '0', '1', 'nucleus'],
            ['electron', '−1', 'about $\\dfrac{1}{2000}$', 'shells'],
          ],
        },
        { kind: 'callout', id: 'neutral', tone: 'key', title: 'No overall charge', md: 'An atom has the **same number of protons and electrons**, so the charges cancel.' },
      ],
      lines: [
        { say: 'At the centre of every atom is a tiny, dense nucleus. It holds two kinds of particle.', show: ['step', 'parts'] },
        { say: 'Protons have a charge of plus one and a mass of one.', show: 'parts.0', focus: 'parts.0' },
        { say: 'Neutrons have the same mass, one, but no charge at all. They are neutral, which is where the name comes from.', show: 'parts.1', focus: 'parts.1' },
        { say: 'Around the nucleus, electrons move in shells. Each has a charge of minus one, but a mass of only about one two-thousandth. So almost all the mass of an atom is in its nucleus.', show: 'parts.2', focus: 'parts.2' },
        { say: 'An atom has the same number of protons and electrons, so the plus and minus charges cancel, and the atom has no overall charge.', show: 'neutral' },
      ],
    },
    {
      chapter: 'How the model changed',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'how the model changed' },
        {
          kind: 'table',
          id: 'models',
          head: ['Year', 'Scientist', 'Model'],
          rows: [
            ['about 1803', 'Dalton', 'solid spheres'],
            ['1897', 'Thomson', 'plum pudding'],
            ['1911', 'Rutherford', 'tiny positive nucleus'],
            ['1913', 'Bohr', 'electrons in shells'],
          ],
        },
        { kind: 'callout', id: 'foil', tone: 'definition', title: 'The gold foil experiment', md: 'Most alpha particles went **straight through** the gold; a very few **bounced back**.' },
      ],
      lines: [
        { say: 'Nobody can see inside an atom, so scientists build models, and change them when new evidence does not fit.', show: ['step', 'models'] },
        { say: 'Around eighteen oh three, John Dalton pictured atoms as solid spheres that could not be divided.', show: 'models.0', focus: 'models.0' },
        { say: 'In eighteen ninety-seven, J. J. Thomson discovered the electron. His plum pudding model was a ball of positive charge with electrons scattered through it.', show: 'models.1', focus: 'models.1' },
        { say: 'Then Ernest Rutherford’s team fired positive alpha particles at very thin gold foil. Most went straight through, so most of an atom is empty space. But a very few bounced back.', show: 'foil' },
        { say: 'Only a tiny, dense, positive centre could throw an alpha particle back. So in nineteen eleven, Rutherford proposed the nucleus.', show: 'models.2', focus: 'models.2' },
        { say: 'In nineteen thirteen, Niels Bohr put the electrons in fixed shells, and in nineteen thirty-two, James Chadwick found the neutron.', show: 'models.3', focus: 'models.3' },
      ],
    },
    {
      chapter: 'The gold foil, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the gold foil, up close' }, foil],
      lines: [
        { say: 'Here is Rutherford’s experiment up close. On the left, a source fires alpha particles at a sheet of gold foil only a few atoms thick.', show: ['step', 'g', 'g.labels'] },
        { say: 'Let’s fire them, one at a time. Each alpha particle flies straight at the gold, and almost every one goes straight through, as if nothing were in the way.', play: 'g.first', show: 'g.count' },
        { say: 'Keep firing. Now and then one is pushed off to the side. And very rarely, one comes straight back towards the source.', play: 'g.rest' },
        { say: 'Here is why. Each gold atom is mostly empty space, with almost all of its mass in a tiny nucleus at its centre. The nucleus is positive, so it pushes the positive alpha particles away.', show: 'g.atoms' },
        { say: 'Most alpha particles never come near a nucleus, so they go straight through. Only one aimed almost straight at a nucleus is pushed back.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'In the gold foil experiment, what did the few alpha particles that bounced back show?',
          choices: ['electrons are negative', 'there is a tiny, dense, positive nucleus', 'atoms are solid spheres', 'neutrons have no charge'],
          answer: 1,
          working: 'Spread-out positive charge could only nudge an alpha particle. Throwing it back needs a small, dense, positive centre.',
        },
      ],
      lines: [
        { say: 'Your turn. In the gold foil experiment, what did the few alpha particles that bounced back show? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Charge spread thinly through the atom could only nudge a fast alpha particle. To throw it straight back, the positive charge must be packed into a tiny, dense nucleus.', show: 'q.answer' },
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
            ['nucleus', '→', 'protons + neutrons', '·', 'shells', '→', 'electrons'],
            ['protons', '=', 'electrons', '→', 'no overall charge'],
            ['Dalton', '→', 'Thomson', '→', 'Rutherford', '→', 'Bohr'],
            ['atom', '→', { text: 'mostly empty space', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Protons and neutrons sit in the nucleus, and electrons move in shells around it.', show: ['step', 'recap.0'] },
        { say: 'An atom has equal numbers of protons and electrons, so it has no overall charge.', show: 'recap.1' },
        { say: 'The model of the atom changed as new evidence arrived, from Dalton’s spheres to Bohr’s shells.', show: 'recap.2' },
        { say: 'And the gold foil experiment showed that an atom is mostly empty space, with a tiny positive nucleus.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the gold foil',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the gold foil', md: 'An atom is mostly empty space.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['most pass through', '→', 'empty space'], ['a few bounce back', '→', { text: 'tiny positive nucleus', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the gold foil. Most alpha particles passed through because an atom is mostly empty space.', show: ['end', 'ans.0'] },
        { say: 'A very few bounced almost straight back, which showed that nearly all of the atom’s mass is packed into a tiny, positive nucleus at its centre. Next, you will learn to count the particles in any atom.', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
