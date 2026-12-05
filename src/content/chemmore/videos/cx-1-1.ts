import type { Explainer } from '@/video/script.ts';
import { displacement, metalsInAcid } from './lib/cx-particles.ts';

const video: Explainer = {
  id: 'cx-1-1',
  lessonId: 'cx-1-1',
  title: 'The Reactivity Series and Displacement Reactions',
  style: 'paper',
  thumbnailTitle: 'The Reactivity Series',
  thumbnail: false,
  summary:
    'The reactivity series ranks metals by how readily they react with water and dilute acids. A more reactive metal displaces a less reactive one from its compound, and in every displacement the more reactive metal is oxidised (it loses electrons) while the ions of the less reactive metal are reduced.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The reactivity series', md: 'Potassium in water, gold in water.', question: 'Why does only one react?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['K', '+', 'water', '→', { text: 'lilac flame', on: true }], ['Au', '+', 'water', '→', 'nothing']] },
      ],
      lines: [
        { say: 'Drop a piece of potassium into water, and it bursts into a lilac flame.', show: 'hook' },
        { say: 'Drop in a gold ring, and nothing happens, however long you wait.', show: 'x' },
        { say: 'Why do metals differ so much?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will rank metals by reactivity, and predict which reactions happen.' },
      ],
    },
    {
      chapter: 'The reactivity series',
      layout: 'split',
      left: [{ kind: 'step', id: 'step', n: 1, label: 'the reactivity series' },
        {
          kind: 'table',
          id: 't',
          head: ['Metal', 'With dilute acid'],
          rows: [
            ['Potassium, sodium', 'Too dangerous to try'],
            ['Calcium', 'Fizzes violently'],
            ['Magnesium', 'Fizzes quickly'],
            ['Zinc', 'Fizzes steadily'],
            ['Iron', 'A few slow bubbles'],
            ['*Hydrogen*', ''],
            ['Copper, silver, gold', 'No change'],
          ],
        },
      ],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Reactivity series', md: 'A list of metals in order of how readily they react, with the **most reactive at the top**.' },
        { kind: 'text', id: 'pat', size: 'md', md: 'metal + acid → salt + hydrogen' },
      ],
      lines: [
        { say: 'The reactivity series is a list of metals in order of how readily they react, with the most reactive at the top.', show: ['step', 'def'] },
        { say: 'You can build it by watching each metal in dilute acid. Potassium and sodium are too dangerous to try. Calcium fizzes violently, magnesium quickly, zinc steadily, and iron gives only a few slow bubbles.', show: ['t.0', 't.1', 't.2', 't.3', 't.4'] },
        { say: 'The fizzing is hydrogen. A metal and an acid make a salt and hydrogen.', show: 'pat', focus: 'pat' },
        { say: 'Hydrogen is not a metal, but it has a place in the series. Only a metal above hydrogen reacts with a dilute acid, so copper, silver and gold do nothing.', show: ['t.5', 't.6'], focus: ['t.5', 't.6'] },
      ],
    },
    {
      chapter: 'Metals in acid, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'metals in acid, up close' }, metalsInAcid('ma')],
      lines: [
        { say: 'Here are three metals in the same dilute acid, up close: magnesium, zinc and copper. Watch the acid particles hit each metal, and count the hydrogen bubbles that rise.', show: ['step', 'ma', 'ma.labels', 'ma.key'], play: 'ma.fizz' },
        { say: 'Magnesium fizzes fast: almost every hit takes a magnesium atom into the solution as an ion, and the hydrogen bubbles away. Zinc reacts more slowly, because fewer hits are hard enough. Copper does nothing at all, so it sits below hydrogen in the series.' },
      ],
    },
    {
      chapter: 'Displacement reactions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'displacement reactions' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Displacement reaction', md: 'A **more reactive** metal takes the place of a **less reactive** metal in a compound.' },
        { kind: 'text', id: 'eq', size: 'md', md: 'iron + copper(II) sulfate → iron(II) sulfate + copper' },
        { kind: 'text', id: 'no', size: 'md', md: 'copper + iron(II) sulfate → no reaction' },
      ],
      lines: [
        { say: 'In a displacement reaction, a more reactive metal takes the place of a less reactive metal in a compound.', show: ['step', 'def'] },
        { say: 'Put an iron nail into blue copper two sulfate solution. Iron is above copper in the series, so it pushes the copper out. A pink-brown coating of copper grows on the nail, and the blue colour fades.', caption: 'Put an iron nail into blue copper(II) sulfate solution. Iron is above copper in the series, so it pushes the copper out. A pink-brown coating of copper grows on the nail, and the blue colour fades.', show: 'eq', focus: 'eq' },
        { say: 'The reverse never happens. Copper in iron two sulfate solution does nothing, because a less reactive metal cannot displace a more reactive one.', caption: 'The reverse never happens. Copper in iron(II) sulfate solution does nothing, because a less reactive metal cannot displace a more reactive one.', show: 'no', focus: 'no' },
      ],
    },
    {
      chapter: 'Displacement, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'displacement, up close' }, displacement('dp', { seed: 3 })],
      lines: [
        { say: 'Here is the iron nail up close, in blue copper two sulfate solution, beside a piece of copper in iron two sulfate solution. Watch what the copper ions do when they hit the iron.', caption: 'Here is the iron nail up close, in blue copper(II) sulfate solution, beside a piece of copper in iron(II) sulfate solution. Watch what the copper ions do when they hit the iron.', show: ['step', 'dp', 'dp.labels', 'dp.key', 'dp.tally'], play: 'dp.go' },
        { say: 'Each copper ion that hits the iron becomes a copper atom that settles on and around the nail, while an iron atom leaves as an iron two ion. So a loose coating of copper builds up, and the blue copper ions are used up. On the right, nothing happens: copper cannot push out the more reactive iron.', caption: 'Each copper ion that hits the iron becomes a copper atom that settles on and around the nail, while an iron atom leaves as an iron(II) ion. So a loose coating of copper builds up, and the blue copper ions are used up. On the right, nothing happens: copper cannot push out the more reactive iron.' },
      ],
    },
    {
      chapter: 'Losing and gaining electrons',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'losing and gaining electrons' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{Zn + Cu^2+ -> Zn^2+ + Cu}'] },
        { kind: 'callout', id: 'oil', tone: 'definition', title: 'Oxidation and reduction', md: '**Oxidation** is the loss of electrons. **Reduction** is the gain of electrons. OIL RIG: Oxidation Is Loss, Reduction Is Gain.' },
      ],
      lines: [
        { say: 'When zinc displaces copper from copper two sulfate, the sulfate ions do not change. Leave them out, and you have the ionic equation.', caption: 'When zinc displaces copper from copper(II) sulfate, the sulfate ions do not change. Leave them out, and you have the ionic equation: Zn + Cu²⁺ → Zn²⁺ + Cu.', show: ['step', 'm'] },
        { say: 'Each zinc atom loses two electrons and becomes a zinc ion. Each copper ion gains two electrons and becomes a copper atom.', focus: 'm' },
        { say: 'Oxidation is the loss of electrons, and reduction is the gain of electrons. Remember oil rig: oxidation is loss, reduction is gain.', show: 'oil', focus: 'oil' },
        { say: 'So zinc is oxidised, and the copper ions are reduced. In every displacement, the more reactive metal is the one that is oxidised.' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'The ion is reduced, not the metal that appears', md: 'The particle that gains the electrons is the copper **ion**, $\\ce{Cu^2+}$. Name what is oxidised and reduced from the **left-hand side** of the equation.' }],
      lines: [
        { say: 'Here is a common mistake: pointing at the copper metal that forms and saying that copper is reduced.', show: ['step', 'm'] },
        { say: 'The particle that gains the electrons is the copper ion. So name what is oxidised and what is reduced from the left-hand side of the equation.', focus: 'm' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Zinc is placed in magnesium sulfate solution. What happens?',
          choices: ['Zinc displaces the magnesium', 'Hydrogen gas is given off', 'No reaction happens', 'The zinc ions are reduced'],
          answer: 2,
          working: 'Magnesium is above zinc in the series, so zinc cannot displace it.',
        },
      ],
      lines: [
        { say: 'Your turn. Zinc is placed in magnesium sulfate solution. What happens? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, no reaction happens. Magnesium is above zinc in the series, and a less reactive metal cannot displace a more reactive one.', show: 'q.answer' },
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
            ['most reactive', '→', 'least reactive'],
            ['above H', '→', 'reacts with acid'],
            ['more reactive', '→', 'displaces', '·', 'never back'],
            ['oxidation', '=', 'loss', '·', { text: 'reactive one oxidised', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The reactivity series lists metals from the most reactive to the least.', show: ['step', 'recap.0'] },
        { say: 'Only metals above hydrogen react with dilute acids.', show: 'recap.1' },
        { say: 'A more reactive metal displaces a less reactive metal from its compound, and never the other way round.', show: 'recap.2' },
        { say: 'And oxidation is the loss of electrons, while reduction is the gain. The more reactive metal is always the one oxidised.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to potassium and gold',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to potassium and gold', md: 'Top and bottom of the series.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['K', '→', 'top', '·', 'Au', '→', { text: 'bottom', on: true }]] },
      ],
      lines: [
        { say: 'Now back to potassium and gold. Potassium sits at the top of the series, so it loses its electron to water at once.', show: ['end', 'ans.0'] },
        { say: 'Gold sits at the bottom, so it holds its electrons, and the ring stays bright for ever.' },
      ],
    },
  ],
};

export default video;
