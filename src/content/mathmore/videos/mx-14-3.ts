import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { boxPlot } from './lib/mx-figures.ts';

const X = (v: number) => ((v - 10) / 60) * 12;

const video: Explainer = {
  id: 'mx-14-3',
  lessonId: 'mx-14-3',
  title: 'Outliers and Cleaning Data',
  style: 'paper',
  thumbnail: 'b',
  summary: 'An outlier is a value very different from the rest: beyond Q1 − 1.5 × IQR or Q3 + 1.5 × IQR, or more than 2 standard deviations from the mean. With Q1 = 30 and Q3 = 42 the limits are 12 and 60, so 63 is an outlier. Cleaning data removes errors: take the value out of the totals and reduce n, so 20 values with mean 15 and an error of 35 give a new mean of 265 ÷ 19 ≈ 13.9.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Outliers and cleaning data', md: 'An adult height of 17.4 metres.', question: 'What should we do with it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['17.4 m', '→', 'an error', '·', '−60 °C in July', '→', 'a faulty sensor']] },
      ],
      lines: [
        { say: 'A list of adult heights includes one of seventeen point four metres.', show: 'hook' },
        { say: 'A weather station records minus sixty degrees in July.', show: 'x' },
        { say: 'Values like these can pull the mean and standard deviation a long way. So what should we do with them?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to spot outliers with two rules, and clean data properly.' },
      ],
    },
    {
      chapter: 'Finding outliers',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'finding outliers' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Outlier', md: 'A value very different from the rest of the data. Two common rules:' },
        { kind: 'bullets', id: 'r', items: ['more than $1.5 \\times \\text{IQR}$ below $Q_1$ or above $Q_3$;', 'more than $2$ (or $3$) standard deviations from the mean.'] },
      ],
      lines: [
        { say: 'An outlier is a value that is very different from the rest of the data. Two rules are common, and a question will say which one to use.', show: ['step', 'def'] },
        { say: 'The first: a value is an outlier if it is more than one and a half times the interquartile range below the lower quartile, or above the upper quartile.', show: 'r.0', focus: 'r.0' },
        { say: 'The second: a value is an outlier if it is more than two, or three, standard deviations from the mean.', show: 'r.1', focus: 'r.1' },
      ],
    },
    {
      chapter: 'The 1.5 × IQR rule',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'the 1.5 × IQR rule' },
        figure('b', [
          boxPlot({ plots: [{ min: 22, q1: 30, median: 35, q3: 42, max: 58 }], min: 10, max: 70, step: 10, length: 12 }),
          {
            points: { L1: [X(12), 0.6], L2: [X(12), 2.9], U1: [X(60), 0.6], U2: [X(60), 2.9], O: [X(63), 1.6] },
            items: [
              { kind: 'line', id: 'lo', from: 'L1', to: 'L2', tone: 'bad', dashed: true, group: 'lim' },
              { kind: 'line', id: 'hi', from: 'U1', to: 'U2', tone: 'bad', dashed: true, group: 'lim' },
              { kind: 'label', id: 'lol', at: 'L2', tex: '12', tone: 'bad', place: 'above', group: 'lim' },
              { kind: 'label', id: 'hil', at: 'U2', tex: '60', tone: 'bad', place: 'above', group: 'lim' },
              { kind: 'label', id: 'out', at: 'O', tex: '63', tone: 'theta', place: 'above right', dot: true },
            ],
          },
        ], 320),
      ],
      right: [
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{IQR} = 42 - 30 = 12', '1.5 \\times 12 = 18', '30 - 18 = 12', '42 + 18 = 60', '63 > 60: \\text{ an outlier}'] },
      ],
      lines: [
        { say: 'For a data set, the lower quartile is thirty and the upper quartile is forty two. Is sixty three an outlier?', show: ['step', 'b.axis', 'b.p0-box', 'b.p0-med', 'b.p0-lw', 'b.p0-rw', 'b.out'] },
        { say: 'The interquartile range is forty two minus thirty, which is twelve, and one and a half times twelve is eighteen.', show: ['m.0', 'm.1'], focus: 'm.1' },
        { say: 'Measure eighteen out from each quartile. The lower limit is thirty minus eighteen, twelve, and the upper limit is forty two plus eighteen, sixty.', show: ['m.2', 'm.3', 'b.lim'], focus: ['m.2', 'm.3', 'b.lim'] },
        { say: 'Sixty three is beyond sixty, so it is an outlier. The limits are measured from the quartiles, not from the median or the mean.', show: 'm.4', focus: ['m.4', 'b.out'] },
      ],
    },
    {
      chapter: 'Cleaning data',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'cleaning data' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Cleaning data', md: 'Removing values that are **errors**, and deciding what to do with outliers. A real outlier may be kept.' },
        { kind: 'text', id: 'q', md: '$20$ values have mean $15$. The value $35$ is a recording error and is removed.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['20 \\times 15 = 300', '300 - 35 = 265 \\text{ from } 19 \\text{ values}', '\\tfrac{265}{19} \\approx 13.9'] },
      ],
      lines: [
        { say: 'Cleaning data means removing values that are errors, such as impossible readings. An outlier that is a real value may be kept, depending on the context.', show: ['step', 'def'] },
        { say: 'Twenty values have mean fifteen. The value thirty five turns out to be a recording error, and is removed. Find the new mean.', show: 'q' },
        { say: 'First find the total: twenty times fifteen is three hundred.', show: 'm.0', focus: 'm.0' },
        { say: 'Take out the error: three hundred minus thirty five is two hundred sixty five, now from nineteen values.', show: 'm.1', focus: 'm.1' },
        { say: 'So the new mean is two hundred sixty five over nineteen, about thirteen point nine. Removing an outlier moves the mean a lot, but the median and quartiles hardly at all.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A data set has $Q_1 = 18$ and $Q_3 = 26$. Using the $1.5 \\times \\text{IQR}$ rule, which value is an outlier?',
          choices: ['$35$', '$8$', '$40$', '$30$'],
          answer: 2,
          working: 'IQR $= 8$ and $1.5 \\times 8 = 12$, so the limits are $6$ and $38$. Only $40$ is beyond them.',
        },
      ],
      lines: [
        { say: 'Your turn. A data set has a lower quartile of eighteen and an upper quartile of twenty six. Using the one and a half times IQR rule, which value is an outlier? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C. The interquartile range is eight, and one and a half times eight is twelve. So the limits are six and thirty eight, and only forty is beyond them.', show: 'q.answer' },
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
            ['outlier', '→', 'beyond a quartile by 1.5 × IQR'],
            ['or', '→', 'more than 2σ from the mean'],
            ['errors', '→', 'remove', '·', 'real outliers', '→', { text: 'may keep', on: true }],
            ['remove a value', '→', 'from the totals', '·', 'n − 1'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. An outlier lies more than one and a half times the IQR beyond a quartile.', show: ['step', 'recap.0'] },
        { say: 'Or, by the other rule, more than two standard deviations from the mean.', show: 'recap.1' },
        { say: 'Cleaning data removes errors, while real outliers may be kept.', show: 'recap.2' },
        { say: 'And to remove a value, take it out of the totals and reduce n by one.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the height',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the height', md: 'An impossible value is an error, so remove it.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['17.4 m', '→', 'probably 1.74 m', '→', { text: 'remove or correct', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the height. Nobody is seventeen point four metres tall, so this is an error, probably one point seven four with the decimal point in the wrong place.', show: ['end', 'ans.0'] },
        { say: 'An error like this should be removed, or corrected if we are sure what was meant, before the mean and standard deviation are found.' },
        { say: 'But an unusual value that is real, such as a very tall basketball player, is part of the data, and may be kept. In the next lesson, we meet discrete random variables. See you there!' },
      ],
    },
  ],
};

export default video;
