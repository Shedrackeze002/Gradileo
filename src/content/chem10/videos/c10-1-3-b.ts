import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { distillation, separatingFunnel } from './lib/c10-1-figures.ts';
import { magnetSand, still } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-1-3-b',
  lessonId: 'c10-1-3',
  title: 'Separating Mixtures, Part 2: Distillation and Other Methods',
  style: 'paper',
  thumbnailTitle: 'Distillation',
  thumbnail: 'd',
  summary:
    'Simple distillation boils a solution and condenses the vapour, collecting the pure solvent (the distillate). Fractional distillation separates liquids that mix, by boiling point: the lowest boiling point distils first. A magnet removes magnetic solids, a separating funnel separates liquids that do not mix, and decanting pours a liquid off a settled solid.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Distillation', md: 'Alcohol and water mix completely.', question: 'How can we separate them?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['ethanol 78 °C', '·', 'water 100 °C']] },
      ],
      lines: [
        { say: 'Crude oil is no use in a car until it has been separated into fuels, and sea water becomes drinkable if you boil it and catch the steam.', show: 'hook' },
        { say: 'Alcohol and water mix completely, so there is no layer to pour off and nothing to filter.', show: 'x' },
        { say: 'So how can we separate them?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to separate liquids by distillation, and you will meet three simpler methods.' },
      ],
    },
    {
      chapter: 'Simple distillation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'simple distillation' }, figure('d', [distillation()], 560)],
      lines: [
        { say: 'Simple distillation collects the pure solvent from a solution. The solution, here salt water, is boiled in a flask.', show: ['step', 'd.flask', 'd.solution', 'd.solution-l', 'd.flame', 'd.heat-l', 'd.thermo', 'd.thermo-l'] },
        { say: 'The vapour travels into the condenser: a tube cooled by cold water flowing around it.', show: ['d.tube', 'd.vapour', 'd.jacket', 'd.water-in', 'd.water-out', 'd.in-l', 'd.out-l', 'd.cond-l'], focus: 'd.jacket' },
        { say: 'There, the vapour condenses back into a liquid, called the distillate, which drips into a beaker.', show: ['d.beaker', 'd.drip', 'd.distillate', 'd.distillate-l'], focus: 'd.distillate' },
        { say: 'The dissolved salt has a much higher boiling point, so it stays behind in the flask. Distilling sea water gives pure water.', focus: 'd.solution' },
      ],
    },
    {
      chapter: 'Inside the still',
      layout: 'split',
      leftWidth: 640,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'inside the still' }, still('st', 400)],
      right: [{ kind: 'bullets', id: 'in', items: ['In the flask, the water **boils**.', 'In the condenser, the steam **condenses**.', 'The salt **stays** in the flask.'] }],
      lines: [
        { say: 'Let’s look at the particles. On the left is salt water in the heated flask, and on the right, the cold condenser.', show: ['step', 'st', 'st.labels'] },
        { say: 'As the flask is heated, the water particles speed up and escape as steam. The steam crosses into the condenser.', play: 'st.boil', show: 'in.0' },
        { say: 'In the cold condenser, the water particles slow down and stick together again: the steam condenses back into liquid water.', play: 'st.more', show: 'in.1' },
        { say: 'The salt particles never leave the flask, so the water collected is pure.', show: 'in.2', focus: 'st.a' },
      ],
    },
    {
      chapter: 'Fractional distillation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'fractional distillation' }, figure('fd', [distillation({ column: true, solution: '\\text{ethanol and water}', distillate: '\\text{ethanol}' })], 560)],
      lines: [
        { say: 'Fractional distillation separates liquids that mix completely but have different boiling points, such as ethanol, which boils at seventy-eight degrees Celsius, and water, at one hundred.', show: ['step', 'fd'] },
        { say: 'A tall fractionating column above the flask helps to separate the vapours.', focus: ['fd.flask', 'fd.beads'] },
        { say: 'The liquid with the lowest boiling point reaches the top of the column, and distils over first. Here, that is ethanol. As the temperature rises, the next liquid follows.', focus: 'fd.distillate' },
        { say: 'Fractional distillation separates crude oil into fuels, and liquid air into nitrogen and oxygen.', focus: 'fd' },
      ],
    },
    {
      chapter: 'A magnet',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'a magnet' }, magnetSand('mg', 360)],
      right: [{ kind: 'callout', id: 'mag', tone: 'key', title: 'A magnet', md: 'Pulls **iron** or **steel** out of a mixture with non-magnetic solids.' }],
      lines: [
        { say: 'Some mixtures need simpler methods. A magnet pulls iron or steel out of a mixture with non-magnetic solids. Here are iron filings, in pink, mixed with sand.', show: ['step', 'mg', 'mg.labels', 'mag'] },
        { say: 'Hold a magnet over them. The iron is pulled up out of the sand, and the sand is left behind.', play: 'mg.go' },
      ],
    },
    {
      chapter: 'Simpler methods',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 5, label: 'simpler methods' }, figure('sf', [separatingFunnel()])],
      right: [
        {
          kind: 'bullets',
          id: 'm',
          items: [
            '**A magnet** pulls iron or steel out of a mixture with non-magnetic solids.',
            '**A separating funnel** separates liquids that do not mix: the denser layer runs off first.',
            '**Decanting**: carefully pouring a liquid off a dense solid that has settled.',
          ],
        },
      ],
      lines: [
        { say: 'So a magnet separates iron filings from sand.', show: ['step', 'm.0'] },
        { say: 'A separating funnel separates liquids that do not mix, such as oil and water. They settle into two layers, with the denser liquid at the bottom.', show: ['sf', 'm.1'] },
        { say: 'Opening the tap at the bottom runs off the lower layer first.', focus: 'sf.lower' },
        { say: 'Decanting means carefully pouring a liquid off a dense solid that has settled to the bottom, such as water off gravel.', show: 'm.2', focus: 'sf' },
      ],
    },
    {
      chapter: 'Two liquids',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'two liquids' },
        { kind: 'text', id: 'q', size: 'md', md: 'Liquid P boils at $65^\\circ\\text{C}$ and liquid Q at $118^\\circ\\text{C}$. They mix completely. Which method separates them, and which liquid is collected first?' },
        {
          kind: 'bullets',
          id: 'steps',
          items: ['They mix completely, so they form no layers: a separating funnel will not work.', 'They have different boiling points: **fractional distillation**.', 'P has the lower boiling point, so **P is collected first**.'],
        },
      ],
      lines: [
        { say: 'Liquid P boils at sixty-five degrees Celsius, and liquid Q at one hundred eighteen. They mix completely. Which method separates them, and which liquid is collected first?', show: ['step', 'q'] },
        { say: 'The liquids mix completely, so they do not form layers, and a separating funnel will not work.', show: 'steps.0' },
        { say: 'They have different boiling points, so fractional distillation separates them.', show: 'steps.1' },
        { say: 'P has the lower boiling point, so it boils off and is collected first.', show: 'steps.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'You have salt water, and you want to collect pure water from it. Water boils at $100^\\circ\\text{C}$; salt does not boil until well over $1000^\\circ\\text{C}$. Which method should you use?',
          choices: ['Filtration', 'Evaporation', 'Simple distillation', 'A separating funnel'],
          answer: 2,
          working: 'Simple distillation boils off the water, condenses it in the condenser and collects it as the distillate; the salt stays behind in the flask.',
        },
      ],
      lines: [
        { say: 'Your turn. You have salt water, and you want to collect pure water from it. Water boils at one hundred degrees Celsius, but salt does not boil until well over a thousand. Which method should you use? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, simple distillation, which collects the water as the distillate. Choice B, evaporation, gets the salt back, but the water escapes into the air. And filtering salt water just gives salt water.', show: 'q.answer' },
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
            ['boil', '→', 'condense', '→', 'distillate'],
            ['fractional', '→', { text: 'lowest boiling point first', on: true }],
            ['magnet', '·', 'separating funnel', '·', 'decanting'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Simple distillation boils a solution and condenses the vapour, collecting the pure solvent as the distillate.', show: ['step', 'recap.0'] },
        { say: 'Fractional distillation separates liquids that mix, by their boiling points. The lowest boiling point distils first.', show: 'recap.1' },
        { say: 'A magnet removes magnetic solids, a separating funnel separates liquids that do not mix, and decanting pours a liquid off a settled solid.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the alcohol',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the alcohol', md: 'They boil at different temperatures.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['heat to 78 °C', '→', 'ethanol first', '·', 'water stays', '→', { text: 'fractional distillation', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the alcohol and water. Ethanol boils at seventy-eight degrees and water at a hundred, so their boiling points are different.', show: ['end', 'ans.0'] },
        { say: 'In fractional distillation the ethanol distils off first and is collected, while most of the water stays behind in the flask. In part three, you will separate the dyes in an ink by paper chromatography. See you there!' },
      ],
    },
  ],
};

export default video;
