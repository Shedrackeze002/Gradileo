import type { AtomsEl, Explainer } from '@/video/script.ts';

// Fluorine and chlorine (src/video/atoms.ts): seven outer electrons each, the outer shell further
// out in chlorine. In the clip `gain` each takes one more electron and becomes an ion: fluorine
// first, as it attracts the electron more strongly.
const twoAtoms: AtomsEl = {
  kind: 'atoms',
  id: 'at',
  span: [12, 6.5],
  atoms: [
    { id: 'f', symbol: 'F', protons: 9, at: [3, 3.25], tone: 'theta', name: 'fluorine' },
    { id: 'cl', symbol: 'Cl', protons: 17, at: [8.6, 3.25], tone: 'good', name: 'chlorine' },
  ],
  clips: { gain: { phases: [{ dur: 0.4 }, { dur: 1.2, fill: { f: 10 } }, { dur: 1.2 }, { dur: 1.2, fill: { cl: 18 } }, { dur: 0.6 }] } },
  poster: 'gain',
  height: 460,
};

const video: Explainer = {
  id: 'c10-2-5-c',
  lessonId: 'c10-2-5',
  title: 'Families of Elements, Part 3: The Halogens',
  style: 'paper',
  thumbnailTitle: 'The Halogens',
  thumbnail: 'at',
  summary:
    'The halogens of group 17 are reactive, toxic non-metals with 7 outer electrons that exist as molecules of two atoms (F₂, Cl₂, Br₂, I₂) and react with metals to make salts. Down the group their colours darken and their boiling points rise, while their reactivity decreases: larger atoms attract an extra electron less strongly, the opposite of the trend in group 1.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The halogens', md: 'Fluorine, chlorine, bromine, iodine.', question: 'Why does reactivity fall down this group?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['F', '·', 'Cl', '·', 'Br', '·', 'I']] },
      ],
      lines: [
        { say: 'Chlorine is reactive enough to kill the germs in drinking water.', show: 'hook' },
        { say: 'It belongs to a family of reactive non-metals, the halogens: fluorine, chlorine, bromine and iodine.', show: 'x' },
        { say: 'In group one, reactivity rises down the group, but here it falls. Why does it run the opposite way?', show: 'hook.question' },
        { say: 'By the end of this part, you will know the halogens, their trends, and why their reactivity falls down the group.' },
      ],
    },
    {
      chapter: 'Salt-formers',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'salt-formers' }, twoAtoms],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['$7$ outer electrons: one short of a full shell', 'The name means **salt-former**: they react with metals to make salts', 'Molecules of two atoms: $\\ce{F2}$, $\\ce{Cl2}$, $\\ce{Br2}$, $\\ce{I2}$', 'Toxic'],
        },
      ],
      lines: [
        {
          say: 'The halogens in group seventeen have seven outer electrons, one short of a full shell.',
          show: ['b.0', 'at', 'at.labels', 'at.arrangement'],
          focus: ['b.0', 'at'],
        },
        { say: 'Their name means salt-former, because they react with metals to make salts, such as sodium chloride.', show: ['step', 'b.1'], focus: 'b.1' },
        { say: 'Fluorine, chlorine, bromine and iodine all exist as molecules of two atoms, and they are toxic.', show: ['b.2', 'b.3'], focus: ['b.2', 'b.3'] },
      ],
    },
    {
      chapter: 'Down the group',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'down the group' },
        {
          kind: 'table',
          id: 't',
          head: ['Halogen', 'Colour and state at room temperature', 'Boiling point'],
          rows: [
            ['fluorine, $\\ce{F2}$', 'pale yellow gas', '−188 °C'],
            ['chlorine, $\\ce{Cl2}$', 'yellow-green gas', '−34 °C'],
            ['bromine, $\\ce{Br2}$', 'red-brown liquid', '59 °C'],
            ['iodine, $\\ce{I2}$', 'grey-black solid (purple vapour)', '184 °C'],
          ],
        },
        { kind: 'callout', id: 'key', tone: 'key', title: 'Reactivity decreases down group 17', md: 'Fluorine is the most reactive of all the non-metals.' },
      ],
      lines: [
        { say: 'Fluorine is a pale yellow gas, and chlorine a yellow-green gas.', show: ['step', 't.0', 't.1'], focus: ['t.0', 't.1'] },
        { say: 'Bromine is a red-brown liquid, and iodine a grey-black solid that gives a purple vapour.', show: ['t.2', 't.3'], focus: ['t.2', 't.3'] },
        {
          say: 'Going down the group, the colours get darker, and the melting and boiling points rise: from minus one hundred eighty-eight degrees Celsius for fluorine to one hundred eighty-four for iodine.',
          focus: 't',
        },
        { say: 'Reactivity goes the other way. Reactivity decreases down group seventeen, and fluorine is the most reactive of all the non-metals.', show: 'key' },
      ],
    },
    {
      chapter: 'Why reactivity decreases',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'why reactivity decreases' }, twoAtoms],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: ['A halogen reacts by **gaining** one electron to fill its outer shell.', 'Larger atoms: the outer shell is further from the nucleus, so an extra electron is attracted **less strongly**.'],
        },
      ],
      lines: [
        { say: 'A halogen reacts by gaining one electron to fill its outer shell. Watch fluorine and chlorine each take one.', show: ['step', 'b.0', 'at', 'at.labels', 'at.arrangement', 'at.charges'], play: 'at.gain', focus: 'b.0' },
        { say: 'Going down the group, the atoms get larger, so the outer shell is further from the nucleus, and an extra electron is attracted less strongly.', show: 'b.1', focus: 'b.1' },
        { say: 'The larger halogens gain an electron less readily, so they are less reactive.' },
      ],
    },
    {
      chapter: 'Opposite trends',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'opposite trends' },
        {
          kind: 'table',
          id: 't',
          head: ['', 'Reacts by', 'Down the group'],
          rows: [
            ['Group 1', '**losing** an electron', '[[good:more reactive]]'],
            ['Group 17', '**gaining** an electron', '[[bad:less reactive]]'],
          ],
        },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'The trends run in opposite directions', md: 'Both have the same cause: larger atoms hold their outer electrons less strongly. That makes it easier to **lose** an electron, but harder to **gain** one.' },
      ],
      lines: [
        { say: 'Watch out: reactivity increases down group one, but decreases down group seventeen.', show: ['step', 't'] },
        { say: 'Both trends have the same cause: larger atoms hold their outer electrons less strongly. That makes it easier for a metal to lose an electron, but harder for a halogen to gain one.', show: 'oops' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'At room temperature, fluorine and chlorine are gases, bromine is a liquid and iodine is a solid. Astatine is below iodine in group $17$. Predict its state at room temperature.',
          choices: ['A solid', 'A liquid', 'A gas', 'It cannot be predicted'],
          answer: 0,
          working: 'Down group 17 the melting and boiling points rise: gas, gas, liquid, solid. Astatine, below iodine, should also be a solid.',
        },
      ],
      lines: [
        { say: 'Your turn. Fluorine and chlorine are gases, bromine is a liquid, and iodine is a solid. Astatine is below iodine in group seventeen. Predict its state at room temperature. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, a solid. Down group seventeen, the melting and boiling points rise: gas, gas, liquid, solid. So astatine, below iodine, should also be a solid.', show: 'q.answer' },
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
            ['7 outer electrons', '·', 'X₂', '·', 'make salts'],
            ['down', '→', 'darker', '·', 'higher boiling', '·', 'less reactive'],
            ['larger atom', '→', { text: 'weaker pull on a new electron', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The halogens have seven outer electrons, form molecules of two atoms, and react with metals to make salts.', show: ['step', 'recap.0'] },
        { say: 'Down the group, their colours darken, their boiling points rise, and they become less reactive.', show: 'recap.1' },
        { say: 'Larger atoms attract an extra electron less strongly, so the trend runs opposite to group one.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the halogens',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the halogens', md: 'Halogens gain an electron.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['group 1', '→', 'lose', '·', 'group 17', '→', { text: 'gain', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the trend. An alkali metal reacts by losing an electron, which gets easier as the atom gets bigger.', show: ['end', 'ans.0'] },
        { say: 'A halogen reacts by gaining one. In a bigger atom the outer shell is further from the nucleus, so it pulls a new electron in less strongly, and the reactivity falls. In part four, you will use this order to predict displacement reactions, and meet the noble gases. See you there!' },
      ],
    },
  ],
};

export default video;
