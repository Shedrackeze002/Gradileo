import type { AtomsEl, Explainer } from '@/video/script.ts';

// An aluminium atom (src/video/atoms.ts): in the clip `lose` its three valence electrons drift
// away one at a time, leaving the aluminium ion, Al3+, with ten electrons, 2, 8.
const aluminium: AtomsEl = {
  kind: 'atoms',
  id: 'al',
  span: [8, 8],
  atoms: [{ id: 'al', symbol: 'Al', protons: 13, at: [4, 4.2], tone: 'opp', name: 'aluminium' }],
  clips: {
    lose: {
      phases: [{ dur: 0.4 }, { dur: 1.1, give: [{ from: 'al', to: null, n: 1 }] }, { dur: 1.1, give: [{ from: 'al', to: null, n: 1 }] }, { dur: 1.1, give: [{ from: 'al', to: null, n: 1 }] }, { dur: 0.5 }],
    },
  },
  poster: 'lose',
  height: 520,
};

const video: Explainer = {
  id: 'c20-1-1-d',
  lessonId: 'c20-1-1',
  title: 'Atoms, Ions and the Periodic Table, Part 4: Naming Ions and Counting Electrons',
  style: 'paper',
  thumbnailTitle: 'Naming Ions and Counting Electrons',
  thumbnail: 'al',
  summary:
    'Calcium, in group 2, loses 2 electrons to form Ca2+, and phosphorus, in group 15, gains 3 to form P3-, the phosphide ion. A cation keeps its element’s name and an anion ends in -ide; a charge is written number first, then the sign. Forming an ion changes only the electrons, so electrons = atomic number − charge: Al3+ has 13 − 3 = 10 electrons, and S2- has 16 − (−2) = 18.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Naming ions', md: 'Ca²⁺ and P³⁻', question: 'What are they called, and how many electrons?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Ca²⁺', '·', 'P³⁻']] },
      ],
      lines: [
        { say: 'A short formula, like C a two plus, tells you a lot.', show: 'hook' },
        { say: 'It tells you the element, and how many electrons each atom lost or gained.', show: 'x' },
        { say: 'Take C a two plus and P three minus. What are they called, and how many electrons does each have?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to predict ions, name them, write their charges and count their electrons.' },
      ],
    },
    {
      chapter: 'Predicting two ions',
      layout: 'split',
      leftWidth: 580,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'predicting two ions' }, { kind: 'math', id: 'ca', size: 'md', align: 'left', lines: ['\\text{Calcium: group 2}', '2 \\text{ valence electrons}', '\\text{a metal: loses 2, like argon}', '20 \\text{ protons, } 18 \\text{ electrons}', '\\ce{Ca^2+}\\text{, the calcium ion}'] }],
      right: [{ kind: 'math', id: 'p', size: 'md', align: 'left', lines: ['\\text{Phosphorus: group 15}', '15 - 10 = 5 \\text{ valence electrons}', '\\text{a non-metal: gains } 8 - 5 = 3', '\\text{3 extra electrons: } 3{-}', '\\ce{P^3-}\\text{, the phosphide ion}'] }],
      lines: [
        { say: 'Which ion does calcium form? Calcium is in group two, so it has two valence electrons.', show: ['step', 'ca.0', 'ca.1'], focus: ['ca.0', 'ca.1'] },
        { say: 'It is a metal, so it loses both, leaving the arrangement of argon: twenty protons and eighteen electrons, a charge of two plus. This is the calcium ion.', show: ['ca.2', 'ca.3', 'ca.4'], focus: ['ca.2', 'ca.3', 'ca.4'] },
        { say: 'Which ion does phosphorus form? Phosphorus is in group fifteen, so it has fifteen minus ten, which is five valence electrons.', show: ['p.0', 'p.1'], focus: ['p.0', 'p.1'] },
        { say: 'It is a non-metal, so it gains eight minus five, which is three electrons, to complete an octet. Three extra electrons give a charge of three minus: the phosphide ion.', show: ['p.2', 'p.3', 'p.4'], focus: ['p.2', 'p.3', 'p.4'] },
      ],
    },
    {
      chapter: 'Names and charges',
      layout: 'split',
      leftWidth: 620,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'names and charges' },
        {
          kind: 'table',
          id: 't',
          head: ['Cation', 'Name', 'Anion', 'Name'],
          rows: [
            ['$\\ce{Na+}$', 'sodium', '$\\ce{Cl-}$', 'chloride'],
            ['$\\ce{Mg^2+}$', 'magnesium', '$\\ce{O^2-}$', 'oxide'],
            ['$\\ce{Al^3+}$', 'aluminium', '$\\ce{N^3-}$', 'nitride'],
            ['$\\ce{K+}$', 'potassium', '$\\ce{S^2-}$', 'sulfide'],
            ['$\\ce{Ca^2+}$', 'calcium', '$\\ce{P^3-}$', 'phosphide'],
          ],
        },
      ],
      right: [
        { kind: 'callout', id: 'write', tone: 'key', title: 'Writing a charge', md: 'At the top right, **number first, then the sign**: $\\ce{Mg^2+}$. A charge of 1 is the sign alone: $\\ce{Na+}$, not Na¹⁺.' },
        { kind: 'callout', id: 'type', tone: 'tip', title: 'Typing a charge', md: 'In an answer box, type the charge after ^, number before the sign: `Mg^2+`, `Cl^-`.' },
      ],
      lines: [
        { say: 'A cation keeps the name of its element. N A plus is the sodium ion, and A L three plus is the aluminium ion.', caption: 'A cation keeps the name of its element. Na⁺ is the sodium ion, and Al³⁺ is the aluminium ion.', show: ['step', 't'], focus: ['t.0', 't.2'] },
        { say: 'An anion changes the ending of its element’s name: chloride, oxide, nitride, sulfide and phosphide.', focus: 't' },
        { say: 'A charge is written at the top right, number first, then the sign: the magnesium ion is two plus. A charge of one is the sign alone: N A plus, never N A one plus.', caption: 'A charge is written at the top right, number first, then the sign: the magnesium ion is 2+. A charge of 1 is the sign alone: Na⁺, never Na¹⁺.', show: 'write', focus: 't.1' },
        { say: 'In an answer box, type the charge after a caret, with the number before the sign.', show: 'type' },
      ],
    },
    {
      chapter: 'Counting electrons in an ion',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'counting electrons in an ion' }, aluminium],
      right: [
        { kind: 'callout', id: 'rule', tone: 'key', title: 'Electrons in an ion', md: 'Electrons $=$ atomic number $-$ charge. Only the electrons change; the nucleus stays the same.' },
        { kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\text{protons} = 13', '\\text{neutrons} = 27 - 13 = 14', '\\text{electrons} = 13 - 3 = 10'] },
      ],
      lines: [
        { say: 'Forming an ion changes only the electrons; the nucleus stays the same. So to count the electrons in an ion, start from the atomic number and take away the charge.', show: ['step', 'rule'] },
        { say: 'How many protons, neutrons and electrons are in this aluminium ion, with mass number twenty-seven and a charge of three plus? The atomic number is thirteen, so it has thirteen protons.', show: ['al', 'al.labels', 'al.arrangement', 'm.0'], focus: ['m.0', 'al'] },
        { say: 'The neutrons are twenty-seven minus thirteen, which is fourteen.', show: 'm.1', focus: 'm.1' },
        { say: 'The electrons are thirteen minus three, which is ten, the same number as neon.', show: ['al.charges', 'm.2'], play: 'al.lose', focus: ['m.2', 'al'] },
      ],
    },
    {
      chapter: 'A negative charge adds electrons',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a negative charge adds electrons' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Gaining electrons makes a negative ion', md: 'Electrons are negative, so an atom that **gains** electrons becomes negative. Taking away a negative charge **adds** electrons.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{S^2-}\\text{: } 16 \\text{ protons}', '\\text{electrons} = 16 - (-2) = 16 + 2 = 18'] },
      ],
      lines: [
        { say: 'A positive charge means fewer electrons than protons. A negative charge means more, because taking away a negative number adds electrons.', show: ['step', 'oops'] },
        { say: 'The sulfide ion, S two minus, still has sixteen protons.', caption: 'The sulfide ion, S²⁻, still has sixteen protons.', show: 'm.0', focus: 'm.0' },
        { say: 'Its electrons are sixteen minus negative two, which is sixteen plus two: eighteen electrons, not fourteen.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How many electrons does the ion $\\ce{N^3-}$ have? (Nitrogen, atomic number $7$.)',
          choices: ['$4$', '$7$', '$10$', '$3$'],
          answer: 2,
          working: 'Electrons $=$ atomic number $-$ charge $= 7 - (-3) = 7 + 3 = 10$.',
        },
      ],
      lines: [
        { say: 'Your turn. How many electrons does the nitride ion, N three minus, have? Nitrogen has atomic number seven. Pause the video and try it.', caption: 'Your turn. How many electrons does the nitride ion, N³⁻, have? Nitrogen has atomic number 7. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, ten. The electrons are the atomic number minus the charge: seven minus negative three is seven plus three, which is ten. Choice A, four, takes three away, but a negative ion has gained electrons.', show: 'q.answer' },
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
            ['Ca', '→', '2+', '·', 'P', '→', '3−'],
            ['cation', '→', 'element name', '·', 'anion', '→', '-ide'],
            ['charge', '→', 'number, then sign'],
            ['electrons', '=', { text: 'Z − charge', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The group predicts the ion: calcium forms a two plus ion, and phosphorus a three minus ion.', show: ['step', 'recap.0'] },
        { say: 'A cation keeps its element’s name, and an anion changes its ending, as in chloride, oxide and phosphide.', show: 'recap.1' },
        { say: 'A charge is written number first, then the sign, and a charge of one is the sign alone.', show: 'recap.2' },
        { say: 'And the electrons in an ion are the atomic number minus the charge.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the two ions',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two ions', md: 'Subtract a positive charge, add a negative one.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['calcium ion', '→', '20 − 2 = 18', '·', 'phosphide', '→', { text: '15 + 3 = 18', on: true }]] },
      ],
      lines: [
        { say: 'Now back to our two ions. C a two plus is the calcium ion, and it has twenty minus two, eighteen electrons.', show: ['end', 'ans.0'] },
        { say: 'P three minus is the phosphide ion. Subtracting a negative charge adds electrons, so it has fifteen plus three, also eighteen, just like argon. That completes this lesson. Next, you will see how ions combine into ionic compounds.' },
      ],
    },
  ],
};

export default video;
