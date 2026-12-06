import type { Explainer } from '@/video/script.ts';
import { diluting } from './lib/c20-particles.ts';

const video: Explainer = {
  id: 'c20-3-3-c',
  lessonId: 'c20-3-3',
  title: 'Percent Concentration and Parts per Million, Part 3: Parts per Million',
  style: 'paper',
  thumbnailTitle: 'Parts per Million',
  thumbnail: false,
  summary:
    'For very dilute solutions, chemists use parts per million: the mass of solute divided by the mass of solution, both in the same unit, times one million. A 180 g sample holding 0.0021 g of lead has 11.7 ppm of lead.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Parts per million', md: '0.0040 g of lead in 2.0 kg of water.', question: 'How do we say how much lead that is?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['0.0040 g lead', '·', '2.0 kg water']] },
      ],
      lines: [
        { say: 'Swimming-pool water may hold only a few milligrams of chlorine in each litre, and drinking water even less of an impurity such as lead.', show: 'hook' },
        { say: 'A sample of two point nought kilograms of water holds nought point nought nought four nought grams of lead.', show: 'x' },
        { say: 'As a percentage, that is a tiny, awkward number. Is there a better way to say it?', show: 'hook.question' },
        { say: 'By the end of this part, you will know why chemists use parts per million, and how to calculate it.' },
      ],
    },
    {
      chapter: 'A few among many',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'a few among many' }, diluting('dl', { start: 10, unit: 'mL', from: 0.2, n: 4 })],
      lines: [
        { say: 'Here are four solute particles in a small volume of water.', show: ['step', 'dl', 'dl.labels', 'dl.volume', 'dl.key'] },
        { say: 'Add water, and the same four particles spread through five times the volume.', play: 'dl.dilute' },
        { say: 'In real samples the solute can be so spread out that only a few particles in every million are solute. Percentages become tiny, so we count parts per million instead.' },
      ],
    },
    {
      chapter: 'Tiny percentages',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'tiny percentages' },
        { kind: 'text', id: 't', size: 'md', align: 'center', md: '$2\\ \\text{mg}$ of solute in a litre of water:' },
        { kind: 'math', id: 'm', size: 'xl', lines: ['0.0002\\%', '= 2\\ \\text{ppm}'] },
      ],
      lines: [
        { say: 'As percentages, these concentrations are awkwardly small numbers. Two milligrams in a litre of water is only zero point zero zero zero two percent.', show: ['step', 't', 'm.0'], focus: 'm.0' },
        { say: 'Chemists use parts per million instead, which turns them into everyday numbers. The same water holds two parts per million.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Parts per million',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'parts per million' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Parts per million', md: 'Grams of solute per million grams of solution, with both masses in the **same unit**:' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: [
            '\\text{ppm} = \\dfrac{\\text{mass of solute}}{\\text{mass of solution}} \\times 10^6',
            '1\\ \\text{ppm}\\text{: } 1\\ \\text{g in } 1\\,000\\,000\\ \\text{g, or } 1\\ \\text{mg in } 1\\ \\text{kg}',
            '1\\ \\text{ppm} = 1000\\ \\text{ppb}',
          ],
        },
      ],
      lines: [
        { say: 'Parts per million are grams of solute per million grams of solution. Divide the mass of solute by the mass of solution, with both in the same unit, and multiply by ten to the sixth.', show: ['step', 'def', 'm.0'], focus: 'm.0' },
        { say: 'So one part per million is the same ratio as one gram in a million grams, or one milligram in one kilogram.', show: 'm.1', focus: 'm.1' },
        { say: 'For even smaller amounts, chemists use parts per billion. One part per million is one thousand parts per billion.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'A weighed sample',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a weighed sample' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'A $180\\ \\text{g}$ sample of soil water contains $0.0021\\ \\text{g}$ of lead. What is the concentration in parts per million, to the nearest tenth?' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['\\text{ppm} = \\dfrac{\\text{mass of solute}}{\\text{mass of solution}} \\times 10^6', '= \\dfrac{0.0021\\ \\text{g}}{180\\ \\text{g}} \\times 10^6 = 11.67', '\\approx 11.7\\ \\text{ppm}'],
        },
      ],
      lines: [
        { say: 'Example. A one hundred eighty gram sample of soil water contains zero point zero zero two one grams of lead. What is the concentration in parts per million, to the nearest tenth?', show: ['step', 'q'] },
        { say: 'The sample was weighed, so use the definition with the two masses.', show: 'm.0', focus: 'm.0' },
        { say: 'Both masses are in grams. Zero point zero zero two one divided by one hundred eighty, times ten to the sixth, is eleven point six seven.', show: 'm.1', focus: 'm.1' },
        { say: 'Rounded, the sample holds eleven point seven parts per million of lead.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Same units, and a million',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'same units, and a million' },
        { kind: 'callout', id: 'mis', tone: 'mistake', title: 'Same units, and the factor of a million', md: 'Change both masses to the **same unit** first: $2.1\\ \\text{mg}$ in $180\\ \\text{g}$ is $0.0021\\ \\text{g}$ in $180\\ \\text{g}$. Then multiply by $10^6$.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\dfrac{0.0021}{180} = 0.0000117 \\quad \\bad{\\text{a plain fraction, not ppm}}'] },
      ],
      lines: [
        { say: 'Two things to watch. First, both masses must be in the same unit before you divide. Two point one milligrams in one hundred eighty grams is zero point zero zero two one grams in one hundred eighty grams.', show: ['step', 'mis'] },
        { say: 'Second, remember to multiply by ten to the sixth. The division on its own gives about zero point zero zero zero zero one one seven. That is the concentration as a plain fraction, not in parts per million.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A $250\\ \\text{g}$ sample of water contains $0.0040\\ \\text{g}$ of copper. What is the concentration of copper in parts per million? Parts per million are grams of solute per million grams of solution.',
          choices: ['$0.000016\\ \\text{ppm}$', '$1.6\\ \\text{ppm}$', '$16\\ \\text{ppm}$', '$160\\ \\text{ppm}$'],
          answer: 2,
          working: '$\\dfrac{0.0040\\ \\text{g}}{250\\ \\text{g}} \\times 10^6 = 16\\ \\text{ppm}$',
        },
      ],
      lines: [
        { say: 'Your turn. A two hundred fifty gram sample of water contains zero point zero zero four zero grams of copper. What is the concentration of copper in parts per million? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. Zero point zero zero four zero divided by two hundred fifty, times ten to the sixth, is sixteen parts per million. Choice A is the plain fraction, without the factor of a million.', show: 'q.answer' },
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
            ['very dilute', '→', 'ppm'],
            ['ppm', '=', 'solute ÷ solution × 10⁶'],
            ['1 ppm', '=', '1 mg per kg'],
            ['no × 10⁶', '→', { text: 'a plain fraction', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Parts per million suit very dilute solutions, where a percentage would be a tiny number.', show: ['step', 'recap.0'] },
        { say: 'Parts per million is the mass of solute over the mass of solution, both in the same unit, times ten to the sixth.', show: 'recap.1' },
        { say: 'One part per million is one gram in a million grams, or one milligram in one kilogram.', show: 'recap.2' },
        { say: 'And without the factor of a million, the answer is a plain fraction.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the lead',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the lead', md: 'Same units, then times a million.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['0.0040 ÷ 2000 × 10⁶', '=', { text: '2.0 ppm', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the lead. Put both masses in grams: nought point nought nought four nought over two thousand.', show: ['end', 'ans.0'] },
        { say: 'Times a million, that is two point nought parts per million, a much easier number than nought point nought nought nought two percent. In part four, you will use a quicker rule for water samples, in milligrams per litre. See you there!' },
      ],
    },
  ],
};

export default video;
