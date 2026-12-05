import type { Explainer } from '@/video/script.ts';
import { oneIon } from './lib/c10-atoms.ts';

/** An aluminium atom, 2,8,3, that loses its three outer electrons to become the aluminium ion. */
const aluminium = oneIon('al', { symbol: 'Al', protons: 13, name: 'aluminium' }, 3, 420);

/** A sulfur atom, 2,8,6, that gains two electrons to become the sulfide ion, 2,8,8. */
const sulfur = oneIon('s', { symbol: 'S', protons: 16, name: 'sulfur' }, -2, 420);

const video: Explainer = {
  id: 'c10-3-1-d',
  lessonId: 'c10-3-1',
  title: 'Ions, Part 4: Counting Electrons in Ions',
  style: 'paper',
  thumbnailTitle: 'Counting Electrons in Ions',
  thumbnail: 's',
  summary:
    'An ion has the same protons as its atom, so only the electrons change: a positive ion has the atomic number minus the charge, and a negative ion the atomic number plus the charge. Al3+ has 13 - 3 = 10 electrons, arranged 2,8, and S2- has 16 + 2 = 18, arranged 2,8,8. Many ions share the arrangement 2,8 or 2,8,8.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Electrons in an ion', md: 'Aluminium has atomic number 13 and forms Al³⁺.', question: 'How many electrons does the ion have?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Al', '·', 'Z = 13', '·', '3+']] },
      ],
      lines: [
        { say: 'An ion’s charge comes from electrons gained or lost, so the number of electrons changes.', show: 'hook' },
        { say: 'Aluminium has atomic number thirteen, and it forms an ion with a charge of three plus.', show: 'x' },
        { say: 'Just two numbers. How many electrons does the aluminium ion have?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to count the electrons in any ion, and write how they are arranged.' },
      ],
    },
    {
      chapter: 'Two rules',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'two rules' },
        { kind: 'text', id: 'same', size: 'md', align: 'center', md: 'An ion has the **same protons** as its atom: the atomic number. Only the electrons change.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{positive ion: electrons} = \\text{atomic number} - \\text{charge}', '\\text{negative ion: electrons} = \\text{atomic number} + \\text{charge}'] },
      ],
      lines: [
        { say: 'An ion has the same number of protons as its atom: the atomic number. Only the electrons change.', show: ['step', 'same'] },
        { say: 'A positive ion has lost electrons. So its electrons are the atomic number, minus the size of the charge.', show: 'm.0', focus: 'm.0' },
        { say: 'A negative ion has gained electrons. So its electrons are the atomic number, plus the size of the charge.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'A positive ion',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'a positive ion' }, aluminium],
      right: [{ kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\ce{Al^3+}\\text{: atomic number 13}', '\\text{atom: 2,8,3}', '\\text{lost 3: } 13 - 3 = 10', '\\text{ion: 2,8 (like neon)}'] }],
      lines: [
        { say: 'How many electrons are in A L three plus, and how are they arranged? Aluminium has atomic number thirteen.', caption: 'How many electrons are in Al³⁺, and how are they arranged? Aluminium has atomic number thirteen.', show: ['step', 'al', 'al.labels', 'm.0'], focus: 'm.0' },
        { say: 'The atom has thirteen protons, and thirteen electrons arranged two, eight, three.', show: ['al.arrangement', 'm.1'], focus: 'm.1' },
        { say: 'A charge of three plus means it has lost three electrons. Thirteen minus three is ten.', show: 'm.2', focus: ['m.2', 'al.a'] },
        { say: 'Watch the three outer electrons go, leaving the shells two, eight, like neon. So the aluminium ion has ten electrons.', play: 'al.ion', show: ['al.charges', 'm.3'], focus: 'm.3' },
      ],
    },
    {
      chapter: 'A negative ion',
      layout: 'split',
      leftWidth: 520,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'a negative ion' }, sulfur],
      right: [{ kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\ce{S^2-}\\text{: atomic number 16}', '\\text{atom: 2,8,6}', '\\text{gained 2: } 16 + 2 = 18', '\\text{ion: 2,8,8 (like argon)}'] }],
      lines: [
        { say: 'Now the sulfide ion, S two minus. Sulfur has atomic number sixteen.', caption: 'Now the sulfide ion, S²⁻. Sulfur has atomic number sixteen.', show: ['step', 's', 's.labels', 'm.0'], focus: 'm.0' },
        { say: 'The atom has sixteen electrons, arranged two, eight, six.', show: ['s.arrangement', 'm.1'], focus: 'm.1' },
        { say: 'A charge of two minus means it has gained two electrons. Sixteen plus two is eighteen.', show: 'm.2', focus: 'm.2' },
        { say: 'The two new electrons go into the outer shell, which now holds eight: two, eight, eight, like argon.', play: 's.ion', show: ['s.charges', 'm.3'], focus: 'm.3' },
      ],
    },
    {
      chapter: 'Same arrangement, different ions',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 4, label: 'same arrangement, different ions' },
        {
          kind: 'table',
          id: 't',
          head: ['Ion', 'Protons', 'Electrons', 'Shells'],
          rows: [
            ['$\\ce{Na+}$', '11', '10', '2,8'],
            ['$\\ce{Mg^2+}$', '12', '10', '2,8'],
            ['$\\ce{Al^3+}$', '13', '10', '2,8'],
            ['$\\ce{O^2-}$', '8', '10', '2,8'],
            ['$\\ce{F-}$', '9', '10', '2,8'],
          ],
        },
      ],
      right: [{ kind: 'callout', id: 'oops', tone: 'mistake', title: 'Gaining electrons makes a negative ion', md: '$\\ce{O^2-}$ has $8 + 2 = 10$ electrons, not $8 - 2 = 6$. Check: $8$ protons and $10$ electrons give $8 - 10 = -2$.' }],
      lines: [
        { say: 'Notice something. The sodium, magnesium and aluminium ions, the oxide ion and the fluoride ion all have ten electrons, arranged two, eight.', show: ['step', 't'] },
        { say: 'Ions of different elements can share an electron arrangement. What tells them apart is the number of protons, and so the charge.', focus: 't' },
        { say: 'One mistake to avoid: gaining electrons makes an ion more negative. The oxide ion has eight plus two, which is ten electrons, not eight minus two.', show: 'oops' },
        { say: 'If you are unsure, check. Eight protons and ten electrons give eight minus ten, which is negative two, the charge in the symbol.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'How many electrons are in the ion $\\ce{Ca^2+}$? (The atomic number of calcium is $20$.)',
          choices: ['$22$', '$20$', '$2$', '$18$'],
          answer: 3,
          working: 'A charge of 2+ means the atom lost $2$ electrons: $20 - 2 = 18$.',
        },
      ],
      lines: [
        { say: 'Your turn. How many electrons are in the calcium ion, C A two plus? The atomic number of calcium is twenty. Pause the video and try it.', caption: 'Your turn. How many electrons are in the calcium ion, Ca²⁺? The atomic number of calcium is twenty. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, eighteen. A charge of two plus means the atom lost two electrons, and twenty minus two is eighteen. Choice A adds the charge, but a positive ion has fewer electrons than protons.', show: 'q.answer' },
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
            ['positive ion', '→', 'Z − charge', '·', 'Al³⁺ = 10'],
            ['negative ion', '→', 'Z + charge', '·', 'S²⁻ = 18'],
            ['2,8', '→', 'like neon', '·', '2,8,8', '→', 'like argon'],
            ['protons − electrons', '=', { text: 'charge', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A positive ion has the atomic number minus the charge in electrons. The aluminium ion has ten.', show: ['step', 'recap.0'] },
        { say: 'A negative ion has the atomic number plus the charge. The sulfide ion has eighteen.', show: 'recap.1' },
        { say: 'Many ions are arranged two, eight, like neon, or two, eight, eight, like argon.', show: 'recap.2' },
        { say: 'And protons minus electrons always gives the charge.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to aluminium',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to aluminium', md: 'Subtract the charge from the atomic number.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['13 − 3', '=', '10 electrons', '→', { text: '2, 8', on: true }]] },
      ],
      lines: [
        { say: 'Now back to aluminium. A positive ion has lost electrons, so it has the atomic number minus the charge: thirteen take away three, which is ten.', show: ['end', 'ans.0'] },
        { say: 'Ten electrons are arranged two, eight, the same as neon. Check: thirteen protons minus ten electrons gives the charge of three plus. That completes this lesson on ions. Next, you will see how positive and negative ions join to make compounds.' },
      ],
    },
  ],
};

export default video;
