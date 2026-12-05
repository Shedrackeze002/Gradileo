import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { arrow, labels, mol, plus, row, stack } from './lib/c10-4-figures.ts';
import { precipitate } from '../../chem20/videos/lib/c20-particles.ts';

// Barium chloride and sodium sulfate swap partners: barium sulfate and sodium chloride.
const tones = { Ba: 'theta', Cl: 'good', Na: 'brand', SO_4: 'hyp' } as const;
const ion = (id: string, syms: Array<keyof typeof tones>) => mol(id, syms, { tones: syms.map((s) => tones[s]), r: 0.5 });
const swapRow = row({ terms: [ion('bc', ['Cl', 'Ba', 'Cl']), plus('p1'), ion('ns', ['Na', 'SO_4', 'Na']), arrow('arr'), ion('bs', ['Ba', 'SO_4']), plus('p2'), stack(ion('nc1', ['Na', 'Cl']), ion('nc2', ['Na', 'Cl']))] });
const swap = figure(
  'sw',
  [
    swapRow,
    labels([
      { id: 'solid', at: [swapRow.mid.bs, -1.45], tex: '\\text{precipitate}', tone: 'theta' },
      { id: 'stays', at: [swapRow.mid.nc1, -1.45], tex: '\\text{dissolved}', tone: 'muted' },
    ]),
  ],
  260,
);

const video: Explainer = {
  id: 'c10-4-3-d',
  lessonId: 'c10-4-3',
  title: 'Types of Reactions, Part 4: Precipitates',
  style: 'paper',
  thumbnailTitle: 'Precipitates',
  thumbnail: 'sw',
  summary:
    'In a double displacement, two solutions are mixed and the compounds swap partners. A new compound that does not dissolve in water comes out as a solid, a precipitate, with the state symbol (s): barium chloride and sodium sulfate make a white precipitate of barium sulfate.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Precipitates', md: 'Two clear solutions are mixed.', question: 'Where does the solid come from?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['clear', '+', 'clear', '→', 'cloudy']] },
      ],
      lines: [
        { say: 'Mix two clear, colourless solutions, and a cloud of solid can appear in an instant.', show: 'hook' },
        { say: 'Barium chloride solution and sodium sulfate solution are both perfectly clear.', show: 'x' },
        { say: 'Pour them together, and a thick white solid forms. Where does it come from?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to predict whether mixing two solutions makes a solid, and which compound it is.' },
      ],
    },
    {
      chapter: 'Swap and check',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'swap and check' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Precipitate', md: 'A **solid** that forms when two solutions are mixed. Its state symbol is (s).' },
        {
          kind: 'bullets',
          id: 's',
          items: [
            '**Swap partners:** the metal of each compound joins the non-metal part of the other.',
            '**Check solubility** with the rules given. Sodium and potassium compounds, and all nitrates, dissolve.',
            'A new compound that **does not dissolve** is the precipitate.',
          ],
        },
      ],
      lines: [
        { say: 'In a double displacement, two solutions are mixed and the compounds swap partners. If one of the new compounds does not dissolve in water, it appears as a solid, a precipitate.', show: ['step', 'def'] },
        { say: 'To predict one, first swap partners. The metal of each compound joins the non-metal part of the other. Write the formulas so the charges balance.', show: 's.0' },
        { say: 'Then check solubility. The question gives the rules. Compounds of sodium and potassium, and all nitrates, dissolve in water, so they never precipitate.', show: 's.1' },
        { say: 'The new compound that does not dissolve is the precipitate. The other stays dissolved.', show: 's.2' },
      ],
    },
    {
      chapter: 'Barium chloride and sodium sulfate',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'barium chloride and sodium sulfate' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Sodium compounds dissolve; most sulfates dissolve, but barium sulfate does not.' },
        swap,
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{BaCl2(aq) + Na2SO4(aq) -> BaSO4(s) + 2NaCl(aq)}'] },
      ],
      lines: [
        { say: 'Solutions of barium chloride and sodium sulfate are mixed. The rules: sodium compounds dissolve, and most sulfates dissolve, but barium sulfate does not.', show: ['step', 'q', 'sw.bc', 'sw.p1', 'sw.ns'] },
        { say: 'Swap partners. Barium with sulfate gives barium sulfate, and sodium with chloride gives sodium chloride.', show: ['sw.arr', 'sw.bs', 'sw.p2', 'sw.nc1', 'sw.nc2'] },
        { say: 'Sodium chloride dissolves. Barium sulfate does not, so it forms a white precipitate.', show: ['sw.solid', 'sw.stays'], focus: 'sw.bs' },
        { say: 'With state symbols, the barium sulfate is solid, and everything else is aqueous.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Barium sulfate, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'barium sulfate, up close' },
        precipitate(
          'bs',
          {
            cation: { name: 'barium ion', tone: 'theta' },
            anion: { name: 'sulfate ion', tone: 'bad', size: 1.2 },
            withCation: { name: 'chloride ion', tone: 'good', size: 1.1 },
            withAnion: { name: 'sodium ion', tone: 'hyp' },
          },
          { label: 'barium chloride + sodium sulfate', solid: 'barium sulfate', seed: 3 },
        ),
      ],
      lines: [
        { say: 'Here are the two solutions just mixed, up close: barium, chloride, sodium and sulfate ions among water molecules.', show: ['step', 'bs', 'bs.labels', 'bs.key'], play: 'bs.mix' },
        { say: 'Each barium ion that meets a sulfate ion locks on to it, and they sink together as the white solid, barium sulfate.', show: 'bs.tally' },
        { say: 'The sodium and chloride ions keep moving freely. They stay dissolved, as sodium chloride solution.' },
      ],
    },
    {
      chapter: 'The precipitate is new',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'the precipitate is new' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'The precipitate is a new compound', md: 'The two solutions were already dissolved, so neither starting compound can be the precipitate. Check only the **new** pairs.' },
        {
          kind: 'table',
          id: 't',
          head: ['Solutions mixed', 'Precipitate', 'Colour'],
          rows: [
            ['silver nitrate and sodium chloride', 'silver chloride, $\\ce{AgCl}$', 'white'],
            ['lead(II) nitrate and potassium iodide', 'lead(II) iodide, $\\ce{PbI2}$', 'bright yellow'],
            ['copper(II) sulfate and sodium hydroxide', 'copper(II) hydroxide, $\\ce{Cu(OH)2}$', 'pale blue'],
          ],
        },
      ],
      lines: [
        { say: 'The two solutions you mix were already dissolved, so neither starting compound can be the precipitate. Look only at the new pairs made by swapping partners.', show: ['step', 'oops'] },
        { say: 'Here are some you will meet. Silver nitrate and sodium chloride give white silver chloride.', show: 't.0' },
        { say: 'Lead two nitrate and potassium iodide give bright yellow lead two iodide.', caption: 'Lead(II) nitrate and potassium iodide give bright yellow lead(II) iodide.', show: 't.1' },
        { say: 'And copper two sulfate and sodium hydroxide give pale blue copper two hydroxide. Iron three chloride and sodium hydroxide give an orange-brown one.', caption: 'And copper(II) sulfate and sodium hydroxide give pale blue copper(II) hydroxide. Iron(III) chloride and sodium hydroxide give an orange-brown one.', show: 't.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Solutions of silver nitrate, $\\ce{AgNO3}$, and potassium bromide, $\\ce{KBr}$, are mixed. All potassium compounds and all nitrates dissolve; most bromides dissolve, but silver bromide does not. What forms?',
          choices: ['A precipitate of potassium nitrate', 'A precipitate of silver nitrate', 'No reaction: everything stays dissolved', 'A precipitate of silver bromide'],
          answer: 3,
          working: 'Swapping partners gives silver bromide and potassium nitrate. Potassium nitrate dissolves; silver bromide does not: $\\ce{AgNO3(aq) + KBr(aq) -> AgBr(s) + KNO3(aq)}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Solutions of silver nitrate and potassium bromide are mixed. All potassium compounds and all nitrates dissolve. Most bromides dissolve, but silver bromide does not. What forms? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Swapping partners gives silver bromide and potassium nitrate. Potassium nitrate dissolves, but silver bromide does not, so it is the precipitate. Choice B is a starting compound, which was already dissolved.', show: 'q.answer' },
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
            ['double displacement', '→', 'swap partners'],
            ['insoluble product', '→', 'precipitate (s)'],
            ['sodium, potassium, nitrates', '→', { text: 'never precipitate', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a double displacement, the two compounds swap partners.', show: ['step', 'recap.0'] },
        { say: 'A new compound that does not dissolve comes out as a solid, a precipitate, with the state symbol S.', caption: 'A new compound that does not dissolve comes out as a solid, a precipitate, with the state symbol (s).', show: 'recap.1' },
        { say: 'And compounds of sodium and potassium, and all nitrates, never precipitate.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the white solid',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the white solid', md: 'The ions swap partners.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['BaCl₂ + Na₂SO₄', '→', { text: 'BaSO₄(s)', on: true }, '+ 2NaCl']] },
      ],
      lines: [
        { say: 'Now back to the white solid. When the solutions mix, the ions swap partners, and barium meets sulfate.', show: ['end', 'ans.0'] },
        { say: 'Barium sulfate does not dissolve, so it comes out as a white precipitate. Sodium chloride does dissolve, so it stays in the solution. That completes this lesson on types of reactions.' },
      ],
    },
  ],
};

export default video;
