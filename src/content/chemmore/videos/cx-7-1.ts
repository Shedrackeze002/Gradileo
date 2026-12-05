import type { Explainer } from '@/video/script.ts';
import { timeOfFlight } from './lib/cx-motion.ts';

const video: Explainer = {
  id: 'cx-7-1',
  lessonId: 'cx-7-1',
  title: 'Time of Flight Mass Spectrometry',
  style: 'paper',
  thumbnail: false,
  summary:
    'A time of flight mass spectrometer turns a sample into positive ions, gives them all the same kinetic energy, lets them drift along a tube and detects them. Lighter ions arrive first. Each peak in a spectrum is an isotope, and its height is its abundance, so the relative atomic mass is the abundance-weighted mean of the isotope masses.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Mass spectrometry', md: 'Chlorine has two isotopes.', question: 'How do we know?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['³⁵Cl', '·', '³⁷Cl', '→', 'race']] },
      ],
      lines: [
        { say: 'How do chemists know that chlorine is a mixture of two isotopes?', show: 'hook' },
        { say: 'They turn its atoms into ions, and race them down a tube.', show: 'x' },
        { say: 'How does a race reveal the isotopes?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will see how a time of flight mass spectrometer works.' },
      ],
    },
    {
      chapter: 'The four stages',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the four stages' },
        { kind: 'table', id: 't', head: ['Stage', 'What happens'], rows: [['Ionisation', 'The sample is turned into positive ions'], ['Acceleration', 'An electric field gives every ion the same kinetic energy'], ['Ion drift', 'Lighter ions move faster along the tube, so they separate'], ['Detection', 'Each ion gains an electron, making a current']] },
      ],
      lines: [
        { show: 'step', say: 'The instrument works in four stages, all under a vacuum, so the ions do not bump into air molecules.' },
        { say: 'First, ionisation. The sample is turned into positive ions.', show: 't.0', focus: 't.0' },
        { say: 'Second, acceleration. An electric field gives every ion the same kinetic energy.', show: 't.1', focus: 't.1' },
        { say: 'Third, ion drift. With the same kinetic energy, a light ion must move faster than a heavy one, so the lighter ions pull ahead.', show: 't.2', focus: 't.2' },
        { say: 'Fourth, detection. Each ion picks up an electron at the detector, making a current. The bigger the current, the more ions of that mass.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Making the ions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'making the ions' },
        { kind: 'bullets', id: 'b', items: ['Electrospray: each molecule gains a proton, giving $\\ce{XH+}$', 'Electron impact: an electron is knocked out, giving $\\ce{X+}$'] },
        { kind: 'math', id: 'm', size: 'md', lines: ['t \\propto \\sqrt{m}'] },
      ],
      lines: [
        { say: 'In electrospray ionisation, the sample is sprayed from a charged needle, and each molecule gains a proton. It is gentle, so big molecules stay whole, and the ion is one mass unit heavier than the molecule.', show: ['step', 'b.0'] },
        { say: 'In electron impact, fast electrons knock an electron out of each particle. This often breaks molecules into fragments.', show: 'b.1' },
        { say: 'Because every ion has the same kinetic energy, the time of flight is proportional to the square root of the mass.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'The race, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the race, up close' }, timeOfFlight('tof')],
      lines: [
        { say: 'Here are two ions with the same charge, racing down the tube: one of mass twenty five, and one of mass one hundred.', show: ['step', 'tof', 'tof.clock'] },
        { say: 'The electric field pushes both with the same force over the same short distance, so both gain the same kinetic energy. The light one leaves at two metres per second, the heavy one at only one.', play: 'tof.push' },
        { say: 'Then they drift to the detector. The lighter ion arrives at five point two five seconds, and the heavier one at ten point five: four times the mass takes twice the time.', caption: 'Then they drift to the detector. The lighter ion arrives at 5.25 s, and the heavier one at 10.5 s: four times the mass takes twice the time.', play: 'tof.drift' },
      ],
    },
    {
      chapter: 'Relative atomic mass',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'relative atomic mass' },
        { kind: 'math', id: 'm', size: 'md', lines: ['A_r = \\dfrac{\\sum(\\text{mass} \\times \\text{abundance})}{\\sum \\text{abundance}}', 'A_r = \\dfrac{(63 \\times 69.2) + (65 \\times 30.8)}{100} = 63.62'] },
      ],
      lines: [
        { show: 'step', say: 'Each peak in the spectrum of an element is one isotope. Its position gives the mass, and its height gives the abundance.' },
        { say: 'The relative atomic mass is the mean mass, weighted by abundance. Multiply each mass by its abundance, add them up, and divide by the total abundance.', show: 'm.0', focus: 'm.0' },
        { say: 'Copper is sixty nine point two percent copper sixty-three and thirty point eight percent copper sixty-five. That gives sixty-three point six two.', caption: 'Copper is 69.2% copper-63 and 30.8% copper-65. That gives 63.62.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Divide by the right total', md: 'When the abundances are peak heights, such as 3 and 1, divide by their **sum**, 4, not by 100.' }],
      lines: [{ say: 'A common mistake is to divide by a hundred when the abundances are peak heights. If the heights are three and one, divide by their sum, four.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Chlorine’s mass spectrum has peaks at 35 and 37, with heights 3 and 1. What is its relative atomic mass?',
          choices: ['36.0', '35.5', '35.0', '36.5'],
          answer: 1,
          working: '$\\dfrac{(35 \\times 3) + (37 \\times 1)}{3 + 1} = \\dfrac{142}{4} = 35.5$',
        },
      ],
      lines: [
        { say: 'Your turn. Chlorine’s mass spectrum has peaks at thirty-five and thirty-seven, with heights three and one. What is its relative atomic mass? Pause the video and try it.', caption: 'Your turn. Chlorine’s mass spectrum has peaks at 35 and 37, with heights 3 and 1. What is its relative atomic mass? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, thirty-five point five. Thirty-five times three, plus thirty-seven, is one hundred forty-two. Divide by four.', caption: 'The answer is B, 35.5. 35 × 3, plus 37, is 142. Divide by 4.', show: 'q.answer' },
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
            ['ionise', '→', 'accelerate', '→', 'drift', '→', 'detect'],
            ['same KE', '→', 'lighter first'],
            ['electrospray', '→', '+H⁺', '·', 'impact', '→', '−e⁻'],
            ['Ar', '=', { text: 'weighted mean', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A time of flight mass spectrometer ionises, accelerates, lets the ions drift, and detects them.', show: ['step', 'recap.0'] },
        { say: 'Every ion gets the same kinetic energy, so the lighter ones arrive first.', show: 'recap.1' },
        { say: 'Electrospray adds a proton, and electron impact knocks out an electron.', show: 'recap.2' },
        { say: 'And the relative atomic mass is the mean of the isotope masses, weighted by their abundances.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to chlorine',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to chlorine', md: 'Two arrival times.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['75% ³⁵Cl', '+', '25% ³⁷Cl', '→', { text: 'Ar = 35.5', on: true }]] },
      ],
      lines: [
        { say: 'Now back to chlorine. Its ions arrive at two different times, so there must be two masses.', show: ['end', 'ans.0'] },
        { say: 'Three quarters arrive as chlorine-thirty-five, so the weighted mean is thirty-five point five.' },
      ],
    },
  ],
};

export default video;
