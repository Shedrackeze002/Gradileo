import type { AtomsEl, Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { ballAtom, pointer } from './lib/c10-2-figures.ts';

// A lithium atom: 3 protons and 4 neutrons in the nucleus, and electrons arranged 2,1, with
// pointers naming a proton, a neutron, the nucleus and an electron.
const lithium = () =>
  figure(
    'atom',
    [
      ballAtom({ protons: 3, neutrons: 4, shells: [2, 1] }),
      pointer({ id: 'proton', from: [-0.52, 0.3], to: [-3.3, 1.9], tex: '\\text{proton}', place: 'above', tone: 'opp' }),
      pointer({ id: 'neutron', from: [-0.52, -0.3], to: [-3.3, -1.9], tex: '\\text{neutron}', place: 'below' }),
      pointer({ id: 'nucleus', from: [0.75, 0.45], to: [3.3, 1.9], tex: '\\text{nucleus}', place: 'above' }),
      pointer({ id: 'electron', from: [1.2, -2.6], to: [2.9, -3.3], tex: '\\text{electron}', place: 'below', tone: 'adj' }),
    ],
    520,
  );

/** The lithium atom alive (src/video/atoms.ts): its three electrons circling in their two shells. */
const liveLithium: AtomsEl = {
  kind: 'atoms',
  id: 'live',
  span: [6, 4.4],
  atoms: [{ id: 'li', symbol: 'Li', protons: 3, electrons: 0, at: [3, 2.2], tone: 'opp', name: 'lithium' }],
  clips: { fill: { phases: [{ dur: 0.5 }, { dur: 3.5, fill: { li: 3 } }, { dur: 1 }] } },
  poster: 'fill',
  height: 460,
};

const video: Explainer = {
  id: 'c10-2-1',
  lessonId: 'c10-2-1',
  title: 'Inside the Atom, Part 1: Three Particles',
  style: 'paper',
  thumbnailTitle: 'Three Particles',
  thumbnail: 'atom',
  summary:
    'Atoms are made of protons, neutrons and electrons. Protons (charge +1, mass 1) and neutrons (no charge, mass 1) sit in the tiny nucleus, while electrons (charge −1, mass about 1/1836) move in shells around it, so almost all the mass of an atom is in its nucleus.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Inside the atom', md: 'A carbon atom has 6 protons, 6 neutrons and 6 electrons.', question: 'Where is almost all of its mass?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['6 protons', '·', '6 neutrons', '·', '6 electrons']] },
      ],
      lines: [
        { say: 'Everything you can touch, from the water in a glass to the air in your lungs, is made of atoms, and atoms are built from even smaller particles.', show: 'hook' },
        { say: 'A carbon atom, for example, has six protons, six neutrons and six electrons.', show: 'x' },
        { say: 'The electrons fill most of the atom’s space. So where is almost all of its mass?', show: 'hook.question' },
        { say: 'By the end of this part, you will know what each particle is like: where it sits, its charge, and its mass.' },
      ],
    },
    {
      chapter: 'Protons, neutrons and electrons',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'protons, neutrons and electrons' }, lithium()],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Atom', md: 'The smallest particle of an element that still has the chemical properties of that element.' },
        { kind: 'callout', id: 'nuc', tone: 'definition', title: 'Nucleus', md: 'The tiny, dense centre of an atom. It holds the **protons** and the **neutrons**.' },
      ],
      lines: [
        { say: 'An atom is the smallest particle of an element that still has the chemical properties of that element.', show: ['step', 'def'] },
        { say: 'Atoms are made of three kinds of smaller particle: protons, neutrons and electrons. Here is an atom of lithium.', show: ['atom.protons', 'atom.neutrons', 'atom.shell-1', 'atom.shell-2'] },
        { say: 'At the centre is the nucleus. It holds the protons, in orange, and the neutrons, in grey.', show: ['nuc', 'atom.nucleus', 'atom.proton', 'atom.neutron'], focus: ['atom.protons', 'atom.neutrons'] },
        { say: 'The electrons, the blue dots, move around the nucleus in regions called shells.', show: 'atom.electron', focus: ['atom.shell-1', 'atom.shell-2'] },
        { say: 'This atom has three protons, four neutrons and three electrons. Only the commonest kind of hydrogen atom has no neutron.', focus: 'atom' },
      ],
    },
    {
      chapter: 'The atom, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'the atom, up close' }, liveLithium],
      lines: [
        { say: 'Now let’s watch a lithium atom up close. The nucleus sits at the centre, holding almost all of the atom’s mass.', show: ['step', 'live', 'live.labels'] },
        { say: 'Here come its three electrons. They never sit still: they race around the nucleus, two in the first shell and one in the second.', play: 'live.fill', show: 'live.arrangement' },
      ],
    },
    {
      chapter: 'Charge and mass',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'charge and mass' },
        {
          kind: 'table',
          id: 't',
          head: ['Particle', 'Relative charge', 'Relative mass', 'Where it is found'],
          rows: [
            ['[[opp:proton]]', '$+1$', '$1$', 'in the nucleus'],
            ['neutron', '$0$ (no charge)', '$1$', 'in the nucleus'],
            ['[[adj:electron]]', '$-1$', 'about $\\tfrac{1}{1836}$', 'in shells around the nucleus'],
          ],
        },
        { kind: 'callout', id: 'tip', tone: 'tip', title: 'Remembering the charges', md: '**P**rotons are **p**ositive, **n**eutrons are **n**eutral, and electrons are negative.' },
      ],
      lines: [
        { show: 'step', say: 'These particles are far too small to weigh in grams, so chemists compare them with one another.' },
        { say: 'A proton is given a relative mass of one, and its charge is called plus one. Protons are found in the nucleus.', show: 't.0', focus: 't.0' },
        { say: 'A neutron also has a relative mass of one, but no charge at all. Neutrons are in the nucleus too.', show: 't.1', focus: 't.1' },
        { say: 'An electron has a charge of minus one, and a relative mass of only about one over 1,836. Electrons move in shells around the nucleus.', show: 't.2', focus: 't.2' },
        { say: 'To remember them: protons are positive, neutrons are neutral, and electrons are negative.', show: 'tip', focus: 't' },
      ],
    },
    {
      chapter: 'Where the mass is',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'where the mass is' }, lithium()],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['Protons and neutrons have almost the same mass.', 'An electron is about $1836$ times lighter.', 'So almost all the mass of an atom is in its **nucleus**.'],
        },
        { kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['17 + 18 = 35', '17 \\times \\tfrac{1}{1836} \\approx 0.009'] },
      ],
      lines: [
        { say: 'Protons and neutrons have almost the same mass, and an electron is about 1,836 times lighter.', show: ['step', 'atom.protons', 'atom.neutrons', 'atom.shell-1', 'atom.shell-2', 'b.0', 'b.1'] },
        { say: 'Both heavy particles are in the nucleus, so almost all the mass of an atom is there, even though the nucleus is tiny.', show: ['b.2', 'atom.nucleus'], focus: ['atom.protons', 'atom.neutrons', 'b.2'] },
        { say: 'An electron’s mass is tiny, but not zero. An atom with seventeen protons, eighteen neutrons and seventeen electrons has a relative mass of seventeen plus eighteen: thirty-five.', show: 'm.0', focus: 'm.0' },
        { say: 'Its electrons add only about zero point zero zero nine, so we usually leave them out.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A particle in an atom has a relative mass of $1$ and no charge. Which particle is it, and where is it found?',
          choices: ['A proton, in the nucleus', 'An electron, in a shell around the nucleus', 'A neutron, in a shell around the nucleus', 'A neutron, in the nucleus'],
          answer: 3,
          working: 'Protons and neutrons both have a relative mass of $1$, but only the neutron has no charge. Neutrons are found in the nucleus, with the protons.',
        },
      ],
      lines: [
        { say: 'Your turn. A particle in an atom has a relative mass of one, and no charge. Which particle is it, and where is it found? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D: a neutron, in the nucleus. Protons and neutrons both have a mass of one, but only the neutron has no charge. Choice C puts it in the wrong place.', show: 'q.answer' },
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
            ['p +1, mass 1', '·', 'n 0, mass 1', '·', 'e −1, almost 0'],
            ['mass', '→', { text: 'in the nucleus', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A tiny, dense nucleus holds the protons and neutrons, and electrons move in shells around it.', show: ['step', 'recap.0'] },
        { say: 'A proton has a charge of plus one, a neutron has no charge, and both have a mass of one. An electron has a charge of minus one, and almost no mass.', show: 'recap.1' },
        { say: 'So almost all the mass is in the nucleus.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to carbon',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to carbon', md: 'The electrons weigh almost nothing.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['nucleus', '→', '12 of the 12 mass units'], ['electrons', '→', { text: 'about 1/1800 each', on: true }]] },
      ],
      lines: [
        { say: 'Now back to carbon. Its six protons and six neutrons each have a mass of one, so the tiny nucleus holds a mass of twelve.', show: ['end', 'ans.0'] },
        { say: 'An electron has only about one eighteen-hundredth of that mass, so even though the electrons fill the space, almost all of the mass is in the nucleus. In part two, you will see how we know the nucleus is tiny, and why an atom has no overall charge. See you there!', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
