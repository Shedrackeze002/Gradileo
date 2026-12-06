import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { link, tag, water } from './lib/c20-1b-figures.ts';
import { sameTemperature } from './lib/c20-particles.ts';

// A water molecule (centre, with its two lone pairs) and four neighbours: two whose hydrogen atoms
// point at its lone pairs, and two whose oxygen atoms take its hydrogen atoms. Each hydrogen bond
// is a dashed green line.
const hbonds = () =>
  figure('m', [
    link({ id: 'hb1', from: 'w1-H2', to: 'w0-O' }),
    link({ id: 'hb2', from: 'w2-H1', to: 'w0-O' }),
    link({ id: 'hb3', from: 'w0-H1', to: 'w3-O' }),
    link({ id: 'hb4', from: 'w0-H2', to: 'w4-O' }),
    water({ name: 'w0', at: [0, 0], lone: true, group: 'mol' }),
    water({ name: 'w1', at: [-2.401, 3.073], turn: -14.25, group: 'mol' }),
    water({ name: 'w2', at: [2.401, 3.073], turn: 14.25, group: 'mol' }),
    water({ name: 'w3', at: [-2.846, -2.204], turn: -14.25, group: 'mol' }),
    water({ name: 'w4', at: [2.846, -2.204], turn: 14.25, group: 'mol' }),
    tag({ id: 'plus', at: [1.4, -1.25], tex: '\\delta^+', tone: 'opp', place: 'below left' }),
    tag({ id: 'minus', at: [3.2, -1.75], tex: '\\delta^-', tone: 'adj', place: 'above right' }),
  ]);

const video: Explainer = {
  id: 'c20-1-8-c',
  lessonId: 'c20-1-8',
  title: 'Intermolecular Forces, Part 3: Hydrogen Bonds',
  style: 'paper',
  thumbnailTitle: 'Hydrogen Bonds',
  thumbnail: 'm',
  summary:
    'A hydrogen bond is the attraction between a hydrogen atom bonded directly to N, O or F and a lone pair on an N, O or F atom of another molecule; for molecules of similar size it is the strongest of the three intermolecular forces. Water, ammonia, hydrogen fluoride and methanol form hydrogen bonds, and the forces add up: London forces for all molecules, dipole–dipole forces for polar ones, and hydrogen bonds as well for H on N, O or F.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Hydrogen bonds', md: 'Water clings to itself far more than its size suggests.', question: 'What special attraction does it have?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['H₂O', '→', 'small', '·', 'sticky']] },
      ],
      lines: [
        { say: 'Water molecules cling to each other far more tightly than their size suggests.', show: 'hook' },
        { say: 'It takes a lot of energy to boil water, and insects can walk on its surface.', show: 'x' },
        { say: 'So what special attraction does water have?', show: 'hook.question' },
        { say: 'By the end of this part, you will see when hydrogen bonds form, and how strong they are.' },
      ],
    },
    {
      chapter: 'Hydrogen on N, O or F',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'hydrogen on N, O or F' }, hbonds()],
      right: [
        { kind: 'text', id: 'en', size: 'md', md: 'Electronegativity: N $3.0$, O $3.4$, F $4.0$.' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Hydrogen bond', md: 'The attraction between H bonded directly to N, O or F in one molecule and a lone pair on an N, O or F atom of another molecule.' },
      ],
      lines: [
        { say: 'Something special happens when hydrogen is bonded directly to nitrogen, oxygen or fluorine. These atoms are so electronegative that they pull the shared electrons well away from the small hydrogen atom, leaving it strongly delta plus.', caption: 'Something special happens when hydrogen is bonded directly to nitrogen, oxygen or fluorine. These atoms are so electronegative that they pull the shared electrons well away from the small hydrogen atom, leaving it strongly δ+.', show: ['step', 'm.w0-mol', 'm.w0-lp1', 'm.w0-lp2', 'm.plus', 'en'], focus: 'm.plus' },
        { say: 'That hydrogen is strongly attracted to a lone pair on a nitrogen, oxygen or fluorine atom of a neighbouring molecule. This attraction is called a hydrogen bond.', show: ['m.w4-mol', 'm.minus', 'm.hb4', 'def'], focus: 'm.hb4' },
        { say: 'For molecules of similar size, hydrogen bonds are the strongest of the three intermolecular forces.' },
      ],
    },
    {
      chapter: 'Water and hydrogen sulfide',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'water and hydrogen sulfide' },
        sameTemperature('ws', 0.55, [
          { id: 's', label: 'hydrogen sulfide, H₂S', bond: 0.5, tone: 'theta' },
          { id: 'w', label: 'water, H₂O', bond: 1.3, tone: 'adj' },
        ], 400),
      ],
      lines: [
        { say: 'See what hydrogen bonds do. Here are hydrogen sulfide and water at room temperature, each ball standing for a molecule. A hydrogen sulfide molecule even has more electrons than a water molecule.', show: ['step', 'ws', 'ws.labels', 'ws.thermo'] },
        { say: 'Yet hydrogen sulfide is a gas: its molecules fly freely apart. Water molecules are held by hydrogen bonds as well, so at the same temperature they cling together as a liquid.', focus: 'ws.w' },
      ],
    },
    {
      chapter: 'Up to four per water molecule',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'up to four per water molecule' }, hbonds()],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['Water, ammonia, hydrogen fluoride and methanol form hydrogen bonds.', 'Each water molecule can form **up to four**.', 'A hydrogen bond is an intermolecular force, much weaker than a covalent bond.'],
        },
      ],
      lines: [
        { say: 'Water, ammonia, hydrogen fluoride and methanol all form hydrogen bonds.', show: ['step', 'm.w0-mol', 'm.w0-lp1', 'm.w0-lp2', 'b.0'] },
        { say: 'Each water molecule can form up to four: two through its hydrogen atoms, and two through the lone pairs on its oxygen.', show: ['m.w1-mol', 'm.w2-mol', 'm.w3-mol', 'm.w4-mol', 'm.hb1', 'm.hb2', 'm.hb3', 'm.hb4', 'b.1'], focus: ['m.hb1', 'm.hb2', 'm.hb3', 'm.hb4'] },
        { say: 'Despite its name, a hydrogen bond is an intermolecular force, not a covalent bond. It is much weaker than the covalent oxygen–hydrogen bond inside a water molecule.', show: 'b.2', focus: 'b.2' },
      ],
    },
    {
      chapter: 'Not every hydrogen',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'not every hydrogen' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: '“It contains hydrogen, so it forms hydrogen bonds”', md: 'The hydrogen must be bonded **directly to N, O or F**. $\\ce{CH4}$, $\\ce{H2S}$ and $\\ce{HCl}$ contain hydrogen but form no hydrogen bonds.' },
        { kind: 'text', id: 'meoh', size: 'md', align: 'center', md: 'In methanol, $\\ce{CH3OH}$, only the H on the O forms hydrogen bonds; the three on the C cannot.' },
      ],
      lines: [
        { say: 'Watch out: the hydrogen must be bonded directly to nitrogen, oxygen or fluorine. Methane, hydrogen sulfide and hydrogen chloride all contain hydrogen, but they form no hydrogen bonds.', show: ['step', 'oops'] },
        { say: 'In methanol, C H three O H, only the hydrogen on the oxygen can form hydrogen bonds. The three on the carbon cannot.', caption: 'In methanol, CH₃OH, only the hydrogen on the oxygen can form hydrogen bonds. The three on the carbon cannot.', show: 'meoh' },
      ],
    },
    {
      chapter: 'The forces add up',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'the forces add up' },
        {
          kind: 'table',
          id: 't',
          head: ['Substance', 'Polar?', 'H bonded to N, O or F?', 'Forces between its molecules'],
          rows: [
            ['$\\ce{CH4}$', 'no', 'no', 'London dispersion forces'],
            ['$\\ce{HCl}$', 'yes', 'no', 'London and dipole–dipole forces'],
            ['$\\ce{NH3}$', 'yes', 'yes', 'London, dipole–dipole and hydrogen bonds'],
          ],
        },
      ],
      lines: [
        { show: 'step', say: 'The forces add up. Every molecule has London dispersion forces. Polar molecules also have dipole–dipole forces, and molecules with hydrogen on nitrogen, oxygen or fluorine have hydrogen bonds as well.' },
        { say: 'Methane has London forces only. Hydrogen chloride has London and dipole–dipole forces.', show: ['t.0', 't.1'], focus: ['t.0', 't.1'] },
        { say: 'And ammonia has all three. It is trigonal pyramidal, so it is polar, and each hydrogen is bonded to nitrogen, which has a lone pair.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which intermolecular forces act between molecules of methanol, $\\ce{CH3OH}$? (It is polar.)',
          choices: ['London dispersion forces, dipole–dipole forces and hydrogen bonds', 'London dispersion forces and dipole–dipole forces only', 'Hydrogen bonds only', 'London dispersion forces only'],
          answer: 0,
          working: 'London forces act between all molecules. Methanol is polar, so dipole–dipole forces act too. Its H on the O is bonded directly to oxygen, so it forms hydrogen bonds as well.',
        },
      ],
      lines: [
        { say: 'Your turn. Which intermolecular forces act between molecules of methanol? It is polar. Pause the video and try it.', caption: 'Your turn. Which intermolecular forces act between molecules of methanol, CH₃OH? It is polar. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A: all three. London forces act between all molecules, methanol is polar, and its hydrogen on the oxygen forms hydrogen bonds. Choice C forgets that the other forces are still there.', show: 'q.answer' },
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
            ['H on N, O, F', '→', 'lone pair on N, O, F'],
            ['strongest of the three', '·', 'weaker than covalent'],
            ['forces', '→', { text: 'add up', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A hydrogen bond forms when hydrogen bonded to nitrogen, oxygen or fluorine is attracted to a lone pair on one of those atoms in another molecule.', show: ['step', 'recap.0'] },
        { say: 'It is the strongest of the three forces for molecules of similar size, but much weaker than a covalent bond.', show: 'recap.1' },
        { say: 'And the forces add up.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to water',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to water', md: 'Water makes hydrogen bonds.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['O—H ··· O', '→', { text: 'up to 4 per molecule', on: true }]] },
      ],
      lines: [
        { say: 'Now back to water. Its hydrogens are bonded to oxygen, so they are strongly delta plus, and they are attracted to lone pairs on neighbouring oxygens. These are hydrogen bonds.', show: ['end', 'ans.0'] },
        { say: 'Each water molecule can make up to four of them, which is why water holds together so tightly for such a small molecule. In part four, you will use them to compare boiling points. See you there!' },
      ],
    },
  ],
};

export default video;
