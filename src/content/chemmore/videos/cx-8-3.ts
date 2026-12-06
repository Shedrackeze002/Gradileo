import type { Explainer } from '@/video/script.ts';
import { precipitating } from '../../chem20/videos/lib/c20-particles.ts';

const video: Explainer = {
  id: 'cx-8-3',
  lessonId: 'cx-8-3',
  title: 'Group 7, the Halogens',
  style: 'paper',
  thumbnail: false,
  summary:
    'Down Group 7, boiling points rise while electronegativity and oxidising ability fall, so a halogen displaces the halide ions below it. Chlorine disproportionates in water, killing bacteria, and makes bleach with cold sodium hydroxide. Silver nitrate identifies halide ions by the colour of the precipitate, and halide ions become stronger reducing agents down the group.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Group 7', md: 'Chlorine in drinking water.', question: 'A poison that keeps water safe?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Cl₂', '→', 'poison', '·', 'Cl₂', '→', 'safe water']] },
      ],
      lines: [
        { say: 'Chlorine is a poisonous gas.', show: 'hook' },
        { say: 'Yet it is added to drinking water, and is the active part of bleach.', show: 'x' },
        { say: 'How can a poison make water safe?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will explain the trends down Group seven, and test for halide ions.' },
      ],
    },
    {
      chapter: 'Trends and displacement',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'trends and displacement' },
        { kind: 'bullets', id: 'b', items: ['Boiling points rise: bigger molecules, stronger van der Waals forces', 'Electronegativity and oxidising ability fall'] },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{Cl2 + 2I- -> 2Cl- + I2}'] },
      ],
      lines: [
        { say: 'Down the group, the molecules get bigger, with more electrons, so the boiling points rise.', show: ['step', 'b.0'] },
        { say: 'The atoms get bigger too, so they attract electrons less strongly. Electronegativity and oxidising ability both fall.', show: 'b.1' },
        { say: 'So a halogen displaces the halide ions below it. Chlorine oxidises iodide ions to iodine, and the solution turns brown.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Chlorine in water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'chlorine in water' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{Cl2 + H2O <=> HCl + HClO}', '\\ce{Cl2 + 2NaOH -> NaClO + NaCl + H2O}'] }],
      lines: [
        { say: 'Chlorine reacts with water. It is oxidised to plus one and reduced to minus one at the same time, which is called disproportionation. The chloric one acid kills bacteria.', caption: 'Chlorine reacts with water. It is oxidised to +1 and reduced to −1 at the same time, which is called disproportionation. The chloric(I) acid kills bacteria.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Chlorine is toxic, but the amounts used are small, and preventing diseases such as cholera outweighs the risk.' },
        { say: 'With cold, dilute sodium hydroxide, chlorine makes bleach.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Testing for halides',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'testing for halides' },
        { kind: 'table', id: 't', head: ['Halide', 'With silver nitrate', 'Ammonia'], rows: [['Chloride', 'white', 'dissolves in dilute'], ['Bromide', 'cream', 'dissolves in concentrated'], ['Iodide', 'yellow', 'does not dissolve']] },
      ],
      lines: [
        { show: 'step', say: 'To identify a halide ion, add dilute nitric acid, then silver nitrate.' },
        { say: 'Chloride gives a white precipitate, which dissolves in dilute ammonia.', show: 't.0', focus: 't.0' },
        { say: 'Bromide gives cream, which dissolves only in concentrated ammonia.', show: 't.1', focus: 't.1' },
        { say: 'And iodide gives yellow, which does not dissolve at all.', show: 't.2', focus: 't.2' },
        { say: 'Down the group, the halide ions are also stronger reducing agents, so iodide reduces concentrated sulfuric acid all the way to hydrogen sulfide.' },
      ],
    },
    {
      chapter: 'Silver chloride, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'silver chloride, up close' }, precipitating('pr')],
      lines: [
        { say: 'Here is the chloride test up close: silver nitrate solution mixed with a solution of chloride ions.', show: ['step', 'pr', 'pr.labels', 'pr.key'] },
        { say: 'Wherever a silver ion meets a chloride ion, they lock together and sink as solid silver chloride: the white precipitate.', show: 'pr.tally', play: 'pr.mix' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Not hydrochloric acid', md: 'Acidify with **nitric** acid. Hydrochloric acid adds chloride ions, giving a white precipitate whatever the sample.' }],
      lines: [{ say: 'A common mistake is to acidify with hydrochloric acid. That adds chloride ions, which give a white precipitate whatever the sample was. Use nitric acid.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Bromine water is added to potassium iodide solution. What happens?',
          choices: ['Iodine forms and the solution turns brown', 'No reaction, as bromine is below iodine', 'Chlorine gas is given off', 'A cream precipitate forms'],
          answer: 0,
          working: 'Bromine is **above** iodine, so it is the stronger oxidising agent: $\\ce{Br2 + 2I- -> 2Br- + I2}$.',
        },
      ],
      lines: [
        { say: 'Your turn. Bromine water is added to potassium iodide solution. What happens? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is choice A. Bromine is above iodine, so it oxidises the iodide ions, and brown iodine forms.', show: 'q.answer' },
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
            ['down', '→', 'bp ↑', '·', 'weaker oxidising'],
            ['halogen', '→', 'displaces those below'],
            ['Cl₂ + H₂O', '→', 'disproportionates'],
            ['Ag⁺', '→', 'white · cream · yellow'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Down Group seven, boiling points rise and the halogens become weaker oxidising agents.', caption: 'So, to recap. Down Group 7, boiling points rise and the halogens become weaker oxidising agents.', show: ['step', 'recap.0'] },
        { say: 'A halogen displaces the halide ions below it.', show: 'recap.1' },
        { say: 'Chlorine disproportionates in water, and makes bleach with sodium hydroxide.', show: 'recap.2' },
        { say: 'And with silver nitrate, chloride is white, bromide cream, and iodide yellow.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the drinking water',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the drinking water', md: 'A tiny dose kills germs.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Cl₂ + H₂O', '→', { text: 'HClO kills bacteria', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the drinking water. A tiny amount of chlorine reacts with water to form hypochlorous acid, which kills bacteria.', show: ['end', 'ans.0'] },
        { say: 'At that dose it is harmless to us, so the poison keeps the water safe.' },
      ],
    },
  ],
};

export default video;
