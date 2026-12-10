import type { Explainer } from '@/video/script.ts';
import { meltTogether } from '../../chem10/videos/lib/c10-particles.ts';

const video: Explainer = {
  id: 'cx-8-1',
  lessonId: 'cx-8-1',
  title: 'Periodicity: Trends Across Period 3',
  style: 'paper',
  thumbnail: false,
  summary:
    'Across Period 3 the nuclear charge rises while the shielding stays the same, so atoms get smaller and first ionisation energy generally rises, with dips at aluminium and sulfur. Melting points follow structure: metallic sodium to aluminium rise, giant covalent silicon is highest, and simple molecular phosphorus, sulfur and chlorine are low, set by van der Waals forces.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Trends across Period 3', md: 'Sodium to argon.', question: 'Why do they change so much?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Na', '→', 'Mg', '→', 'Al', '→', 'Si', '→', '…', '→', 'Ar']] },
      ],
      lines: [
        { say: 'Walk along Period three, from sodium to argon, and the elements change completely.', show: 'hook' },
        { say: 'A soft metal, a hard grey solid, a yellow powder, a green gas.', show: 'x' },
        { say: 'What causes the pattern?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will explain trends in radius, ionisation energy and melting point.' },
      ],
    },
    {
      chapter: 'Radius and ionisation energy',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'radius and ionisation energy' },
        { kind: 'bullets', id: 'b', items: ['Nuclear charge rises; shielding stays the same', 'So atomic radius falls', 'So first ionisation energy generally rises', 'Dips at Al (3p electron) and S (paired 3p electrons)'] },
      ],
      lines: [
        { say: 'Across the period, each element has one more proton, but its outer electrons stay in the third shell, with the same inner electrons shielding them.', show: ['step', 'b.0'] },
        { say: 'So the bigger nuclear charge pulls the outer electrons closer, and the atoms get smaller.', show: 'b.1' },
        { say: 'For the same reason, the first ionisation energy generally rises.', show: 'b.2' },
        { say: 'There are two small dips. Aluminium’s outer electron is in the three p sub-shell, and sulfur has two electrons paired in one orbital, which repel.', caption: 'There are two small dips. Aluminium’s outer electron is in the 3p sub-shell, and sulfur has two electrons paired in one orbital, which repel.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Melting points',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'melting points' },
        { kind: 'table', id: 't', head: ['Element', 'Structure', 'Melting point'], rows: [['Na, Mg, Al', 'metallic', 'rising: 98, 650, 660 °C'], ['Si', 'giant covalent', 'highest: 1414 °C'], ['P, S, Cl', 'simple molecular', 'low: 44, 115, −101 °C'], ['Ar', 'single atoms', 'lowest: −189 °C']] },
      ],
      lines: [
        { show: 'step', say: 'Melting points follow the structure of each element.' },
        { say: 'Sodium, magnesium and aluminium are metallic. Their ions get smaller and more charged, with more delocalised electrons, so the bonding gets stronger and the melting point rises.', show: 't.0', focus: 't.0' },
        { say: 'Silicon is giant covalent. Melting it breaks many strong covalent bonds, so it melts highest of all, at fourteen hundred fourteen degrees.', caption: 'Silicon is giant covalent. Melting it breaks many strong covalent bonds, so it melts highest of all, at 1414 °C.', show: 't.1', focus: 't.1' },
        { say: 'Phosphorus, sulfur and chlorine are simple molecules, held only by weak van der Waals forces. Sulfur’s rings of eight atoms are the biggest, so it melts highest of the three.', show: 't.2', focus: 't.2' },
        { say: 'And argon is single atoms, with the weakest forces of all.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Melting side by side',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'melting side by side' }, meltTogether(
          'mt',
          [
            { id: 'na', label: 'sodium', bond: 1, tone: 'opp' },
            { id: 'al', label: 'aluminium', bond: 2.6, tone: 'theta' },
            { id: 'si', label: 'silicon', bond: 6, tone: 'good' },
            { id: 's', label: 'sulfur', bond: 1.2, tone: 'hyp' },
          ],
          1,
          360,
        )],
      lines: [
        { say: 'Here are four Period three elements, warmed side by side.', show: ['step', 'mt', 'mt.labels', 'mt.thermo'] },
        { say: 'Sodium melts first, then sulfur, then aluminium, with its stronger metallic bonding. Silicon, held by strong covalent bonds all through, is still solid at the end.', play: 'mt.warm' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'No covalent bonds break', md: 'When sulfur melts, the S–S bonds inside each $\\ce{S8}$ ring stay intact. Only the weak forces **between** molecules are overcome.' }],
      lines: [{ say: 'A common mistake is to say that melting sulfur breaks covalent bonds. The bonds inside each ring stay intact. Only the weak forces between the molecules are overcome.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which Period 3 element has the highest melting point, and why?',
          choices: ['Aluminium: it has the most delocalised electrons', 'Silicon: many strong covalent bonds must break', 'Sulfur: its $\\ce{S8}$ molecules are large', 'Argon: it has the most protons'],
          answer: 1,
          working: 'Silicon has a **giant covalent** structure, so melting it breaks many strong covalent bonds.',
        },
      ],
      lines: [
        { say: 'Your turn. Which Period three element has the highest melting point, and why? Pause the video and try it.', caption: 'Your turn. Which Period 3 element has the highest melting point, and why? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Silicon is giant covalent, so many strong covalent bonds must break before it melts.', show: 'q.answer' },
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
            ['radius', '↓', '·', 'first IE', '↑'],
            ['dips', '→', 'Al', '·', 'S'],
            ['Na → Al', '→', 'mp rises'],
            ['Si', '→', 'highest', '·', 'molecules', '→', { text: 'low', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Across Period three, the atomic radius falls and the first ionisation energy rises.', caption: 'So, to recap. Across Period 3, the atomic radius falls and the first ionisation energy rises.', show: ['step', 'recap.0'] },
        { say: 'The ionisation energy dips at aluminium and at sulfur.', show: 'recap.1' },
        { say: 'Metallic melting points rise from sodium to aluminium.', show: 'recap.2' },
        { say: 'And giant covalent silicon melts highest, while the simple molecules melt low.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to Period three',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to Period three', md: 'More protons, same shell.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['nuclear charge', '↑', '→', { text: 'pulls tighter', on: true }]] },
      ],
      lines: [
        { say: 'Now back to Period three. Each step adds a proton but no new shell, so the outer electrons are pulled in tighter.', show: ['end', 'ans.0'] },
        { say: 'That one change shrinks the atoms and raises the energy needed to remove an electron.' },
      ],
    },
  ],
};

export default video;
