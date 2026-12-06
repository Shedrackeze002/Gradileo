import type { Explainer } from '@/video/script.ts';
import { oneIon } from './lib/c10-atoms.ts';

/** A potassium atom, 2,8,8,1, that loses its outer electron to become the potassium ion. */
const potassium = oneIon('k', { symbol: 'K', protons: 19, name: 'potassium' }, 1, 440);

const video: Explainer = {
  id: 'c10-3-1-c',
  lessonId: 'c10-3-1',
  title: 'Ions, Part 3: Writing and Naming Ions',
  style: 'paper',
  thumbnailTitle: 'Writing and Naming Ions',
  thumbnail: 'k',
  summary:
    'Write an ion’s charge at the top right of its symbol, number first and then the sign: Ca2+, N3-, and K+ for a charge of 1. A positive ion keeps its element’s name (the sodium ion); a negative ion ends in -ide (chloride, oxide, sulfide, nitride, phosphide). From the atomic number, potassium is 2,8,8,1, so it loses one electron to form K+.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Writing and naming ions', md: 'Mg²⁺ and O²⁻', question: 'What are these two ions called?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Mg²⁺', '·', 'O²⁻']] },
      ],
      lines: [
        { say: 'A magnesium atom loses two electrons, and an oxygen atom gains two.', show: 'hook' },
        { say: 'Chemists write the ions as M g with a small two plus, and O with a small two minus.', show: 'x' },
        { say: 'The magnesium ion keeps its name. So what is the oxygen ion called?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to write the symbol of an ion with its charge, name it, and find it from the atomic number.' },
      ],
    },
    {
      chapter: 'Writing the charge',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'writing the charge' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{Ca^2+} \\qquad \\text{a charge of } 2{+}', '\\ce{N^3-} \\qquad \\text{a charge of } 3{-}', '\\ce{K+} \\qquad \\text{a charge of } 1{+}, \\text{ not } \\ce{K^1+}'] },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'The sign goes after the number', md: 'Write $\\ce{Mg^2+}$, not "Mg+2" or "Mg2". A positive ion has **lost** electrons; it has not gained protons.' },
      ],
      lines: [
        { say: 'Write the charge at the top right of the symbol: the number first, then the sign. C A two plus, the calcium ion, has a charge of two plus.', caption: 'Write the charge at the top right of the symbol: the number first, then the sign. Ca²⁺, the calcium ion, has a charge of 2+.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'N three minus, the nitride ion, has a charge of three minus.', caption: 'N³⁻, the nitride ion, has a charge of 3−.', show: 'm.1', focus: 'm.1' },
        { say: 'A charge of one is written with the sign alone. The potassium ion is K plus, not K one plus.', caption: 'A charge of one is written with the sign alone. The potassium ion is K⁺, not K¹⁺.', show: 'm.2', focus: 'm.2' },
        { say: 'Write M G two plus, not M G plus two, and never leave out the sign. The number says how many charges, and the sign says which kind.', caption: 'Write Mg²⁺, not Mg+2, and never leave out the sign. The number says how many charges, and the sign says which kind.', show: 'oops', focus: 'm' },
        { say: 'And remember how the charge arose. A positive ion has lost electrons. It has not gained protons.' },
      ],
    },
    {
      chapter: 'Naming ions',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'naming ions' },
        { kind: 'callout', id: 'pos', tone: 'key', title: 'Positive ions', md: 'keep the name of the element: $\\ce{Na+}$ is the **sodium** ion, $\\ce{Al^3+}$ the **aluminium** ion (aluminum in North America).' },
        { kind: 'callout', id: 'neg', tone: 'key', title: 'Negative ions', md: 'change the end of the element’s name to **-ide**.' },
      ],
      right: [
        {
          kind: 'table',
          id: 't',
          head: ['Element', 'Ion', 'Symbol'],
          rows: [
            ['chlorine', 'chloride', '$\\ce{Cl-}$'],
            ['oxygen', 'oxide', '$\\ce{O^2-}$'],
            ['sulfur', 'sulfide', '$\\ce{S^2-}$'],
            ['nitrogen', 'nitride', '$\\ce{N^3-}$'],
            ['phosphorus', 'phosphide', '$\\ce{P^3-}$'],
          ],
        },
      ],
      lines: [
        { say: 'Names follow two simple rules. A positive ion keeps the name of its element. N A plus is the sodium ion, and A L three plus is the aluminium ion.', caption: 'Names follow two simple rules. A positive ion keeps the name of its element. Na⁺ is the sodium ion, and Al³⁺ is the aluminium ion.', show: ['step', 'pos'] },
        { say: 'A negative ion changes the ending of the element’s name. Chlorine becomes chloride, and oxygen becomes oxide.', show: ['neg', 't.0', 't.1'] },
        { say: 'Sulfur becomes sulfide, nitrogen becomes nitride, and phosphorus becomes phosphide.', show: ['t.2', 't.3', 't.4'] },
      ],
    },
    {
      chapter: 'From the atomic number',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'from the atomic number' }, potassium],
      right: [{ kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['19\\text{ electrons: 2,8,8,1}', '\\text{1 outer electron: a metal}', '\\text{loses 1, leaving 2,8,8}', '\\ce{K+}, \\text{ the potassium ion}'] }],
      lines: [
        { say: 'You can also find the ion from the atomic number alone. Potassium has atomic number nineteen.', show: ['step', 'k', 'k.labels'] },
        { say: 'Nineteen electrons fill the shells as two, eight, eight, one.', show: ['k.arrangement', 'm.0'], focus: 'm.0' },
        { say: 'One outer electron means potassium is a metal in group one, so the atom loses that electron.', show: 'm.1', focus: ['m.1', 'k.a'] },
        { say: 'It is left with two, eight, eight, a full outer shell like argon, and a charge of one plus.', play: 'k.ion', show: ['m.2', 'k.charges'], focus: 'm.2' },
        { say: 'So potassium forms K plus, the potassium ion.', caption: 'So potassium forms K⁺, the potassium ion.', show: 'm.3', focus: 'm.3' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Nitrogen has atomic number $7$. Which ion does it form, and what is the ion called?',
          choices: ['$\\ce{N^3-}$, the nitride ion', '$\\ce{N^3-}$, the nitrogen ion', '$\\ce{N^5+}$, the nitrogen ion', '$\\ce{N^3+}$, the nitride ion'],
          answer: 0,
          working: '$7$ electrons: 2,5. A non-metal gains $8 - 5 = 3$ electrons, so the charge is 3−, and a negative ion ends in -ide: $\\ce{N^3-}$, the nitride ion.',
        },
      ],
      lines: [
        { say: 'Your turn. Nitrogen has atomic number seven. Which ion does it form, and what is the ion called? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. Seven electrons are arranged two, five, so nitrogen is a non-metal that gains three electrons, a charge of three minus. A negative ion changes its ending, so it is the nitride ion. Choice B has the right symbol but the wrong name.', show: 'q.answer' },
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
            ['charge', '→', 'top right', '·', 'number, then sign'],
            ['positive ion', '→', 'element name'],
            ['negative ion', '→', '-ide'],
            ['atomic number', '→', 'arrangement', '→', { text: 'lose or gain', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Write the charge at the top right of the symbol, the number and then the sign. A charge of one is just the sign.', show: ['step', 'recap.0'] },
        { say: 'A positive ion keeps the name of its element, like the sodium ion.', show: 'recap.1' },
        { say: 'A negative ion changes its ending: chloride, oxide, sulfide, nitride and phosphide.', show: 'recap.2' },
        { say: 'And from the atomic number, write the arrangement, find the outer electrons, and decide whether the atom loses or gains.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the two ions',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two ions', md: 'Negative ions change their ending.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Mg²⁺', '→', 'magnesium ion', '·', 'O²⁻', '→', { text: 'oxide ion', on: true }]] },
      ],
      lines: [
        { say: 'Now back to our two ions. The positive ion keeps the name of its element, so M g two plus is the magnesium ion.', show: ['end', 'ans.0'] },
        { say: 'A negative ion changes its ending to i d e, so O two minus is the oxide ion, just as chlorine gives chloride and sulfur gives sulfide. In part four, you will count the electrons in an ion. See you there!' },
      ],
    },
  ],
};

export default video;
