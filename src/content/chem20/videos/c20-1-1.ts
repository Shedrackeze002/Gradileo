import type { AtomsEl, Explainer } from '@/video/script.ts';
import { atomShells } from '@/video/chem.ts';
import { figure } from '@/video/solids.ts';
import { tag } from './lib/c20-1a-figures.ts';

// A carbon atom (src/video/atoms.ts), its six electrons circling in two levels, 2 and 4.
const carbon: AtomsEl = {
  kind: 'atoms',
  id: 'c',
  span: [7, 7],
  atoms: [{ id: 'c', symbol: 'C', protons: 6, at: [3.5, 3.6], tone: 'theta', name: 'a carbon atom' }],
  clips: {},
  height: 460,
};

// Chlorine-35 and chlorine-37: the same protons and electrons, different neutrons.
const chlorine = figure(
  'cl',
  [
    atomShells({ name: 'a', at: [0, 0], protons: 17, neutrons: 18, shells: [2, 8, 7], r: 1.8, gap: 0.85 }),
    tag('a-name', [0, 5.1], '\\text{chlorine-35, }\\ce{^{35}_{17}Cl}'),
    tag('a-n', [0, -5.1], '35 - 17 = 18 \\text{ neutrons}', { tone: 'opp' }),
    atomShells({ name: 'b', at: [13, 0], protons: 17, neutrons: 20, shells: [2, 8, 7], r: 1.8, gap: 0.85 }),
    tag('b-name', [13, 5.1], '\\text{chlorine-37, }\\ce{^{37}_{17}Cl}'),
    tag('b-n', [13, -5.1], '37 - 17 = 20 \\text{ neutrons}', { tone: 'opp' }),
  ],
  420,
);

const video: Explainer = {
  id: 'c20-1-1',
  lessonId: 'c20-1-1',
  title: 'Atoms, Ions and the Periodic Table, Part 1: Inside an Atom',
  style: 'paper',
  thumbnailTitle: 'Inside an Atom',
  thumbnail: 'c',
  summary:
    'An atom has a nucleus of protons and neutrons, with electrons around it. The atomic number is the number of protons, a neutral atom has as many electrons as protons, and neutrons = mass number − atomic number, so iron-56 has 26 protons, 30 neutrons and 26 electrons. Isotopes, such as chlorine-35 and chlorine-37, have the same number of protons but different numbers of neutrons.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Inside the atom', md: 'Chlorine-35 and chlorine-37.', question: 'How can one element have two masses?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['³⁵Cl', '·', '³⁷Cl']] },
      ],
      lines: [
        { say: 'Everything around you, the air, the water you drink and your own body, is built from atoms.', show: 'hook' },
        { say: 'Chlorine comes as chlorine-thirty-five and chlorine-thirty-seven.', show: 'x' },
        { say: 'Both are chlorine, and both react the same way. So how can one element have two different masses?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to count the protons, neutrons and electrons in any atom, and explain isotopes.' },
      ],
    },
    {
      chapter: 'Three particles',
      layout: 'split',
      leftWidth: 480,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'three particles' }, carbon],
      right: [
        {
          kind: 'table',
          id: 't',
          head: ['Particle', 'Charge', 'Relative mass', 'Where'],
          rows: [
            ['proton', '$+1$', '$1$', 'nucleus'],
            ['neutron', '$0$', '$1$', 'nucleus'],
            ['electron', '$-1$', 'about $\\tfrac{1}{1836}$', 'around the nucleus'],
          ],
        },
      ],
      lines: [
        { say: 'An atom has a tiny, dense nucleus at its centre, surrounded by electrons. Here is a carbon atom.', show: ['step', 'c', 'c.labels'] },
        { say: 'A proton has a charge of plus one and a relative mass of one. It sits in the nucleus.', show: 't.0', focus: ['t.0', 'c'] },
        { say: 'A neutron has no charge, and also a relative mass of one. It is in the nucleus too.', show: 't.1', focus: ['t.1', 'c'] },
        { say: 'An electron has a charge of minus one, and moves around the nucleus in energy levels.', show: ['t.2', 'c.arrangement'], focus: ['t.2', 'c'] },
        { say: 'Electrons are so light that we leave them out when we count mass. Protons and neutrons carry almost all of it.', focus: 't' },
      ],
    },
    {
      chapter: 'Atomic number and mass number',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'atomic number and mass number' },
        { kind: 'callout', id: 'an', tone: 'definition', title: 'Atomic number', md: 'The number of **protons** in the nucleus. It identifies the element: every carbon atom has $6$ protons, and any atom with $6$ protons is carbon.' },
        { kind: 'callout', id: 'mn', tone: 'definition', title: 'Mass number', md: 'The number of **protons** plus the number of **neutrons** in the nucleus.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{neutral atom: electrons} = \\text{protons} = \\text{atomic number}', '\\text{neutrons} = \\text{mass number} - \\text{atomic number}'] },
      ],
      lines: [
        { say: 'The atomic number is the number of protons in the nucleus, and it identifies the element. Every carbon atom has six protons, and any atom with six protons is carbon.', show: ['step', 'an'] },
        { say: 'A neutral atom has no overall charge, so its electrons balance its protons. The electrons equal the protons, which equal the atomic number.', show: 'm.0', focus: 'm.0' },
        { say: 'The mass number is the protons plus the neutrons. So the neutrons are the mass number minus the atomic number.', show: ['mn', 'm.1'], focus: 'm.1' },
      ],
    },
    {
      chapter: 'Isotopes',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'isotopes' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Isotopes', md: 'Atoms of the same element (the same number of protons) with different numbers of neutrons, and so different mass numbers.' },
        chlorine,
      ],
      lines: [
        { say: 'Isotopes are atoms of the same element, with the same number of protons, but different numbers of neutrons, and so different mass numbers.', show: ['step', 'def'] },
        { say: 'An isotope is written as its name and mass number, such as chlorine-35, or as its symbol, with the mass number at the top left and the atomic number at the bottom left.', show: ['cl.a-name', 'cl.b-name'] },
        { say: 'Chlorine-35 has thirty-five minus seventeen, which is eighteen neutrons. Chlorine-37 has twenty.', show: ['cl.a-nucleus', 'cl.b-nucleus', 'cl.a-n', 'cl.b-n'], focus: ['cl.a-nucleus', 'cl.b-nucleus', 'cl.a-n', 'cl.b-n'] },
        { say: 'Both have seventeen protons and seventeen electrons, so both are chlorine, and both react in the same way.', show: ['cl.a-shell-1', 'cl.a-shell-2', 'cl.a-shell-3', 'cl.b-shell-1', 'cl.b-shell-2', 'cl.b-shell-3'], focus: 'cl' },
      ],
    },
    {
      chapter: 'Counting particles',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'counting particles' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'How many protons, neutrons and electrons are in a neutral atom of $\\ce{^{56}_{26}Fe}$?' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{protons} = 26', '\\text{neutrons} = 56 - 26 = 30', '\\text{electrons} = \\text{protons} = 26'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Mass number is not the atomic mass', md: 'The table’s atomic mass (about $35.5$ for chlorine) is an average over all the isotopes. To count neutrons, use the **mass number** of the isotope in the question.' },
      ],
      lines: [
        { say: 'How many protons, neutrons and electrons are in a neutral atom of iron, with mass number fifty-six and atomic number twenty-six?', show: ['step', 'q'] },
        { say: 'The bottom number, the atomic number, gives twenty-six protons.', show: 'm.0', focus: 'm.0' },
        { say: 'The top number is the mass number. The neutrons are fifty-six minus twenty-six: thirty.', show: 'm.1', focus: 'm.1' },
        { say: 'The atom is neutral, so it has twenty-six electrons.', show: 'm.2', focus: 'm.2' },
        { say: 'Watch out: the periodic table also gives an atomic mass, about thirty-five point five for chlorine. It is an average over the isotopes, so to count neutrons, use the mass number.', show: 'oops' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How many neutrons are in an atom of $\\ce{^{63}_{29}Cu}$?',
          choices: ['$29$', '$34$', '$63$', '$92$'],
          answer: 1,
          working: 'Neutrons $=$ mass number $-$ atomic number $= 63 - 29 = 34$.',
        },
      ],
      lines: [
        { say: 'Your turn. How many neutrons are in an atom of copper, with mass number sixty-three and atomic number twenty-nine? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, thirty-four. The neutrons are the mass number minus the atomic number: sixty-three minus twenty-nine is thirty-four. Choice A, twenty-nine, is the number of protons.', show: 'q.answer' },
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
            ['nucleus', '→', 'protons + neutrons', '·', 'electrons', '→', 'around it'],
            ['atomic number', '=', 'protons', '=', 'electrons'],
            ['neutrons', '=', 'mass number − atomic number'],
            ['isotopes', '→', 'same protons', '·', { text: 'different neutrons', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Protons and neutrons are in the nucleus, and electrons move around it.', show: ['step', 'recap.0'] },
        { say: 'The atomic number is the number of protons, and a neutral atom has as many electrons as protons.', show: 'recap.1' },
        { say: 'The neutrons are the mass number minus the atomic number.', show: 'recap.2' },
        { say: 'Isotopes have the same protons but different neutrons.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to chlorine',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to chlorine', md: 'The difference is in the neutrons.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['35 − 17', '=', '18 n', '·', '37 − 17', '=', { text: '20 n', on: true }]] },
      ],
      lines: [
        { say: 'Now back to chlorine. Both atoms have seventeen protons, which is what makes them chlorine.', show: ['end', 'ans.0'] },
        { say: 'Chlorine-thirty-five has eighteen neutrons and chlorine-thirty-seven has twenty. They are isotopes, with the same protons and electrons, so they react the same way. In part two, you will find an atom’s valence electrons from the periodic table. See you there!' },
      ],
    },
  ],
};

export default video;
