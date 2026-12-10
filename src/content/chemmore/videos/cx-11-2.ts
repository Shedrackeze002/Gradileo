import type { Explainer } from '@/video/script.ts';
import { aquaIon } from './lib/cx-molecules.ts';

const video: Explainer = {
  id: 'cx-11-2',
  lessonId: 'cx-11-2',
  title: 'Transition Metals: Complex Ions, Colour and Catalysts',
  style: 'paper',
  thumbnail: false,
  summary:
    'Ligands donate lone pairs to a central metal ion, forming complexes whose shape depends on the coordination number: octahedral for six, tetrahedral or square planar for four, linear for two. Complexes are coloured because d electrons absorb visible light, ΔE = hν, and the colour changes with the ligand, coordination number and oxidation state. Vanadium shows four oxidation states, and transition metals are good catalysts.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Complex ions', md: 'Copper sulfate, three colours.', question: 'Why does the colour change?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['blue', '→', 'royal blue', '·', 'yellow-green']] },
      ],
      lines: [
        { say: 'Copper sulfate solution is blue.', show: 'hook' },
        { say: 'Add ammonia and it turns a deep royal blue. Add hydrochloric acid instead and it turns yellow-green.', show: 'x' },
        { say: 'Why does each addition change the colour?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will describe complex ions, their shapes and colours, and transition metal catalysts.' },
      ],
    },
    {
      chapter: 'Ligands',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'ligands' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Ligand', md: 'A molecule or ion that donates a **lone pair** to a central metal ion, forming a coordinate bond.' },
        { kind: 'bullets', id: 'b', items: ['Monodentate: $\\ce{H2O}$, $\\ce{NH3}$, $\\ce{Cl-}$', 'Bidentate: ethane-1,2-diamine, ethanedioate', 'Multidentate: $\\ce{EDTA^4-}$, with six bonds'] },
      ],
      lines: [
        { say: 'A ligand donates a lone pair to a metal ion, forming a coordinate bond. The number of these bonds is the coordination number.', show: ['step', 'def'] },
        { say: 'Water, ammonia and chloride each form one bond.', show: 'b.0' },
        { say: 'Bidentate ligands form two, and E D T A forms six.', caption: 'Bidentate ligands form two, and EDTA forms six.', show: ['b.1', 'b.2'] },
      ],
    },
    {
      chapter: 'Six ligands, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'six ligands, up close' }, aquaIon('aq')],
      lines: [
        { say: 'Here is a copper two ion in water, up close.', caption: 'Here is a Cu²⁺ ion in water, up close.', show: ['step', 'aq'] },
        { say: 'Six water molecules turn their oxygen atoms towards it, and each donates a lone pair, forming a coordinate bond. That makes the complex ion, copper two with six waters: its coordination number is six.', caption: 'Six water molecules turn their oxygen atoms towards it, and each donates a lone pair, forming a coordinate bond. That makes the complex ion [Cu(H₂O)₆]²⁺: its coordination number is six.', play: 'aq.bind' },
      ],
    },
    {
      chapter: 'Shapes',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'shapes' }, { kind: 'table', id: 't', head: ['Coordination number', 'Shape', 'Example'], rows: [['6', 'octahedral', '$\\ce{[Cu(H2O)6]^2+}$'], ['4', 'tetrahedral', '$\\ce{[CuCl4]^2-}$'], ['4', 'square planar', 'cisplatin'], ['2', 'linear', '$\\ce{[Ag(NH3)2]+}$']] }],
      lines: [
        { say: 'Six small ligands, such as water, give an octahedral complex.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Chloride ions are larger, so only four fit, in a tetrahedron. Platinum complexes such as cisplatin are square planar instead.', show: ['t.1', 't.2'], focus: ['t.1', 't.2'] },
        { say: 'And silver forms linear complexes with two ligands, as in Tollens’ reagent.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Colour',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'colour' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\Delta E = h\\nu'] },
        { kind: 'table', id: 't', head: ['Vanadium', '+5', '+4', '+3', '+2'], rows: [['Colour', 'yellow', 'blue', 'green', 'violet']] },
      ],
      lines: [
        { say: 'The ligands split the d orbitals into two levels. A d electron absorbs visible light to jump the gap, and we see the colours that are not absorbed.', show: ['step', 'm'], focus: 'm' },
        { say: 'Changing the ligand, the coordination number or the oxidation state changes the gap, and so the colour.' },
        { say: 'Zinc in acid reduces vanadium step by step: yellow at plus five, blue at plus four, green at plus three, and violet at plus two.', caption: 'Zinc in acid reduces vanadium step by step: yellow at +5, blue at +4, green at +3, and violet at +2.', show: 't', focus: 't' },
      ],
    },
    {
      chapter: 'Catalysts',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'catalysts' }, { kind: 'bullets', id: 'b', items: ['Heterogeneous: iron in the Haber process, $\\ce{V2O5}$ in the Contact process', 'Homogeneous: $\\ce{Fe^2+}$ with peroxodisulfate and iodide', 'Autocatalysis: $\\ce{Mn^2+}$ with manganate(VII)'] }],
      lines: [
        { say: 'Heterogeneous catalysts are in a different phase. Reactants adsorb onto their surface, which can be poisoned by impurities.', show: ['step', 'b.0'] },
        { say: 'Homogeneous catalysts work because transition metal ions can change oxidation state and change back.', show: 'b.1' },
        { say: 'And in autocatalysis, a product catalyses its own reaction.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What is the oxidation state of cobalt in $\\ce{[CoCl4]^2-}$, and what is its shape?',
          choices: ['+4, octahedral', '+2, octahedral', '+6, tetrahedral', '+2, tetrahedral'],
          answer: 3,
          working: 'Four $\\ce{Cl-}$ give −4, so cobalt is +2 to make −2 overall. Four large chloride ligands: **tetrahedral**.',
        },
      ],
      lines: [
        { say: 'Your turn. What is the oxidation state of cobalt in C o C l four two minus, and what is its shape? Pause the video and try it.', caption: 'Your turn. What is the oxidation state of cobalt in [CoCl₄]²⁻, and what is its shape? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D. Four chloride ions give minus four, so cobalt is plus two, and four large ligands make it tetrahedral.', caption: 'The answer is D. Four chloride ions give −4, so cobalt is +2, and four large ligands make it tetrahedral.', show: 'q.answer' },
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
            ['ligand', '→', 'lone pair', '→', 'metal ion'],
            ['6', '→', 'octahedral', '·', '4', '→', 'tetrahedral or square'],
            ['d electrons', '→', 'absorb light'],
            ['many oxidation states', '→', { text: 'catalysts', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Ligands donate lone pairs to a central metal ion.', show: ['step', 'recap.0'] },
        { say: 'Six ligands give an octahedron, and four give a tetrahedron, or a square plane for platinum.', show: 'recap.1' },
        { say: 'Complexes are coloured because d electrons absorb visible light.', show: 'recap.2' },
        { say: 'And variable oxidation states make transition metals good catalysts.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the copper solution',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the copper solution', md: 'New ligands, new colour.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['H₂O', '→', 'NH₃', '·', 'Cl⁻', '→', { text: 'new colour', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the copper solution. Ammonia and chloride replace the water ligands around the copper ion.', show: ['end', 'ans.0'] },
        { say: 'Each new set of ligands changes the light the d electrons absorb, so the colour changes.' },
      ],
    },
  ],
};

export default video;
