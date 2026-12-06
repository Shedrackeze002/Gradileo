import type { Explainer } from '@/video/script.ts';
import { precipitate } from '../../chem20/videos/lib/c20-particles.ts';

const video: Explainer = {
  id: 'cx-11-3',
  lessonId: 'cx-11-3',
  title: 'Reactions of Metal Ions in Aqueous Solution',
  style: 'paper',
  thumbnail: false,
  summary:
    'Metal aqua ions are acidic, and 3+ ions more so than 2+ ions because of their higher charge density. Hydroxide and ammonia give coloured hydroxide precipitates; aluminium hydroxide dissolves in excess hydroxide and copper hydroxide in excess ammonia. 2+ ions give carbonates with sodium carbonate, while 3+ ions give hydroxides and carbon dioxide. Chloride ligands give tetrahedral complexes, and multidentate ligands are favoured by entropy: the chelate effect.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Metal aqua ions', md: 'A few drops of sodium hydroxide.', question: 'What does the colour tell you?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['M²⁺ / M³⁺', '+', 'OH⁻', '→', 'precipitate']] },
      ],
      lines: [
        { say: 'Add a few drops of sodium hydroxide to a solution of an unknown metal ion.', show: 'hook' },
        { say: 'A green, blue, brown or white precipitate appears.', show: 'x' },
        { say: 'How does the colour name the ion?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will explain acidic aqua ions, identify ions, and explain the chelate effect.' },
      ],
    },
    {
      chapter: 'Acidic aqua ions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'acidic aqua ions' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{[Fe(H2O)6]^3+ + H2O <=> [Fe(H2O)5(OH)]^2+ + H3O+}'] }],
      lines: [
        { say: 'In water, metal ions are surrounded by six water ligands. The metal ion pulls electrons from the O H bonds, so a water ligand can lose a hydrogen ion.', caption: 'In water, metal ions are surrounded by six water ligands. The metal ion pulls electrons from the O–H bonds, so a water ligand can lose an H⁺ ion.', show: ['step', 'm'], focus: 'm' },
        { say: 'A three plus ion has a higher charge density than a two plus ion, so it polarises the water more, and its solution is more acidic.', caption: 'A 3+ ion has a higher charge density than a 2+ ion, so it polarises the water more, and its solution is more acidic.' },
      ],
    },
    {
      chapter: 'Test-tube reactions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'test-tube reactions' }, { kind: 'table', id: 't', head: ['Ion', 'Hydroxide or a little ammonia', 'In excess'], rows: [['$\\ce{Fe^2+}$, green', 'green precipitate', 'no change'], ['$\\ce{Cu^2+}$, blue', 'blue precipitate', 'deep blue solution with ammonia'], ['$\\ce{Fe^3+}$, yellow-brown', 'brown precipitate', 'no change'], ['$\\ce{Al^3+}$, colourless', 'white precipitate', 'dissolves in excess NaOH']] }],
      lines: [
        { show: 'step', say: 'Hydroxide ions, or a little ammonia, remove hydrogen ions from the water ligands, leaving neutral hydroxide precipitates.' },
        { say: 'Iron two gives a green precipitate, and iron three a brown one.', caption: 'Iron(II) gives a green precipitate, and iron(III) a brown one.', show: ['t.0', 't.2'], focus: ['t.0', 't.2'] },
        { say: 'Copper gives a blue precipitate, which dissolves in excess ammonia to form a deep blue solution.', show: 't.1', focus: 't.1' },
        { say: 'Aluminium gives a white precipitate, which dissolves in excess sodium hydroxide, because aluminium hydroxide is amphoteric.', show: 't.3', focus: 't.3' },
        { say: 'With sodium carbonate, the two plus ions give metal carbonates, but the three plus ions are acidic enough to give hydroxides and bubbles of carbon dioxide.', caption: 'With sodium carbonate, the 2+ ions give metal carbonates, but the 3+ ions are acidic enough to give hydroxides and bubbles of carbon dioxide.' },
      ],
    },
    {
      chapter: 'Copper(II) hydroxide, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'copper(II) hydroxide, up close' }, precipitate(
          'cu',
          {
            cation: { name: 'copper(II) ion', tone: 'adj', size: 1.1 },
            anion: { name: 'hydroxide ion', tone: 'good' },
            withCation: { name: 'sulfate ion', tone: 'hyp', size: 1.1 },
            withAnion: { name: 'sodium ion', tone: 'opp' },
          },
          { ratio: 2, n: 4, label: 'copper(II) sulfate + sodium hydroxide', solid: 'copper(II) hydroxide', seed: 3, water: 'theta' },
          420,
        )],
      lines: [
        { say: 'Here is copper two sulfate solution meeting sodium hydroxide, up close.', caption: 'Here is copper(II) sulfate solution meeting sodium hydroxide, up close.', show: ['step', 'cu', 'cu.labels', 'cu.key'] },
        { say: 'Each copper two ion collects two hydroxide ions, and the neutral copper two hydroxide sinks: the blue precipitate.', caption: 'Each Cu²⁺ ion collects two OH⁻ ions, and the neutral Cu(OH)₂ sinks: the blue precipitate.', show: 'cu.tally', play: 'cu.mix' },
      ],
    },
    {
      chapter: 'The chelate effect',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'the chelate effect' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{[Cu(H2O)6]^2+ + 3en -> [Cu(en)3]^2+ + 6H2O}', '4 \\text{ particles} \\rightarrow 7 \\text{ particles}'] }],
      lines: [
        { show: 'step', say: 'Ligands can swap. Chloride ions are larger than water, so only four fit, and the complex becomes tetrahedral.' },
        { say: 'When a bidentate ligand replaces water, four particles become seven.', show: 'm.0', focus: 'm.0' },
        { say: 'The bonds broken and made are similar, so delta H is close to zero. But delta S is large and positive, so delta G is negative. This extra stability is the chelate effect.', caption: 'The bonds broken and made are similar, so ΔH is close to zero. But ΔS is large and positive, so ΔG is negative. This extra stability is the chelate effect.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A colourless solution gives a white precipitate with sodium hydroxide, which dissolves in excess. It fizzes with sodium carbonate. Which ion is it?',
          choices: ['$\\ce{Al^3+}$', '$\\ce{Fe^2+}$', '$\\ce{Cu^2+}$', '$\\ce{Fe^3+}$'],
          answer: 0,
          working: 'Colourless, a white precipitate that dissolves in excess hydroxide, and fizzing with carbonate: **aluminium**.',
        },
      ],
      lines: [
        { say: 'Your turn. A colourless solution gives a white precipitate with sodium hydroxide, which dissolves in excess. It fizzes with sodium carbonate. Which ion is it? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is choice A, the aluminium ion. Its hydroxide is amphoteric, and as a three plus ion it fizzes with carbonate.', caption: 'The answer is choice A, Al³⁺. Its hydroxide is amphoteric, and as a 3+ ion it fizzes with carbonate.', show: 'q.answer' },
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
            ['3+ ions', '→', 'more acidic'],
            ['precipitate colour', '→', 'the metal'],
            ['2+', '→', 'carbonate', '·', '3+', '→', 'hydroxide + CO₂'],
            ['chelate', '→', 'more particles', '·', { text: 'ΔS > 0', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Three plus aqua ions are more acidic than two plus ions.', caption: 'So, to recap. 3+ aqua ions are more acidic than 2+ ions.', show: ['step', 'recap.0'] },
        { say: 'The colours of the hydroxide precipitates identify the metal ion.', show: 'recap.1' },
        { say: 'Two plus ions give carbonates, and three plus ions give hydroxides and carbon dioxide.', caption: '2+ ions give carbonates, and 3+ ions give hydroxides and carbon dioxide.', show: 'recap.2' },
        { say: 'And the chelate effect comes from an increase in the number of particles, which makes delta S positive.', caption: 'And the chelate effect comes from an increase in the number of particles, which makes ΔS positive.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the precipitate',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the precipitate', md: 'Its colour names the metal.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['blue', '→', 'Cu²⁺', '·', 'brown', '→', { text: 'Fe³⁺', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the precipitate. Each metal hydroxide has its own colour.', show: ['end', 'ans.0'] },
        { say: 'A blue one means copper two, and a rusty brown one means iron three.' },
      ],
    },
  ],
};

export default video;
