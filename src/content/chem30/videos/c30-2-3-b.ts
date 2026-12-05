import type { AtomsEl, Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { ladder, type LadderRow } from './lib/c30-2a-figures.ts';

/** Rows of the lesson's redox table, strongest oxidising agent first. */
const ROWS: Record<string, LadderRow> = {
  f: { id: 'f', oa: '\\ce{F2}', e: '\\ce{2e-}', ra: '\\ce{2F-}', E: '+2.87' },
  cl: { id: 'cl', oa: '\\ce{Cl2}', e: '\\ce{2e-}', ra: '\\ce{2Cl-}', E: '+1.36' },
  ag: { id: 'ag', oa: '\\ce{Ag+}', e: '\\ce{e-}', ra: '\\ce{Ag}', E: '+0.80' },
  cu: { id: 'cu', oa: '\\ce{Cu^2+}', e: '\\ce{2e-}', ra: '\\ce{Cu}', E: '+0.34' },
  h: { id: 'h', oa: '\\ce{2H+}', e: '\\ce{2e-}', ra: '\\ce{H2}', E: '0.00' },
  ni: { id: 'ni', oa: '\\ce{Ni^2+}', e: '\\ce{2e-}', ra: '\\ce{Ni}', E: '-0.26' },
  zn: { id: 'zn', oa: '\\ce{Zn^2+}', e: '\\ce{2e-}', ra: '\\ce{Zn}', E: '-0.76' },
  mg: { id: 'mg', oa: '\\ce{Mg^2+}', e: '\\ce{2e-}', ra: '\\ce{Mg}', E: '-2.37' },
  li: { id: 'li', oa: '\\ce{Li+}', e: '\\ce{e-}', ra: '\\ce{Li}', E: '-3.04' },
};
const rows = (...ids: string[]) => ids.map((id) => ROWS[id]);
const ALL = ['f', 'cl', 'ag', 'cu', 'h', 'ni', 'zn', 'mg', 'li'];

// Part of the lesson's table: nine reduction half-reactions with their potentials.
const table = figure('t', [ladder({ width: 1100, rowH: 46, arrows: true, rows: rows(...ALL) })], 560);
// The top and bottom of the table.
const ends = figure('t', [ladder({ width: 1100, arrows: true, rows: rows('f', 'ag', 'zn', 'li') })], 350);
// The four ions of the example.
const four = figure('t', [ladder({ width: 1100, rows: rows('ag', 'cu', 'ni', 'zn') })], 350);

// One half-reaction read both ways (src/video/atoms.ts): a magnesium ion gains two electrons and
// becomes an atom (clip `gain`), and a magnesium atom loses two and becomes an ion (clip `lose`).
const mgBothWays: AtomsEl = {
  kind: 'atoms',
  id: 'mg',
  span: [17, 7.6],
  atoms: [
    { id: 'ion', symbol: 'Mg', protons: 12, electrons: 10, at: [4.2, 3.6], tone: 'opp', name: 'read forwards: gains 2 electrons' },
    { id: 'atom', symbol: 'Mg', protons: 12, at: [12.8, 3.6], tone: 'opp', name: 'read backwards: loses 2 electrons' },
  ],
  clips: {
    gain: { phases: [{ dur: 0.6 }, { dur: 2.2, fill: { ion: 12 } }, { dur: 0.8 }] },
    lose: { phases: [{ dur: 0.6 }, { dur: 2.6, give: [{ from: 'atom', to: null, n: 2 }] }, { dur: 0.8 }] },
  },
  poster: 'lose',
  height: 420,
};

const video: Explainer = {
  id: 'c30-2-3-b',
  lessonId: 'c30-2-3',
  title: 'Predicting Redox Reactions, Part 2: The Redox Table',
  style: 'paper',
  thumbnailTitle: 'The Redox Table',
  thumbnail: false,
  summary:
    'A redox table lists reduction half-reactions in order of the strength of their oxidising agents, highest standard reduction potential first. Oxidising agents are on the left, strongest at the top (F₂); reducing agents are on the right, strongest at the bottom (Li). Of Zn²⁺, Ag⁺, Cu²⁺ and Ni²⁺, the strongest oxidising agent is Ag⁺, the highest in the table.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The redox table', md: 'Every pair, one table.', question: 'Where is the strongest?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['table', '→', 'strongest oxidising agent?']] },
      ],
      lines: [
        { say: 'Testing every pair of metals and ions would take a long time.', show: 'hook' },
        { say: 'Instead, the results are collected in one table of half-reactions.', show: 'x' },
        { say: 'Where in that table are the strongest oxidising and reducing agents?', show: 'hook.question' },
        { say: 'By the end of this part, you will read a redox table, and find both.' },
      ],
    },
    {
      chapter: 'Reading the table',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'reading the table' }, table],
      lines: [
        { say: 'A redox table lists reduction half-reactions in order of the strength of their oxidising agents. Here are nine of them.', show: ['step', 't.head', ...ALL.map((id) => `t.${id}`)] },
        { say: 'Each has a standard reduction potential, in volts. The higher the value, the stronger the oxidising agent. A later lesson explains where the values come from; for now, only the order matters.', focus: ['t.f-E', 't.li-E'] },
        { say: 'Oxidising agents are on the left: they take electrons. Read backwards, each half-reaction is an oxidation, so the species on the right give electrons: they are reducing agents.', focus: 't' },
        { say: 'The strongest oxidising agent is the highest one on the left: here, fluorine.', show: ['t.f-oa-box', 't.oa-arrow'], focus: 't.f-oa-box' },
        { say: 'The strongest reducing agent is the lowest one on the right: here, lithium.', show: ['t.li-ra-box', 't.ra-arrow'], focus: 't.li-ra-box' },
      ],
    },
    {
      chapter: 'Opposite directions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'opposite directions' },
        ends,
        { kind: 'callout', id: 'key', tone: 'key', title: 'Opposite directions', md: 'The strongest oxidising agent, $\\ce{F2}$, sits beside the **weakest** reducing agent, $\\ce{F-}$.' },
      ],
      lines: [
        { say: 'Strength runs in opposite directions on the two sides.', show: ['step', 't.head', 't.f', 't.ag', 't.zn', 't.li', 't.oa-arrow', 't.ra-arrow'] },
        { say: 'Fluorine is the strongest oxidising agent, and fluoride ions, beside it, are the weakest reducing agent. They hold their electrons so tightly that almost nothing can take them.', show: ['t.f-oa-box', 't.f-ra-box', 'key'], focus: ['t.f-oa-box', 't.f-ra-box'] },
        { say: 'At the bottom, lithium gives up electrons most easily, and lithium ions, beside it, are the weakest oxidising agent.', show: ['t.li-ra-box', 't.li-oa-box'], focus: ['t.li-ra-box', 't.li-oa-box'] },
      ],
    },
    {
      chapter: 'Both directions, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'both directions, up close' }, mgBothWays],
      lines: [
        { say: 'Here is one row of the table, up close, read both ways. On the left, a magnesium ion. On the right, a magnesium atom.', show: ['step', 'mg', 'mg.labels', 'mg.charges'] },
        { say: 'Read forwards, the magnesium ion gains two electrons and becomes a magnesium atom: a reduction.', play: 'mg.gain' },
        { say: 'Read backwards, the magnesium atom loses two electrons and becomes a magnesium ion: an oxidation.', play: 'mg.lose' },
      ],
    },
    {
      chapter: 'The strongest oxidising agent',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'the strongest oxidising agent' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Which is the strongest oxidising agent: $\\ce{Zn^2+}$, $\\ce{Ag+}$, $\\ce{Cu^2+}$ or $\\ce{Ni^2+}$?' },
        four,
      ],
      lines: [
        {
          say: 'Which is the strongest oxidising agent: zinc ions, silver ions, copper two ions or nickel two ions?',
          caption: 'Which is the strongest oxidising agent: Zn²⁺, Ag⁺, Cu²⁺ or Ni²⁺?',
          show: 'q',
        },
        { say: 'All four are on the left of the table, so all four are oxidising agents.', show: ['step', 't.head', 't.ag', 't.cu', 't.ni', 't.zn'] },
        {
          say: 'In order from the top: silver ions at plus zero point eight zero volts, copper two ions at plus zero point three four, nickel two ions at minus zero point two six, and zinc ions at minus zero point seven six.',
          caption: 'In order from the top: Ag⁺ at +0.80 V, Cu²⁺ at +0.34 V, Ni²⁺ at −0.26 V, and Zn²⁺ at −0.76 V.',
          focus: ['t.ag-E', 't.cu-E', 't.ni-E', 't.zn-E'],
        },
        { say: 'The strongest is the highest in the table: silver ions.', show: 't.ag-oa-box', focus: 't.ag-oa-box' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt:
            'Use these reduction half-reactions: $\\ce{Ag+ + e- -> Ag}$, $+0.80$ V; $\\ce{Cu^2+ + 2e- -> Cu}$, $+0.34$ V; $\\ce{Zn^2+ + 2e- -> Zn}$, $-0.76$ V; $\\ce{Mg^2+ + 2e- -> Mg}$, $-2.37$ V. Which is the strongest **reducing agent**?',
          choices: ['$\\ce{Ag}$', '$\\ce{Cu}$', '$\\ce{Zn}$', '$\\ce{Mg}$'],
          answer: 3,
          working: 'Reducing agents are on the right of the half-reactions, and the strongest is the lowest one: $\\ce{Mg}$, at $-2.37$ V.',
        },
      ],
      lines: [
        { say: 'Your turn. Using these four half-reactions, which is the strongest reducing agent: silver, copper, zinc or magnesium? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, magnesium. Reducing agents are on the right, and the strongest is the lowest one in the table. Choice A, silver, is the weakest reducing agent here: it sits at the top, beside the strongest oxidising agent.', show: 'q.answer' },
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
            ['reduction half-reactions', '→', 'strongest OA first'],
            ['OA', '→', 'left', '·', 'highest'],
            ['RA', '→', 'right', '·', { text: 'lowest', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A redox table lists reduction half-reactions, with the strongest oxidising agent first.', show: ['step', 'recap.0'] },
        { say: 'Oxidising agents are on the left, and the strongest is the highest.', show: 'recap.1' },
        { say: 'Reducing agents are on the right, and the strongest is the lowest.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the table',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the table', md: 'Top left and bottom right.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['top left', '→', 'strongest OA'], ['bottom right', '→', { text: 'strongest RA', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the table. The strongest oxidising agent sits at the top on the left, such as fluorine.', show: ['end', 'ans.0'] },
        { say: 'The strongest reducing agent sits at the bottom on the right, such as lithium metal. In part three, you will use the table to predict whether a reaction is spontaneous. See you there!', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
