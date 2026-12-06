import type { Explainer } from '@/video/script.ts';
import { precipitate } from '../../chem20/videos/lib/c20-particles.ts';

const video: Explainer = {
  id: 'cx-8-2',
  lessonId: 'cx-8-2',
  title: 'Group 2, the Alkaline Earth Metals',
  style: 'paper',
  thumbnail: false,
  summary:
    'Down Group 2 the atoms get larger, ionisation energy falls and reactivity rises. The metals react with water to give hydroxides and hydrogen; magnesium burns in steam to give its oxide. Hydroxides get more soluble down the group and sulfates less soluble. Group 2 compounds are antacids, treat acid soil, clean flue gases and make barium meals, and acidified barium chloride tests for sulfate ions.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Group 2', md: 'Antacids, lime, barium meals.', question: 'What links them?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Mg(OH)₂', '·', 'Ca(OH)₂', '·', 'BaSO₄']] },
      ],
      lines: [
        { say: 'An indigestion tablet, the lime a farmer spreads, and the white drink before an X-ray all come from Group two.', show: 'hook' },
        { say: 'Each one has a property that suits its job.', show: 'x' },
        { say: 'How do the trends in the group explain those jobs?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will explain the trends down Group two, and link compounds to uses.' },
      ],
    },
    {
      chapter: 'Trends and reactions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'trends and reactions' },
        { kind: 'bullets', id: 'b', items: ['Down the group: larger atoms, lower ionisation energy, more reactive', 'All form $\\ce{M^2+}$ ions'] },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{M + 2H2O -> M(OH)2 + H2}', '\\ce{Mg + H2O(g) -> MgO + H2}'] },
      ],
      lines: [
        { say: 'Each atom has two outer electrons, which it loses to form a two plus ion.', caption: 'Each atom has two outer electrons, which it loses to form a 2+ ion.', show: ['step', 'b.1'] },
        { say: 'Going down the group, there is an extra shell each time. So the atoms get larger, the ionisation energy falls, and the metals get more reactive.', show: 'b.0' },
        { say: 'With water they give a hydroxide and hydrogen, more vigorously down the group.', show: 'm.0', focus: 'm.0' },
        { say: 'Magnesium barely reacts with cold water, but it burns in steam with a bright white light, giving magnesium oxide.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Solubility and uses',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'solubility and uses' },
        { kind: 'table', id: 't', head: ['Compound', 'Down the group', 'Use'], rows: [['Hydroxides', 'more soluble', '$\\ce{Mg(OH)2}$ antacid; $\\ce{Ca(OH)2}$ for acid soil'], ['Sulfates', 'less soluble', '$\\ce{BaSO4}$ barium meal for X-rays']] },
      ],
      lines: [
        { say: 'The hydroxides get more soluble down the group. Magnesium hydroxide is only slightly soluble, and is used as an antacid. Calcium hydroxide neutralises acid soil.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'The sulfates go the other way, and get less soluble. Barium sulfate is insoluble, so it can be swallowed safely for an X-ray of the gut, even though barium ions are toxic.', show: 't.1', focus: 't.1' },
        { say: 'Calcium oxide and calcium carbonate also remove sulfur dioxide from power station waste gases.' },
      ],
    },
    {
      chapter: 'The sulfate test',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the sulfate test' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{Ba^2+(aq) + SO4^2-(aq) -> BaSO4(s)}'] }],
      lines: [
        { say: 'To test for sulfate ions, add acidified barium chloride. A white precipitate of barium sulfate shows sulfate is there.', show: ['step', 'm'] },
        { say: 'The acid goes in first to remove carbonate ions, which would also give a white precipitate.' },
      ],
    },
    {
      chapter: 'The sulfate test, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'the sulfate test, up close' }, precipitate(
          'bs',
          {
            cation: { name: 'barium ion', tone: 'good', size: 1.1 },
            anion: { name: 'sulfate ion', tone: 'hyp', size: 1.1 },
            withCation: { name: 'chloride ion', tone: 'theta' },
            withAnion: { name: 'sodium ion', tone: 'brand' },
          },
          { n: 6, label: 'barium chloride + sodium sulfate', solid: 'barium sulfate', seed: 3 },
          420,
        )],
      lines: [
        { say: 'Here is the test up close: barium chloride solution added to a solution with sulfate ions.', show: ['step', 'bs', 'bs.labels', 'bs.key'] },
        { say: 'Wherever a barium ion meets a sulfate ion, they lock together and sink as solid barium sulfate: the white precipitate. The sodium and chloride ions stay dissolved.', show: 'bs.tally', play: 'bs.mix' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which Group 2 compound is the least soluble in water?',
          choices: ['Magnesium sulfate', 'Barium hydroxide', 'Calcium hydroxide', 'Barium sulfate'],
          answer: 3,
          working: 'Sulfates get **less** soluble down the group, so barium sulfate is insoluble. Hydroxides go the other way.',
        },
      ],
      lines: [
        { say: 'Your turn. Which Group two compound is the least soluble in water? Pause the video and try it.', caption: 'Your turn. Which Group 2 compound is the least soluble in water? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, barium sulfate. Sulfates get less soluble down the group, and barium is at the bottom.', show: 'q.answer' },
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
            ['down', '→', 'larger', '·', 'IE ↓', '·', 'more reactive'],
            ['+ water', '→', 'hydroxide', '+', 'H₂'],
            ['hydroxides', '↑ soluble', '·', 'sulfates', '↓'],
            ['BaCl₂', '+', 'SO₄²⁻', '→', { text: 'white', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Down Group two, the atoms get larger, the ionisation energy falls, and the metals get more reactive.', caption: 'So, to recap. Down Group 2, the atoms get larger, the ionisation energy falls, and the metals get more reactive.', show: ['step', 'recap.0'] },
        { say: 'With water, they give a hydroxide and hydrogen.', show: 'recap.1' },
        { say: 'Hydroxides get more soluble down the group, and sulfates get less soluble.', show: 'recap.2' },
        { say: 'And acidified barium chloride gives a white precipitate with sulfate ions.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the barium meal',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the barium meal', md: 'Insoluble, so it is safe.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['BaSO₄', '→', { text: 'insoluble', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the barium meal. Barium sulfate is so insoluble that it passes through the body without dissolving.', show: ['end', 'ans.0'] },
        { say: 'It blocks X-rays, so the stomach shows up clearly on the image.' },
      ],
    },
  ],
};

export default video;
