import type { AtomsEl, Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { enScale } from './lib/c20-1a-figures.ts';
import { polarShare, waterShare } from '../../chem10/videos/lib/c10-atoms.ts';

// Hydrogen chloride (src/video/atoms.ts): in the clip `go` hydrogen and chlorine share a pair, and
// chlorine pulls it towards itself; the `charges` part then marks chlorine δ− and hydrogen δ+.
const hcl = polarShare('hcl', { symbol: 'H', protons: 1, name: 'hydrogen', tone: 'good' }, { symbol: 'Cl', protons: 17, name: 'chlorine', tone: 'adj' }, 2.8, 0.6, 400);

// Water: oxygen shares a pair with each hydrogen (clip `share`), then pulls both pairs towards
// itself (`pull`), so oxygen is δ− and each hydrogen δ+.
const water = waterShare('oh', 400);
const oh: AtomsEl = {
  ...water,
  clips: { ...water.clips, pull: { phases: [{ dur: 2.2, pull: [{ to: 'o', from: 'h1', by: 0.55 }, { to: 'o', from: 'h2', by: 0.55 }] }, { dur: 0.4 }] } },
  poster: 'pull',
};

// Bonds on either side of the 1.7 line differ only a little; Al–I falls in the polar band.
const scale = figure(
  'sc',
  [
    enScale({
      marks: [
        { id: 'a', value: 1.6, tex: '1.6', tone: 'theta' },
        { id: 'b', value: 1.8, tex: '1.8', tone: 'opp' },
        { id: 'ali', value: 1.1, tex: '\\text{Al–I: } 1.1', tone: 'brand' },
      ],
    }),
  ],
  340,
);

const video: Explainer = {
  id: 'c20-1-4-c',
  lessonId: 'c20-1-4',
  title: 'Electronegativity and Bond Types, Part 3: Partial Charges and the Continuum',
  style: 'paper',
  thumbnailTitle: 'Partial Charges',
  thumbnail: 'hcl',
  summary:
    'In a polar covalent bond, the more electronegative atom carries a small negative partial charge, δ−, and the other a small positive partial charge, δ+: in H–Cl, hydrogen is δ+ and chlorine δ−, and in an O–H bond (ΔEN = 3.4 − 2.2 = 1.2) oxygen is δ−. Bonding is a continuum, and books draw the lines at different places, so always use the rule a question gives; Al–I, with ΔEN = 1.1, is polar covalent even though aluminium is a metal.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Partial charges', md: 'The O–H bond in water.', question: 'Which end is slightly negative?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['O', '—', 'H', '→', 'δ? δ?']] },
      ],
      lines: [
        { say: 'A polar bond is not charged like a pair of ions, but it is not even either.', show: 'hook' },
        { say: 'Take the O H bond in water. Oxygen has an electronegativity of three point four, and hydrogen two point two.', show: 'x' },
        { say: 'One end is slightly negative and the other slightly positive. Which is which?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to mark partial charges, and see why the lines between bond types are blurry.' },
      ],
    },
    {
      chapter: 'Partial charges',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'partial charges' }, hcl],
      right: [{ kind: 'callout', id: 'def', tone: 'definition', title: 'Partial charge', md: 'In a polar covalent bond, the more electronegative atom carries a small negative partial charge, $\\delta-$ ("delta minus"), and the other a small positive one, $\\delta+$. They are smaller than the charges of ions, because the electrons are still shared.' }],
      lines: [
        { say: 'In a polar covalent bond, the more electronegative atom carries a small negative partial charge, written delta minus. The other atom carries a small positive partial charge, delta plus.', caption: 'In a polar covalent bond, the more electronegative atom carries a small negative partial charge, written δ−. The other atom carries a small positive partial charge, δ+.', show: ['step', 'def'] },
        { say: 'These are smaller than the full charges of ions, because the electrons are still shared, not handed over.' },
        { say: 'In hydrogen chloride, chlorine wins the tug-of-war, so the shared pair sits nearer to chlorine.', show: ['hcl', 'hcl.labels'], play: 'hcl.go' },
        { say: 'So chlorine is the slightly negative end, delta minus, and hydrogen is the slightly positive end, delta plus.', caption: 'So chlorine is the slightly negative end, δ−, and hydrogen is the slightly positive end, δ+.', show: 'hcl.charges', focus: 'hcl' },
      ],
    },
    {
      chapter: 'The O–H bond',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'the O–H bond' }, oh],
      right: [{ kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\text{O } 3.4,\\ \\text{H } 2.2', '\\Delta\\text{EN} = 3.4 - 2.2 = 1.2', '0.5 \\le 1.2 < 1.7\\text{: polar covalent}', '\\overset{\\delta-}{\\text{O}}\\text{–}\\overset{\\delta+}{\\text{H}}'] }],
      lines: [
        { say: 'Each water molecule has two bonds between oxygen and hydrogen. Classify one, and mark its partial charges. Oxygen is three point four, and hydrogen two point two.', show: ['step', 'm.0', 'oh', 'oh.labels'], play: 'oh.share', focus: 'm.0' },
        { say: 'The difference is three point four minus two point two, which is one point two.', show: 'm.1', focus: 'm.1' },
        { say: 'One point two is from zero point five up to one point seven, so the bond is polar covalent.', show: 'm.2', play: 'oh.pull', focus: 'm.2' },
        { say: 'Oxygen is more electronegative, so oxygen gets delta minus, and hydrogen gets delta plus.', caption: 'Oxygen is more electronegative, so oxygen gets δ−, and hydrogen gets δ+.', show: ['m.3', 'oh.charges'], focus: ['m.3', 'oh'] },
      ],
    },
    {
      chapter: 'Where the delta minus goes',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'where the delta minus goes' }, { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Where the δ− goes', md: 'The $\\delta-$ always goes on the atom with the **larger** electronegativity, wherever it is written in the formula. And a polar bond has no full charges: hydrogen chloride gas is made of polar molecules, not of $\\ce{H+}$ and $\\ce{Cl-}$ ions.' }],
      lines: [
        { say: 'The delta minus always goes on the atom with the larger electronegativity, wherever it is written in the formula.', caption: 'The δ− always goes on the atom with the larger electronegativity, wherever it is written in the formula.', show: ['step', 'oops'] },
        { say: 'And a polar bond has no full charges. Hydrogen chloride gas is made of polar molecules, not of hydrogen ions and chloride ions.' },
      ],
    },
    {
      chapter: 'A continuum, not three boxes',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a continuum, not three boxes' },
        scale,
        { kind: 'callout', id: 'note', tone: 'key', title: 'Why every question states its rule', md: 'The cut-offs $0.5$ and $1.7$ are convenient lines across a smooth scale, and books draw them in different places (some use $0.4$, some put the ionic line at $2.0$). Always apply the rule a question gives.' },
      ],
      lines: [
        { say: 'Bonds change gradually as the difference grows. A difference of one point six is not very different from one point eight, though they fall on opposite sides of the line.', show: ['step', 'sc.axis', 'sc.nonpolar', 'sc.polar', 'sc.ionic', 'sc.a', 'sc.b'], focus: ['sc.a', 'sc.b'] },
        { say: 'The cut-offs are convenient lines across a smooth scale, and books draw them in different places: some use zero point four, and some put the ionic line at two point zero.', show: 'note' },
        { say: 'That is why every Gradileo question tells you the rule it uses. Always apply the rule given.' },
        { say: 'The rule can surprise you. Aluminium is a metal, yet its bond with iodine has a difference of two point seven minus one point six, which is one point one: polar covalent.', show: 'sc.ali', focus: 'sc.ali' },
        { say: 'And aluminium iodide does behave more like a molecular substance than an ionic one. The difference is a better guide than metal plus non-metal.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which shows the C–Cl bond correctly? (C $2.6$, Cl $3.2$; a difference from $0.5$ up to $1.7$ is polar covalent.)',
          choices: ['$\\overset{\\delta+}{\\text{C}}\\text{–}\\overset{\\delta-}{\\text{Cl}}$', '$\\overset{\\delta-}{\\text{C}}\\text{–}\\overset{\\delta+}{\\text{Cl}}$', '$\\ce{C+}\\text{–}\\ce{Cl-}$', 'No partial charges: the bond is non-polar.'],
          answer: 0,
          working: '$\\Delta\\text{EN} = 3.2 - 2.6 = 0.6$: polar covalent. Chlorine is more electronegative, so it is $\\delta-$.',
        },
      ],
      lines: [
        { say: 'Your turn. Which shows the bond between carbon and chlorine correctly? Carbon is two point six, and chlorine three point two. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. The difference is zero point six, so the bond is polar, and chlorine, the more electronegative atom, is delta minus. Choice C shows full charges, but the electrons are still shared.', caption: 'The answer is A. The difference is 0.6, so the bond is polar, and chlorine, the more electronegative atom, is δ−. Choice C shows full charges, but the electrons are still shared.', show: 'q.answer' },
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
            ['more electronegative', '→', 'δ−', '·', 'other', '→', 'δ+'],
            ['partial charges', '<', 'ion charges'],
            ['a continuum', '→', { text: 'use the given rule', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a polar bond, the more electronegative atom is delta minus, and the other is delta plus.', caption: 'So, to recap. In a polar bond, the more electronegative atom is δ−, and the other is δ+.', show: ['step', 'recap.0'] },
        { say: 'Partial charges are smaller than the charges of ions, because the electrons are still shared.', show: 'recap.1' },
        { say: 'And bonding is a continuum, so always use the rule a question gives.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the O–H bond',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the O–H bond', md: 'Oxygen pulls the pair closer.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['O δ−', '—', { text: 'H δ+', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the O H bond. Oxygen is more electronegative, so it pulls the shared pair closer, and its end is slightly negative, delta minus.', show: ['end', 'ans.0'] },
        { say: 'Hydrogen’s end is left slightly positive, delta plus. These partial charges are what make water such an unusual liquid. That completes this lesson. Next, you will draw the Lewis structures of molecules.' },
      ],
    },
  ],
};

export default video;
