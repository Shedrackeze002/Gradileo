import type { Explainer } from '@/video/script.ts';
import { nuclei } from '../../chem10/videos/lib/c10-equations.ts';

const video: Explainer = {
  id: 'c9-1-2',
  lessonId: 'c9-1-2',
  title: 'Atomic Number, Mass Number and Isotopes',
  style: 'paper',
  thumbnail: 'iso',
  summary:
    'The atomic number is the number of protons, and in an atom it also gives the number of electrons. The mass number is protons plus neutrons, so neutrons are mass number minus atomic number. Isotopes have the same number of protons but different numbers of neutrons, and react in the same way.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Atomic number and mass number', md: 'Carbon-12 and carbon-14.', question: 'If both are carbon, what makes one heavier?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['carbon-12', '·', 'carbon-14', '·', '6 protons each']] },
      ],
      lines: [
        { say: 'Every carbon atom has six protons. That is what makes it carbon.', show: 'hook' },
        { say: 'But some carbon atoms have a mass of twelve, and a few have a mass of fourteen.', show: 'x' },
        { say: 'They are the same element. So what makes one heavier than the other?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to count the protons, neutrons and electrons in any atom, and explain why some atoms of an element are heavier.' },
      ],
    },
    {
      chapter: 'Two nuclei, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'two nuclei, up close' }, nuclei('nu', [{ label: 'carbon-12', p: 6, n: 6 }, { label: 'carbon-14', p: 6, n: 8 }])],
      lines: [
        { say: 'Here are the protons and neutrons of two carbon nuclei, still apart.', show: ['step', 'nu'] },
        { say: 'Watch each nucleus come together. Both have six protons, so both are carbon, with atomic number six.', play: 'nu.build' },
        { say: 'But the first has six neutrons and the second has eight, so their mass numbers are twelve and fourteen. Same element, different numbers of neutrons: they are isotopes.' },
      ],
    },
    {
      chapter: 'Two numbers',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'two numbers' },
        { kind: 'math', id: 'na', size: 'xl', lines: ['^{23}_{11}\\text{Na}'] },
        {
          kind: 'table',
          id: 'rules',
          head: ['To find', 'Use'],
          rows: [
            ['protons', 'atomic number'],
            ['electrons (in an atom)', 'atomic number'],
            ['neutrons', 'mass number − atomic number'],
          ],
        },
      ],
      lines: [
        { say: 'The atomic number is the number of protons. It decides which element an atom is: every atom with eleven protons is sodium.', show: ['step', 'na'] },
        { say: 'The mass number is the number of protons plus neutrons. Electrons are so light that they are left out. The mass number is written on top, and the atomic number below.' },
        { say: 'So to find the protons, read the atomic number. This sodium atom has eleven.', show: ['rules', 'rules.0'], focus: 'rules.0' },
        { say: 'In an atom, electrons equal protons, so there are eleven electrons too.', show: 'rules.1', focus: 'rules.1' },
        { say: 'And neutrons are the mass number take away the atomic number: twenty-three take away eleven is twelve neutrons.', show: 'rules.2', focus: 'rules.2' },
      ],
    },
    {
      chapter: 'Isotopes',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'isotopes' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Isotopes', md: 'Atoms of the same element with the **same number of protons** but **different numbers of neutrons**.' },
        {
          kind: 'table',
          id: 'iso',
          head: ['Isotope', 'Protons', 'Neutrons', 'Mass number'],
          rows: [
            ['carbon-12', '6', '6', '12'],
            ['carbon-14', '6', '8', '14'],
            ['chlorine-35', '17', '18', '35'],
            ['chlorine-37', '17', '20', '37'],
          ],
        },
      ],
      lines: [
        { say: 'Isotopes are atoms of the same element with the same number of protons, but different numbers of neutrons. So they have different mass numbers.', show: ['step', 'def'] },
        { say: 'Carbon-twelve has six protons and six neutrons. Carbon-fourteen has six protons but eight neutrons.', show: ['iso', 'iso.0', 'iso.1'], focus: 'iso.1' },
        { say: 'Chlorine has two common isotopes too: chlorine-thirty-five with eighteen neutrons, and chlorine-thirty-seven with twenty.', show: ['iso.2', 'iso.3'], focus: 'iso.3' },
        { say: 'Isotopes have the same number of electrons, and reactions involve electrons, so isotopes react in exactly the same way. Only their masses differ. Carbon-fourteen is slightly radioactive, which lets scientists date ancient wood and bone.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Potassium has atomic number 19 and mass number 39. How many neutrons are in the atom?',
          choices: ['19', '39', '58', '20'],
          answer: 3,
          working: 'Neutrons = mass number − atomic number = 39 − 19 = 20.',
        },
      ],
      lines: [
        { say: 'Your turn. Potassium has atomic number nineteen and mass number thirty-nine. How many neutrons are in the atom? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Neutrons are the mass number take away the atomic number: thirty-nine take away nineteen is twenty.', show: 'q.answer' },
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
            ['atomic number', '=', 'protons', '=', 'electrons'],
            ['mass number', '=', 'protons + neutrons'],
            ['neutrons', '=', 'mass number − atomic number'],
            ['isotopes', '→', 'same protons', '·', { text: 'different neutrons', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The atomic number is the number of protons, and in an atom it is also the number of electrons.', show: ['step', 'recap.0'] },
        { say: 'The mass number is protons plus neutrons.', show: 'recap.1' },
        { say: 'So neutrons are the mass number take away the atomic number.', show: 'recap.2' },
        { say: 'And isotopes have the same number of protons but different numbers of neutrons, so they react in the same way.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to carbon',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to carbon', md: 'The extra mass is two extra neutrons.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['carbon-12', '→', '12 − 6 = 6 neutrons'], ['carbon-14', '→', '14 − 6 =', { text: '8 neutrons', on: true }]] },
      ],
      lines: [
        { say: 'Now back to carbon. Both atoms have six protons, so the difference must be in the neutrons.', show: ['end', 'ans.0'] },
        { say: 'Carbon-twelve has twelve take away six, which is six neutrons, and carbon-fourteen has eight. They are isotopes of carbon, and they react in exactly the same way. Next, you will see how electrons are arranged in shells.', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
