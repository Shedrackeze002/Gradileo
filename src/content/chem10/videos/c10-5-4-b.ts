import type { Explainer } from '@/video/script.ts';
import { neutralizing } from './lib/c10-particles.ts';

const video: Explainer = {
  id: 'c10-5-4-b',
  lessonId: 'c10-5-4',
  title: 'Neutralization, Part 2: Naming Salts',
  style: 'paper',
  thumbnailTitle: 'Naming Salts',
  thumbnail: 'nz',
  summary:
    'A salt’s name has two parts: the metal from the base, then a word from the acid. Hydrochloric acid makes chlorides, sulfuric acid sulfates and nitric acid nitrates, and metal oxides react just like metal hydroxides: sulfuric acid + magnesium oxide → magnesium sulfate + water. The second word is not an element’s name: sodium chloride, not sodium chlorine.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Naming salts', md: 'Sulfuric acid meets magnesium oxide.', question: 'What salt does it make?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['H₂SO₄', '+', 'MgO', '→', '?']] },
      ],
      lines: [
        { say: 'Sodium chloride is only one salt. Magnesium sulfate, potassium nitrate and calcium chloride are salts too.', show: 'hook' },
        { say: 'Take sulfuric acid and magnesium oxide, a base.', show: 'x' },
        { say: 'They neutralize each other and make a salt and water. Which salt?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to name the salt that an acid and a base make, and write the word equation.' },
      ],
    },
    {
      chapter: 'Two-part names',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'two-part names' },
        {
          kind: 'bullets',
          id: 'rules',
          items: ['The **first word** is the [[brand:metal from the base]]: sodium from sodium hydroxide, magnesium from magnesium oxide.', 'The **second word** comes from the [[good:acid]].'],
        },
        {
          kind: 'table',
          id: 't',
          head: ['Acid', 'Formula', 'Salts it makes', 'Example'],
          rows: [
            ['hydrochloric acid', '$\\ce{HCl}$', '[[good:chlorides]]', 'sodium chloride'],
            ['sulfuric acid', '$\\ce{H2SO4}$', '[[good:sulfates]]', 'magnesium sulfate'],
            ['nitric acid', '$\\ce{HNO3}$', '[[good:nitrates]]', 'potassium nitrate'],
          ],
        },
      ],
      lines: [
        { say: 'A salt’s name has two parts. The first word is the metal from the base: sodium from sodium hydroxide, or magnesium from magnesium oxide.', show: ['step', 'rules.0'] },
        { say: 'The second word comes from the acid.', show: 'rules.1' },
        { say: 'Hydrochloric acid makes chlorides, such as sodium chloride.', show: 't.0', focus: 't.0' },
        { say: 'Sulfuric acid makes sulfates, such as magnesium sulfate.', show: 't.1', focus: 't.1' },
        { say: 'And nitric acid makes nitrates, such as potassium nitrate.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'Where the two parts come from',
      layout: 'split',
      leftWidth: 500,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'where the two parts come from' }, neutralizing('nz', 400)],
      right: [{ kind: 'math', id: 'm', size: 'md', align: 'left', lines: ['\\text{sodium hydroxide} \\to \\textbf{sodium}', '\\text{hydrochloric acid} \\to \\textbf{chloride}', '\\Rightarrow\\ \\text{sodium chloride}'] }],
      lines: [
        { say: 'You can see both parts of a name in the reaction itself. Here hydrochloric acid and sodium hydroxide react: their hydrogen ions and hydroxide ions join as water.', show: ['step', 'nz', 'nz.labels', 'nz.tally'], play: 'nz.go' },
        { say: 'Left behind are the sodium ions, in purple, which came from the base, and the chloride ions, in green, which came from the acid.', show: ['m.0', 'm.1'], focus: 'nz.b' },
        { say: 'Together they make the salt, and its name puts them in that order: sodium chloride.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Sulfuric acid and magnesium oxide',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'sulfuric acid and magnesium oxide' },
        { kind: 'callout', id: 'tip', tone: 'key', title: 'Oxides are bases too', md: 'Metal oxides neutralize acids in just the same way as metal hydroxides: the products are still a salt and water.' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Write the word equation for the reaction of sulfuric acid with magnesium oxide.' },
        {
          kind: 'bullets',
          id: 'steps',
          items: ['The metal from the base is [[brand:magnesium]].', 'Sulfuric acid makes [[good:sulfates]].', 'sulfuric acid + magnesium oxide → [[brand:magnesium]] [[good:sulfate]] + water'],
        },
      ],
      lines: [
        { say: 'Metal oxides neutralize acids in just the same way as metal hydroxides. The products are still a salt and water.', show: ['step', 'tip'] },
        { say: 'Write the word equation for the reaction of sulfuric acid with magnesium oxide.', show: 'q' },
        { say: 'The metal from the base is magnesium. And sulfuric acid makes sulfates.', show: ['steps.0', 'steps.1'] },
        { say: 'So the word equation is: sulfuric acid plus magnesium oxide gives magnesium sulfate plus water.', show: 'steps.2', focus: 'steps.2' },
      ],
    },
    {
      chapter: 'Working backwards',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'working backwards' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'Which acid and which metal hydroxide react to make potassium nitrate and water?' },
        {
          kind: 'bullets',
          id: 'steps',
          items: ['The metal in the salt, [[brand:potassium]], comes from the base: potassium hydroxide.', '[[good:Nitrates]] come from nitric acid.', 'nitric acid + potassium hydroxide → [[brand:potassium]] [[good:nitrate]] + water'],
        },
      ],
      lines: [
        { say: 'You can also work backwards. Which acid and which metal hydroxide react to make potassium nitrate and water?', show: ['step', 'q'] },
        { say: 'The metal in the salt, potassium, comes from the base. So the base is potassium hydroxide.', show: 'steps.0' },
        { say: 'Nitrates come from nitric acid.', show: 'steps.1' },
        { say: 'So nitric acid plus potassium hydroxide gives potassium nitrate plus water.', show: 'steps.2', focus: 'steps.2' },
      ],
    },
    {
      chapter: 'Chloride, not chlorine',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'chloride, not chlorine' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'Chloride, not chlorine', md: 'The second word of a salt’s name is not the name of an element. Hydrochloric acid makes sodium **chloride**, not "sodium chlorine", and sulfuric acid makes sodium **sulfate**, not "sodium sulfur" or "sodium sulfide".' },
        { kind: 'callout', id: 'note', tone: 'key', title: 'Sulfide or sulfate?', md: 'A **sulfide** contains only sulfur. A **sulfate** also contains oxygen.' },
      ],
      lines: [
        { say: 'Be careful with the second word. It is not the name of an element.', show: ['step', 'oops'] },
        { say: 'Hydrochloric acid makes sodium chloride, not sodium chlorine. And sulfuric acid makes sodium sulfate, not sodium sulfur.' },
        { say: 'It is not sodium sulfide either. A sulfide contains only sulfur, but a sulfate also contains oxygen.', show: 'note' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which salt forms when sulfuric acid reacts with potassium hydroxide?',
          choices: ['Potassium sulfur', 'Potassium nitrate', 'Potassium sulfate', 'Potassium chloride'],
          answer: 2,
          working: 'The metal comes from potassium hydroxide: potassium. Sulfuric acid makes sulfates. The salt is potassium sulfate: sulfuric acid + potassium hydroxide → potassium sulfate + water.',
        },
      ],
      lines: [
        { say: 'Your turn. Which salt forms when sulfuric acid reacts with potassium hydroxide? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, potassium sulfate. The metal comes from the base, potassium, and sulfuric acid makes sulfates. Choice A uses the name of the element, sulfur, which is wrong.', show: 'q.answer' },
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
            ['metal from the base', '+', 'word from the acid'],
            ['HCl', '→', 'chloride', '·', 'H₂SO₄', '→', 'sulfate', '·', 'HNO₃', '→', 'nitrate'],
            ['metal oxides', '·', 'hydroxides', '→', 'bases'],
            ['chloride', '·', { text: 'not chlorine', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A salt’s name is the metal from the base, then a word from the acid.', show: ['step', 'recap.0'] },
        { say: 'Hydrochloric acid makes chlorides, sulfuric acid makes sulfates, and nitric acid makes nitrates.', show: 'recap.1' },
        { say: 'Metal oxides and metal hydroxides are both bases, and both make a salt and water.', show: 'recap.2' },
        { say: 'And it is chloride, not chlorine.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the salt',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the salt', md: 'Metal from the base, word from the acid.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['magnesium', '+', 'sulfate', '→', { text: 'magnesium sulfate', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the salt. Its first name comes from the metal in the base, magnesium, and its second from the acid, sulfuric acid gives sulfate.', show: ['end', 'ans.0'] },
        { say: 'So the salt is magnesium sulfate, and the word equation is sulfuric acid plus magnesium oxide gives magnesium sulfate and water. In part three, you will write the formulas of salts. See you there!' },
      ],
    },
  ],
};

export default video;
