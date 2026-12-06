import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { arrow, ionBox, ionRow, lattice, tag } from './lib/c10-3-figures.ts';
import { saltDissolving } from '../../chem20/videos/lib/c20-particles.ts';
import { moltenSalt } from '../../chem30/videos/lib/c30-cells.ts';

// A slice of an ionic lattice: every ion is held by the oppositely charged ions around it.
const crystal = figure('lat', [lattice({ cols: 5, rows: 5 }), tag('key-na', [0.6, -1.25], '\\ce{Na+}', { tone: 'opp' }), tag('key-cl', [4.2, -1.25], '\\ce{Cl-}', { tone: 'adj' })], 470);

// Sodium chloride as a solid (ions held in place) and molten (ions free to move).
const states = figure(
  'st',
  [
    ionBox({ name: 'solid', at: [0, 0] }),
    ionBox({ name: 'molten', at: [8, 0], molten: true, seed: 4 }),
    tag('solid-name', [2.5, -0.75], '\\text{solid: ions held in place}'),
    tag('molten-name', [10.5, -0.75], '\\text{molten: ions free to move}'),
  ],
  460,
);

// Two layers of ions, before and after a sharp blow shifts the top layer along by one ion.
const layers = figure(
  'ly',
  [
    ionRow({ name: 'bottom', count: 5, first: '+' }),
    ionRow({ name: 'top', count: 5, first: '-', at: [0, 1.2] }),
    ionRow({ name: 'shift', count: 5, first: '-', at: [1.2, 1.2] }),
    arrow('push', [-1.4, 1.2], [-0.6, 1.2], { tone: 'theta' }),
    ...[1.2, 2.4, 3.6, 4.8].flatMap((x, i) => [arrow(`up${i}`, [x, 2.0], [x, 2.6], { tone: 'bad', group: 'repel' }), arrow(`down${i}`, [x, -0.8], [x, -1.4], { tone: 'bad', group: 'repel' })]),
  ],
  400,
);

const video: Explainer = {
  id: 'c10-3-4',
  lessonId: 'c10-3-4',
  title: 'Bonding and Properties, Part 1: Ionic Compounds',
  style: 'paper',
  thumbnailTitle: 'Ionic Compounds',
  thumbnail: 'st',
  summary:
    'Two questions explain most properties: how strong are the forces that must be overcome, and are there charged particles free to move? Ionic compounds are lattices held by strong attractions, so they have high melting points (sodium chloride 801 °C). They conduct only when molten or dissolved, when their ions can move, are often soluble in water, and are hard but brittle.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Structure and properties', md: 'Salt stays solid in a hot pan. Wax melts in a candle flame.', question: 'Why such different melting points?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['salt', '→', 'stays solid', '·', 'wax', '→', 'melts']] },
      ],
      lines: [
        { say: 'Why are electrical wires made of copper, and why can diamond cut glass? The answers come from the particles a substance is made of.', show: 'hook' },
        { say: 'Start with two kitchen puzzles. Salt stays solid in a hot frying pan, while candle wax melts in the gentle heat of its own flame.', show: 'x' },
        { say: 'Both are white solids. So why are their melting points so different?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to link melting points and conductivity to the forces between particles, starting with ionic compounds.' },
      ],
    },
    {
      chapter: 'Two questions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'two questions' },
        { kind: 'callout', id: 'q1', tone: 'key', title: 'How strong are the forces that must be overcome?', md: 'Strong forces between particles mean a high **melting point**, the temperature at which a solid turns into a liquid. Weak forces mean a low one.' },
        { kind: 'callout', id: 'q2', tone: 'key', title: 'Are there charged particles that are free to move?', md: 'A substance conducts electricity only if it contains charged particles, electrons or ions, that can move through it. **Electrical conductivity** is how well it lets a current pass.' },
      ],
      lines: [
        { say: 'Almost every property in this lesson comes down to two questions. First: how strong are the forces that must be overcome?', show: ['step', 'q1'] },
        { say: 'To melt a solid, its particles must be shaken loose from their fixed places. Strong forces take a lot of energy to overcome, so the melting point, the temperature at which a solid turns into a liquid, is high.' },
        { say: 'Weak forces mean a low melting point: the substance may even be a liquid or a gas at room temperature.' },
        { say: 'Second: are there charged particles that are free to move? An electric current is a flow of charge, so a substance conducts electricity only if it contains charged particles, electrons or ions, that can move through it.', show: 'q2' },
      ],
    },
    {
      chapter: 'High melting points',
      layout: 'split',
      leftWidth: 500,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'high melting points' }, crystal],
      right: [
        {
          kind: 'table',
          id: 'mp',
          head: ['Ionic compound', 'Melting point'],
          rows: [
            ['sodium chloride, $\\ce{NaCl}$', '801\u00a0°C'],
            ['magnesium oxide, $\\ce{MgO}$', 'about 2800\u00a0°C'],
          ],
        },
      ],
      lines: [
        { say: 'An ionic compound is a giant lattice of positive and negative ions, and every ion is attracted to all the oppositely charged ions around it.', show: ['step', 'lat'] },
        { say: 'Pulling the ions out of the lattice means overcoming a huge number of strong attractions. So ionic compounds have high melting points. Sodium chloride melts at eight hundred and one degrees Celsius.', show: 'mp.0', focus: 'mp.0' },
        { say: 'Magnesium oxide, with its ions of two plus and two minus, melts at about two thousand eight hundred degrees Celsius.', show: 'mp.1', focus: 'mp.1' },
      ],
    },
    {
      chapter: 'Conducting electricity',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'conducting electricity' }, states],
      lines: [
        { say: 'Ions carry charge, but in the solid they are locked in place. So solid sodium chloride does not conduct electricity.', show: ['step', 'st.solid-box', 'st.solid-ions', 'st.solid-name'] },
        { say: 'When the compound melts, we say it is molten. Now the ions are free to move, and it conducts.', show: ['st.molten-box', 'st.molten-ions', 'st.molten-name'] },
        { say: 'The same happens when it dissolves in water: the ions move through the water, and the solution conducts.' },
      ],
    },
    {
      chapter: 'Molten salt, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'molten salt, up close' }, moltenSalt('ms')],
      lines: [
        { say: 'Here is molten sodium chloride up close, between two electrodes. Its ions are free to move about.', show: ['step', 'ms', 'ms.labels', 'ms.key'] },
        { say: 'Switch on the current. The positive sodium ions drift to the negative electrode, and the negative chloride ions drift to the positive one. The moving ions carry the current.', play: 'ms.run' },
        { say: 'At the electrodes they change, into sodium metal and chlorine gas. You will meet this again as electrolysis.' },
      ],
    },
    {
      chapter: 'Dissolving, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'dissolving, up close' }, { ...saltDissolving('sd'), key: true }],
      lines: [
        { say: 'Now a crystal of sodium chloride dropped into water, up close.', show: ['step', 'sd', 'sd.labels', 'sd.key'] },
        { say: 'Water molecules pull the ions off the crystal, one by one, until they are spread all through the water. The ions are free to move, so the solution conducts.', play: 'sd.drop' },
      ],
    },
    {
      chapter: 'Soluble but brittle',
      layout: 'split',
      leftWidth: 560,
      left: [{ kind: 'step', id: 'step', n: 6, label: 'soluble but brittle' }, layers],
      right: [
        { kind: 'text', id: 'sol', size: 'md', md: '**Often soluble in water:** sodium chloride, potassium nitrate. Some are not: calcium carbonate.' },
        { kind: 'text', id: 'hard', size: 'md', md: '**Hard but brittle:** a blow brings ions of the same charge face to face, and they repel.' },
      ],
      lines: [
        { say: 'Many ionic compounds, such as sodium chloride and potassium nitrate, dissolve in water. Some, such as calcium carbonate, do not.', show: ['step', 'sol'] },
        { say: 'Ionic compounds are hard but brittle. Here are two layers of ions, each ion next to ions of the opposite charge.', show: ['ly.bottom-row', 'ly.top-row', 'hard'] },
        { say: 'A sharp blow shifts one layer along the next.', show: 'ly.push', hide: 'ly.top-row' },
        { say: 'Now ions of the same charge are face to face. They repel, and the crystal shatters.', show: ['ly.shift-row', 'ly.repel'], focus: 'ly.repel' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Why does solid sodium chloride not conduct electricity, while molten sodium chloride does?',
          choices: [
            'In the solid its ions are held in place; in the liquid they are free to move and carry the current.',
            'Melting releases electrons from its covalent bonds.',
            'In the solid its ions are too far apart to carry a current.',
            'Molten sodium chloride is made of metal atoms, which conduct.',
          ],
          answer: 0,
          working: 'A current needs charged particles that can move. Sodium chloride’s ions are fixed in the solid lattice, but free to move when it melts.',
        },
      ],
      lines: [
        { say: 'Your turn. Why does solid sodium chloride not conduct electricity, while molten sodium chloride does? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. A current needs charged particles that can move, and the ions are fixed in the solid lattice but free to move in the liquid. Choice B is wrong, because sodium chloride has ionic bonds, not covalent ones.', show: 'q.answer' },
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
            ['strong forces', '→', 'high melting point'],
            ['conducts', '→', 'charged particles that move'],
            ['ionic', '→', { text: 'high melting points', on: true }],
            ['molten or dissolved', '→', 'conducts', '·', 'brittle'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Strong forces between particles mean a high melting point, and weak forces a low one.', show: ['step', 'recap.0'] },
        { say: 'A substance conducts only if it has charged particles that can move.', show: 'recap.1' },
        { say: 'Ionic compounds have high melting points, because of the strong attractions between their ions.', show: 'recap.2' },
        { say: 'They conduct only when molten or dissolved, and they are brittle.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the salt',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the salt', md: 'Salt’s ions hold each other strongly.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['salt', '→', 'ionic lattice', '·', 'wax', '→', { text: 'molecules, weak forces', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the salt and the wax. Salt is an ionic lattice, with strong attractions between every ion and its neighbours, so a frying pan is nowhere near hot enough to melt it.', show: ['end', 'ans.0'] },
        { say: 'Wax is made of molecules held to one another only weakly, so a little heat separates them. You will see why in part two. In part two, you will compare molecules with giant covalent structures. See you there!' },
      ],
    },
  ],
};

export default video;
