import type { Explainer } from '@/video/script.ts';
import { fillRow } from './lib/c10-atoms.ts';

// Helium (2), neon (2,8) and argon (2,8,8) (src/video/atoms.ts): the clip `fill` fills each to a
// full outer shell.
const noble = fillRow(
  'ng',
  [
    ['he', 'He', 2, 'helium', 'good'],
    ['ne', 'Ne', 10, 'neon', 'good'],
    ['ar', 'Ar', 18, 'argon', 'good'],
  ],
  { gap: 6, each: 1.6, height: 340 },
);

const video: Explainer = {
  id: 'c10-2-5-d',
  lessonId: 'c10-2-5',
  title: 'Families of Elements, Part 4: Displacement and the Noble Gases',
  style: 'paper',
  thumbnailTitle: 'Displacement and the Noble Gases',
  thumbnail: 'ng',
  summary:
    'A more reactive halogen displaces a less reactive one from a solution of its halide: chlorine displaces bromide and iodide (Cl₂ + 2KBr → 2KCl + Br₂), bromine displaces only iodide, and iodine displaces neither. The noble gases of group 18 have full outer shells, so they hardly react, which makes helium, argon and neon useful in balloons, light bulbs, welding and signs.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Displacement and noble gases', md: 'Chlorine water is added to potassium bromide solution.', question: 'Why does it turn orange?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Cl₂', '+', 'KBr', '→', 'orange']] },
      ],
      lines: [
        { say: 'Add chlorine water to a colourless solution of potassium bromide, and it turns orange.', show: 'hook' },
        { say: 'Add iodine solution to the same potassium bromide instead, and nothing happens at all.', show: 'x' },
        { say: 'So why does chlorine change it, and iodine not?', show: 'hook.question' },
        { say: 'By the end of this part, you will use the order of reactivity of the halogens to predict these reactions, and meet the noble gases.' },
      ],
    },
    {
      chapter: 'Displacement reactions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'displacement reactions' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Displacement reaction', md: 'A more reactive halogen takes the electron from the halide ion of a less reactive halogen, and pushes it out of the compound.' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{chlorine} + \\text{potassium bromide} \\rightarrow', '\\text{potassium chloride} + \\text{bromine}', '\\ce{Cl2 + 2KBr -> 2KCl + Br2}'] },
      ],
      lines: [
        { show: 'step', say: 'A halogen dissolved in water can react with a solution of a halide: a compound containing a halide ion, such as chloride, bromide or iodide.' },
        { say: 'A more reactive halogen takes the electron from the halide ion of a less reactive halogen, and pushes it out of the compound. This is a displacement reaction.', show: 'def' },
        { say: 'Chlorine and potassium bromide react to form potassium chloride and bromine, so the mixture turns orange.', show: ['m.0', 'm.1'], focus: ['m.0', 'm.1'] },
        { say: 'In symbols: C L two, plus two K B R, gives two K C L, plus B R two.', caption: 'In symbols: Cl₂ + 2KBr → 2KCl + Br₂.', show: 'm.2', focus: 'm.2' },
        { say: 'A less reactive halogen cannot displace a more reactive one. Iodine added to potassium bromide leaves it unchanged.' },
      ],
    },
    {
      chapter: 'Predicting displacement',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'predicting displacement' },
        {
          kind: 'table',
          id: 't',
          head: ['Added to…', 'potassium chloride', 'potassium bromide', 'potassium iodide'],
          rows: [
            ['chlorine water', '—', 'reacts: turns orange', 'reacts: turns brown'],
            ['bromine water', 'no reaction', '—', 'reacts: turns brown'],
            ['iodine solution', 'no reaction', 'no reaction', '—'],
          ],
        },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\ce{Br2 + 2NaI -> 2NaBr + I2}'] },
      ],
      lines: [
        { say: 'Here is the pattern. Chlorine displaces bromide and iodide, so the solutions turn orange and brown as bromine and iodine form.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'Bromine displaces only iodide. And iodine displaces neither.', show: ['t.1', 't.2'], focus: ['t.1', 't.2'] },
        { say: 'Fluorine is left out of these tests, because it is so reactive that it reacts with the water itself.', focus: 't' },
        { say: 'Bromine water is added to sodium iodide solution. Bromine is above iodine, so it is more reactive, and it displaces the iodide. Sodium bromide and iodine form, and the solution turns brown.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'The noble gases',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the noble gases' },
        noble,
        {
          kind: 'bullets',
          id: 'b',
          items: ['**Helium**: balloons and airships; less dense than air, and it cannot burn', '**Argon**: light bulbs and welding, so hot metal cannot react with oxygen', '**Neon**: glows red-orange in advertising signs'],
        },
      ],
      lines: [
        { say: 'The noble gases in group eighteen have full outer shells: two electrons for helium, and eight for the others. Watch each shell fill up.', show: ['step', 'ng', 'ng.labels', 'ng.arrangement'], play: 'ng.fill' },
        { say: 'A full outer shell is very stable, so they hardly gain, lose or share electrons. They are colourless gases of single atoms, and they hardly react at all.', focus: 'ng' },
        { say: 'That makes them useful. Helium fills balloons and airships: it is much less dense than air, and unlike hydrogen it cannot burn.', show: 'b.0', focus: 'b.0' },
        { say: 'Argon fills some light bulbs and surrounds the metal in welding, so the hot metal cannot react with oxygen. And neon glows red-orange in advertising signs.', show: ['b.1', 'b.2'], focus: ['b.1', 'b.2'] },
        { say: 'Their boiling points rise down the group, from helium, the lowest of any element.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Iodine solution is added to a colourless solution of potassium chloride. Does a reaction happen? (In group $17$, from the top down: fluorine, chlorine, bromine, iodine.)',
          choices: [
            'Yes: iodine displaces the chloride ions, and chlorine forms.',
            'No: iodine is less reactive than chlorine, so it cannot displace the chloride ions.',
            'Yes: chlorine is more reactive, so the solution turns brown.',
            'No: iodine is more reactive than chlorine, so it cannot displace the chloride ions.',
          ],
          answer: 1,
          working: 'Iodine is below chlorine in group 17, so it is less reactive. It cannot take an electron from the chloride ions, so there is no reaction.',
        },
      ],
      lines: [
        { say: 'Your turn. Iodine solution is added to a colourless solution of potassium chloride. Does a reaction happen? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B: no reaction. Iodine is below chlorine in group seventeen, so it is less reactive, and it cannot take an electron from the chloride ions. Choice D has the order of reactivity the wrong way round.', show: 'q.answer' },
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
            ['more reactive halogen', '→', { text: 'displaces less reactive', on: true }],
            ['Cl', '>', 'Br', '>', 'I'],
            ['noble gases', '→', 'full shells', '→', 'hardly react'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A more reactive halogen displaces a less reactive one from a solution of its halide.', show: ['step', 'recap.0'] },
        { say: 'Chlorine displaces bromide and iodide, bromine displaces only iodide, and iodine displaces neither.', show: 'recap.1' },
        { say: 'The noble gases have full outer shells, so they hardly react, which makes them useful.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the bromide',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the bromide', md: 'Chlorine pushes the bromine out.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Cl₂ + 2KBr', '→', '2KCl + Br₂', '·', { text: 'orange', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the bromide. Chlorine is more reactive than bromine, so it takes bromine’s place, forming potassium chloride and setting bromine free. The orange is the bromine.', show: ['end', 'ans.0'] },
        { say: 'Iodine is less reactive than bromine, so it cannot push bromine out, and nothing happens. That completes this lesson, and this unit on atoms and the periodic table.' },
      ],
    },
  ],
};

export default video;
