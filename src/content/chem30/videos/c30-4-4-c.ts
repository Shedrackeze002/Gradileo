import type { Explainer } from '@/video/script.ts';
import { ammoniaAndWater } from './lib/c30-protons.ts';

const video: Explainer = {
  id: 'c30-4-4-c',
  lessonId: 'c30-4-4',
  title: 'Brønsted–Lowry Acids and Bases, Part 3: Writing Conjugates',
  style: 'paper',
  thumbnailTitle: 'Writing Conjugates',
  thumbnail: false,
  summary:
    'To write a conjugate base, remove one H and lower the charge by 1: H₂SO₄ → HSO₄⁻, NH₄⁺ → NH₃, H₂O → OH⁻. To write a conjugate acid, add one H and raise the charge by 1: CO₃²⁻ → HCO₃⁻, NH₃ → NH₄⁺, H₂O → H₃O⁺. So the conjugate base of H₂CO₃ is HCO₃⁻, and the conjugate acid of OH⁻ is H₂O.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Writing conjugates', md: 'Move one proton.', question: 'What happens to the charge?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['acid', '−', 'H⁺', '→', 'conjugate base']] },
      ],
      lines: [
        { say: 'Every acid has a conjugate base, and every base has a conjugate acid.', show: 'hook' },
        { say: 'Writing one takes two small steps.', show: 'x' },
        { say: 'Which proton moves, and what happens to the charge?', show: 'hook.question' },
        { say: 'By the end of this part, you will write conjugates for molecules and for ions.' },
      ],
    },
    {
      chapter: 'Conjugate bases',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'conjugate bases' },
        { kind: 'callout', id: 'key', tone: 'key', title: 'Conjugate base', md: 'Remove **one H** and **lower the charge by 1**: the proton, $\\ce{H+}$, takes a positive charge away with it.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{H2SO4} \\to \\ce{HSO4-}', '\\ce{NH4+} \\to \\ce{NH3}', '\\ce{H2O} \\to \\ce{OH-}'] },
      ],
      lines: [
        { say: 'To find a conjugate base, remove one H, and lower the charge by one. The proton that leaves takes a positive charge with it.', show: ['step', 'key'] },
        { say: 'Sulfuric acid, H two S O four, becomes hydrogen sulfate, H S O four minus.', caption: 'Sulfuric acid, H₂SO₄, becomes hydrogen sulfate, HSO₄⁻.', show: 'm.0', focus: 'm.0' },
        { say: 'Ammonium, N H four plus, becomes ammonia, N H three: the charge goes from plus one to zero.', caption: 'Ammonium, NH₄⁺, becomes ammonia, NH₃: the charge goes from +1 to 0.', show: 'm.1', focus: 'm.1' },
        { say: 'And water, H two O, becomes hydroxide, O H minus.', caption: 'And water, H₂O, becomes hydroxide, OH⁻.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Conjugate acids',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'conjugate acids' },
        { kind: 'callout', id: 'key', tone: 'key', title: 'Conjugate acid', md: 'Add **one H** and **raise the charge by 1**.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{CO3^2-} \\to \\ce{HCO3-}', '\\ce{NH3} \\to \\ce{NH4+}', '\\ce{H2O} \\to \\ce{H3O+}'] },
      ],
      lines: [
        { say: 'To find a conjugate acid, do the opposite: add one H, and raise the charge by one.', show: ['step', 'key'] },
        { say: 'The carbonate ion, C O three, two minus, becomes hydrogen carbonate, H C O three minus: the charge goes from minus two to minus one.', caption: 'The carbonate ion, CO₃²⁻, becomes hydrogen carbonate, HCO₃⁻: the charge goes from −2 to −1.', show: 'm.0', focus: 'm.0' },
        { say: 'Ammonia becomes ammonium, and water becomes hydronium, H three O plus.', caption: 'Ammonia becomes ammonium, and water becomes hydronium, H₃O⁺.', show: ['m.1', 'm.2'], focus: ['m.1', 'm.2'] },
      ],
    },
    {
      chapter: 'Conjugates, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'conjugates, up close' }, ammoniaAndWater('pt')],
      lines: [
        { say: 'Here is ammonia in water, up close. Watch which particle loses the proton, and which gains it.', show: ['step', 'pt'] },
        { say: 'Water gives a proton to ammonia. Take away one proton from water, and you get its conjugate base, hydroxide. Add one proton to ammonia, and you get its conjugate acid, ammonium.', play: 'pt.go' },
      ],
    },
    {
      chapter: 'A table of conjugates',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a table of conjugates' },
        {
          kind: 'table',
          id: 'tb',
          head: ['Acid', 'Conjugate base', 'Base', 'Conjugate acid'],
          rows: [
            ['$\\ce{HNO2}$', '$\\ce{NO2-}$', '$\\ce{F-}$', '$\\ce{HF}$'],
            ['$\\ce{H2PO4-}$', '$\\ce{HPO4^2-}$', '$\\ce{PO4^3-}$', '$\\ce{HPO4^2-}$'],
            ['$\\ce{HSO4-}$', '$\\ce{SO4^2-}$', '$\\ce{CH3COO-}$', '$\\ce{CH3COOH}$'],
          ],
        },
      ],
      lines: [
        { say: 'Here are some more. Nitrous acid gives the nitrite ion, and the fluoride ion takes a proton to become hydrogen fluoride.', show: ['step', 'tb.0'], focus: 'tb.0' },
        { say: 'Dye-hydrogen phosphate, H two P O four minus, loses a proton to become hydrogen phosphate, H P O four, two minus. Phosphate, P O four, three minus, gains one and becomes hydrogen phosphate too.', caption: 'Dihydrogen phosphate, H₂PO₄⁻, loses a proton to become hydrogen phosphate, HPO₄²⁻. Phosphate, PO₄³⁻, gains one and becomes hydrogen phosphate too.', show: 'tb.1', focus: 'tb.1' },
        { say: 'The hydrogen sulfate ion gives the sulfate ion, and the acetate ion takes a proton to become acetic acid.', show: 'tb.2', focus: 'tb.2' },
      ],
    },
    {
      chapter: 'Two conjugates',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'two conjugates' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Write the conjugate base of $\\ce{H2CO3}$ and the conjugate acid of $\\ce{OH-}$.' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['\\ce{H2CO3} - \\ce{H+} \\to \\ce{HCO3-} \\qquad \\text{charge } 0 \\to {-1}', '\\ce{OH-} + \\ce{H+} \\to \\ce{H2O} \\qquad \\text{charge } {-1} \\to 0'],
        },
      ],
      lines: [
        { say: 'Write the conjugate base of carbonic acid, H two C O three, and the conjugate acid of hydroxide.', caption: 'Write the conjugate base of carbonic acid, H₂CO₃, and the conjugate acid of hydroxide.', show: ['step', 'q'] },
        { say: 'Carbonic acid loses one proton: one hydrogen fewer, and the charge goes from zero to minus one. Its conjugate base is H C O three minus.', caption: 'Carbonic acid loses one proton: one hydrogen fewer, and the charge goes from 0 to −1. Its conjugate base is HCO₃⁻.', show: 'm.0', focus: 'm.0' },
        { say: 'Hydroxide gains one proton: one hydrogen more, and the charge goes from minus one to zero. Its conjugate acid is water.', caption: 'Hydroxide gains one proton: one hydrogen more, and the charge goes from −1 to 0. Its conjugate acid is water.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What is the conjugate acid of the sulfate ion, $\\ce{SO4^2-}$?',
          choices: ['$\\ce{HSO4-}$', '$\\ce{H2SO4}$', '$\\ce{HSO4^2-}$', '$\\ce{SO4-}$'],
          answer: 0,
          working: 'Add one H and raise the charge by 1: $\\ce{SO4^2-} + \\ce{H+} \\to \\ce{HSO4-}$.',
        },
      ],
      lines: [
        { say: 'Your turn. What is the conjugate acid of the sulfate ion, S O four, two minus? Pause the video and try it.', caption: 'Your turn. What is the conjugate acid of the sulfate ion, SO₄²⁻? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. Add one H and raise the charge by one: minus two becomes minus one, giving H S O four minus. Choice C adds the H but forgets the charge, and choice B adds two protons.', caption: 'The answer is A. Add one H and raise the charge by one: −2 becomes −1, giving HSO₄⁻. Choice C adds the H but forgets the charge, and choice B adds two protons.', show: 'q.answer' },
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
            ['conjugate base', '→', '− H', '·', 'charge − 1'],
            ['conjugate acid', '→', '+ H', '·', 'charge + 1'],
            ['check', '→', 'H', '·', { text: 'charge', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. For a conjugate base, remove one H and lower the charge by one.', show: ['step', 'recap.0'] },
        { say: 'For a conjugate acid, add one H and raise the charge by one.', show: 'recap.1' },
        { say: 'Always check both the hydrogens and the charge.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the two steps',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two steps', md: 'One proton, one charge.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['H₂SO₄', '→', 'HSO₄⁻', '·', 'NH₃', '→', { text: 'NH₄⁺', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two steps. Sulfuric acid loses one proton and its charge falls by one, giving hydrogen sulfate.', show: ['end', 'ans.0'] },
        { say: 'Ammonia gains one proton and its charge rises by one, giving ammonium. In part four, you will meet particles that have both a conjugate acid and a conjugate base. See you there!' },
      ],
    },
  ],
};

export default video;
