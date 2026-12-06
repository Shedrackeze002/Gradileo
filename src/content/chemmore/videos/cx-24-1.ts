import type { Explainer } from '@/video/script.ts';
import { saltDissolving } from '../../chem20/videos/lib/c20-particles.ts';
import { sparked } from '../../chem30/videos/lib/c30-particles.ts';

const video: Explainer = {
  id: 'cx-24-1',
  lessonId: 'cx-24-1',
  title: 'Free Energy and Equilibrium',
  style: 'paper',
  thumbnail: false,
  summary:
    'ΔG° = −RT ln K, so a negative ΔG° means K is greater than 1 and a positive one means K is less than 1. A favoured reaction with a high activation energy can be too slow to see: it is under kinetic control. Coupled reactions add their free energy changes, so a favoured reaction can drive one that is not, and whether a solid dissolves depends on the balance of three enthalpy changes and on the change in entropy.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Free energy and K', md: 'Favoured, and how far.', question: 'How are ΔG and K linked?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['ΔG°', '↔', 'K']] },
      ],
      lines: [
        { say: 'The sign of delta G tells you whether a reaction is favoured.', show: 'hook' },
        { say: 'The equilibrium constant tells you how far it goes.', show: 'x' },
        { say: 'How are the two connected?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will link delta G to K, and meet slow reactions, coupling and dissolving.' },
      ],
    },
    {
      chapter: 'Free energy and K',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'free energy and K' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\Delta G^\\circ = -RT\\ln K', '\\ln K = -\\dfrac{-10\\,000}{8.314 \\times 298} = 4.04', 'K = e^{4.04} = 57'] },
      ],
      lines: [
        { say: 'Delta G standard equals negative R T times the natural log of K, with R equal to eight point three one four joules per mole per kelvin. So a negative delta G gives K greater than one, and a positive delta G gives K less than one.', caption: 'ΔG° = −RT ln K, with R = 8.314 J mol⁻¹ K⁻¹. So a negative ΔG° gives K greater than 1, and a positive ΔG° gives K less than 1.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'A reaction has a delta G of negative ten kilojoules per mole at two hundred ninety-eight kelvin. Change it to joules, and the log of K is four point zero four.', caption: 'A reaction has ΔG° = −10.0 kJ/mol at 298 K. Change it to joules, and ln K = 4.04.', show: 'm.1', focus: 'm.1' },
        { say: 'So K is about fifty-seven. A few kilojoules either way changes K by a large factor.', caption: 'So K is about 57. A few kilojoules either way changes K by a large factor.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Favoured but slow, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'favoured but slow, up close' }, sparked('sk', { seed: 2 })],
      lines: [
        { say: 'Making water from hydrogen and oxygen has a large negative delta G, yet this mixture can sit for years. Here it is up close. The molecules collide all the time, but almost every collision is too gentle to react. Now a spark heats the mixture for a moment.', caption: 'Making water from hydrogen and oxygen has a large negative ΔG°, yet this mixture can sit for years. Here it is up close. The molecules collide all the time, but almost every collision is too gentle to react. Now a spark heats the mixture for a moment.', show: ['step', 'sk', 'sk.labels', 'sk.tally', 'sk.thermo'], play: 'sk.spark' },
        { say: 'The reaction takes off. It was favoured all along, but its activation energy was too high. Such a reaction is under kinetic control, and a mixture that is not changing is not necessarily at equilibrium.', focus: 'sk.tally' },
      ],
    },
    {
      chapter: 'Coupled reactions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'coupled reactions' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\text{glucose} + \\text{phosphate} \\to \\text{glucose 6-phosphate}\\quad +13.8', '\\text{ATP} + \\text{water} \\to \\text{ADP} + \\text{phosphate}\\quad {-30.5}', '\\Delta G^\\circ = 13.8 + (-30.5) = -16.7\\ \\text{kJ/mol}'] }],
      lines: [
        { say: 'A reaction that is not favoured can be driven by joining it to one that is. In a cell, adding phosphate to glucose has a delta G of plus thirteen point eight kilojoules per mole.', caption: 'A reaction that is not favoured can be driven by joining it to one that is. In a cell, adding phosphate to glucose has ΔG° = +13.8 kJ/mol.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Breaking down A T P has a delta G of minus thirty point five.', caption: 'Breaking down ATP has ΔG° = −30.5 kJ/mol.', show: 'm.1', focus: 'm.1' },
        { say: 'Coupled together, the free energy changes add up to minus sixteen point seven, so the coupled process is favoured.', caption: 'Coupled together, the free energy changes add up to −16.7 kJ/mol, so the coupled process is favoured.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Dissolving, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'dissolving, up close' }, { ...saltDissolving('sd'), key: true }],
      lines: [
        { say: 'Here is a crystal of sodium chloride dropped into water. Dissolving it has three steps.', show: ['step', 'sd', 'sd.labels', 'sd.key'] },
        { say: 'Separating the ions takes in energy, and so does making room among the water molecules. The ions’ attraction to the water gives energy out. Whether a salt dissolves depends on that balance, and on the rise in entropy as the ions spread out, which is why some salts dissolve even though it takes in heat.', caption: 'Separating the ions takes in energy, and so does making room among the water molecules. The ions’ attraction to the water gives energy out. Whether a salt dissolves depends on that balance, and on the rise in entropy as the ions spread out, which is why some salts dissolve even though it takes in heat.', play: 'sd.drop' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A reaction has $\\Delta G^\\circ = +20$ kJ/mol at 298 K. What can you say about $K$?',
          choices: ['$K > 1$', '$K < 1$', '$K = 1$', '$K$ is negative'],
          answer: 1,
          working: '$\\ln K = -\\dfrac{\\Delta G^\\circ}{RT}$ is negative, so $K$ is between 0 and 1: reactants are favoured.',
        },
      ],
      lines: [
        { say: 'Your turn. A reaction has a delta G of plus twenty kilojoules per mole. What can you say about its equilibrium constant? Pause the video and try it.', caption: 'Your turn. A reaction has ΔG° = +20 kJ/mol. What can you say about its equilibrium constant? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, K is less than one. A positive delta G makes the log of K negative, so the reactants are favoured.', caption: 'The answer is B, K is less than 1. A positive ΔG° makes ln K negative, so the reactants are favoured.', show: 'q.answer' },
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
            ['ΔG°', '=', '−RT ln K'],
            ['ΔG° < 0', '→', 'K > 1', '·', '> 0', '→', 'K < 1'],
            ['high Ea', '→', 'too slow', '·', 'kinetic control'],
            ['coupled', '→', { text: 'ΔG values add', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Delta G standard equals negative R T log K.', caption: 'So, to recap. ΔG° = −RT ln K.', show: ['step', 'recap.0'] },
        { say: 'A negative delta G means K is greater than one, and a positive one means K is less than one.', caption: 'A negative ΔG° means K is greater than 1, and a positive one means K is less than 1.', show: 'recap.1' },
        { say: 'A favoured reaction with a high activation energy can be too slow to see. It is under kinetic control.', show: 'recap.2' },
        { say: 'And coupled reactions add their free energy changes, so a favoured reaction can drive one that is not.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the link',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the link', md: 'One equation joins them.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['negative ΔG°', '→', { text: 'large K', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the link. The more negative delta G standard is, the larger K becomes.', show: ['end', 'ans.0'] },
        { say: 'But a favoured reaction can still be slow, which is why diamonds do not turn into graphite before your eyes.' },
      ],
    },
  ],
};

export default video;
