import type { Explainer } from '@/video/script.ts';
import { saltAndSugar } from './lib/c20-particles.ts';

const video: Explainer = {
  id: 'c20-3-6-c',
  lessonId: 'c20-3-6',
  title: 'Acids, Bases and Neutralisation, Part 3: Acidic, Basic or Neutral?',
  style: 'paper',
  thumbnailTitle: 'Acidic, Basic or Neutral?',
  thumbnail: false,
  summary:
    'A formula shows whether a solution is acidic, basic or neutral: acids such as HCl, HNO₃ and CH₃COOH form H₃O⁺ ions; hydroxides and ammonia form OH⁻ ions; salts such as NaCl and molecular compounds such as sucrose and ethanol form neither, so their solutions are neutral. An OH in a formula does not make a base, and an H does not make an acid.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Acidic, basic or neutral?', md: 'Ethanol has OH. Ammonia has three hydrogens.', question: 'Is ethanol a base, and ammonia an acid?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['C₂H₅OH', '·', 'NH₃']] },
      ],
      lines: [
        { say: 'Ethanol has O H in its formula, and ammonia has three hydrogen atoms.', show: 'hook' },
        { say: 'Metal hydroxides have O H and are bases, and acids give away hydrogen.', show: 'x' },
        { say: 'So is ethanol a base, and is ammonia an acid?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to tell from a formula whether a solution is acidic, basic or neutral.' },
      ],
    },
    {
      chapter: 'What to look for',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'what to look for' },
        {
          kind: 'table',
          id: 't',
          head: ['Acidic: forms $\\ce{H3O+}$', 'Basic: forms $\\ce{OH-}$', 'Neutral: forms neither'],
          rows: [
            ['hydrochloric acid, $\\ce{HCl(aq)}$', 'sodium hydroxide, $\\ce{NaOH(aq)}$', 'sodium chloride, $\\ce{NaCl(aq)}$'],
            ['nitric acid, $\\ce{HNO3(aq)}$', 'potassium hydroxide, $\\ce{KOH(aq)}$', 'potassium nitrate, $\\ce{KNO3(aq)}$'],
            ['sulfuric acid, $\\ce{H2SO4(aq)}$', 'lithium hydroxide, $\\ce{LiOH(aq)}$', 'calcium chloride, $\\ce{CaCl2(aq)}$'],
            ['acetic acid, $\\ce{CH3COOH(aq)}$', 'barium hydroxide, $\\ce{Ba(OH)2(aq)}$', 'sucrose, $\\ce{C12H22O11(aq)}$'],
            ['hydrofluoric acid, $\\ce{HF(aq)}$', 'ammonia, $\\ce{NH3(aq)}$', 'ethanol, $\\ce{C2H5OH(aq)}$'],
          ],
        },
      ],
      lines: [
        { say: 'The theory tells you what to look for. Acids form hydronium ions in water. Hydroxides and ammonia form hydroxide ions. Substances that form neither are neutral.', show: ['step', 't'] },
        { say: 'The acids are the ones named in lesson one point three: hydrochloric, nitric, sulfuric, acetic and hydrofluoric acid. Most of their formulas begin with H.', caption: 'The acids are the ones named in lesson 1.3: hydrochloric, nitric, sulfuric, acetic and hydrofluoric acid. Most of their formulas begin with H.', focus: ['t.0', 't.1', 't.2', 't.3', 't.4'] },
        { say: 'Acetic acid is written C H three C O O H, because only the last hydrogen, the one in the C O O H group, ionises.', caption: 'Acetic acid is written CH₃COOH, because only the last hydrogen, the one in the COOH group, ionises.', focus: 't.3' },
        { say: 'The bases are the metal hydroxides, such as sodium, potassium and barium hydroxide, and ammonia.', focus: 't' },
      ],
    },
    {
      chapter: 'Salts and molecules',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'salts and molecules' },
        {
          kind: 'bullets',
          id: 'b',
          items: [
            '**Salts** such as $\\ce{NaCl}$, $\\ce{KNO3}$ and $\\ce{CaCl2}$ form ions, so their solutions conduct, but the ions are neither $\\ce{H3O+}$ nor $\\ce{OH-}$.',
            '**Molecular compounds** such as sucrose and ethanol form no ions at all.',
            'Not every salt is neutral: some react with water to make an acidic or basic solution, as you will see in later chemistry courses.',
          ],
        },
      ],
      lines: [
        { say: 'Salts such as sodium chloride, potassium nitrate and calcium chloride form ions, so their solutions conduct. But the ions are neither hydronium nor hydroxide, so the solutions are neutral.', show: ['step', 'b.0'] },
        { say: 'Molecular compounds such as sucrose and ethanol form no ions at all. Their solutions are neutral too.', show: 'b.1' },
        { say: 'Not every salt is neutral, though. Some react with water to make an acidic or basic solution, as you will see in later chemistry courses.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Ions or molecules, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'ions or molecules, up close' }, { ...saltAndSugar('ss', 400), key: true }],
      lines: [
        { say: 'Here is the difference up close: a crystal of salt and a lump of sugar, dropped into water side by side.', show: ['step', 'ss', 'ss.labels', 'ss.key'] },
        { say: 'The salt, an ionic compound, comes apart into separate ions. The sugar, a molecular compound, comes apart into whole molecules, and every atom stays bonded inside them.', play: 'ss.drop' },
        { say: 'A molecular compound with O H in its formula behaves the same way: the O H stays inside the molecule, so no hydroxide ions are set free.', caption: 'A molecular compound with OH in its formula behaves the same way: the OH stays inside the molecule, so no hydroxide ions are set free.' },
      ],
    },
    {
      chapter: 'An OH does not make a base',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'an OH does not make a base' },
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'An OH does not make a base', md: 'Ethanol, $\\ce{C2H5OH}$, has OH in its formula, but it is a molecular compound: the OH is bonded into the molecule and never comes off as an $\\ce{OH-}$ ion, so ethanol is **neutral**. In the same way, an H in a formula does not make an acid: ammonia, $\\ce{NH3}$, is a **base**.' },
      ],
      lines: [
        { say: 'Back to ethanol. It has O H in its formula, but it is a molecular compound.', caption: 'Back to ethanol. It has OH in its formula, but it is a molecular compound.', show: ['step', 'oops'] },
        { say: 'The O H is bonded into the molecule, and never comes off as a hydroxide ion. So ethanol is neutral, not basic.', caption: 'The OH is bonded into the molecule, and never comes off as a hydroxide ion. So ethanol is neutral, not basic.' },
        { say: 'In the same way, an H in a formula does not make an acid. Ammonia has three hydrogen atoms, and it is a base: it reacts with water to form hydroxide ions.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which of these solutions is basic?',
          choices: ['ethanol, $\\ce{C2H5OH(aq)}$', 'sodium chloride, $\\ce{NaCl(aq)}$', 'acetic acid, $\\ce{CH3COOH(aq)}$', 'ammonia, $\\ce{NH3(aq)}$'],
          answer: 3,
          working: 'Ammonia reacts with water to form $\\ce{OH-}$ ions. Ethanol and sodium chloride form neither $\\ce{H3O+}$ nor $\\ce{OH-}$, and acetic acid forms $\\ce{H3O+}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Which of these solutions is basic? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, ammonia. It reacts with water to form hydroxide ions. Choice A, ethanol, is the trap: its O H never comes off as an ion, so it is neutral.', caption: 'The answer is D, ammonia. It reacts with water to form hydroxide ions. Choice A, ethanol, is the trap: its OH never comes off as an ion, so it is neutral.', show: 'q.answer' },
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
            ['acids', '→', 'H₃O⁺', '→', 'acidic'],
            ['hydroxides, NH₃', '→', 'OH⁻', '→', 'basic'],
            ['salts like NaCl', '·', 'sugar', '·', 'ethanol', '→', 'neutral'],
            ['OH in formula', '≠', { text: 'base', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Acids, such as hydrochloric acid and acetic acid, form hydronium ions, so their solutions are acidic.', show: ['step', 'recap.0'] },
        { say: 'Hydroxides and ammonia form hydroxide ions, so their solutions are basic.', show: 'recap.1' },
        { say: 'Salts such as sodium chloride, and molecular compounds such as sucrose and ethanol, form neither, so their solutions are neutral.', show: 'recap.2' },
        { say: 'And an O H in a formula does not make a base.', caption: 'And an OH in a formula does not make a base.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the two formulas',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the two formulas', md: 'What matters is the ions they form.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['ethanol', '→', 'neutral', '·', 'ammonia', '→', { text: 'basic', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the two formulas. Ethanol’s O H is covalently bonded to carbon, so it never forms hydroxide ions, and its solution is neutral.', show: ['end', 'ans.0'] },
        { say: 'Ammonia takes a hydrogen ion from water instead of giving one away, which leaves hydroxide ions behind. So ammonia is a base, not an acid. In part four, you will see what happens when an acid and a base meet. See you there!' },
      ],
    },
  ],
};

export default video;
