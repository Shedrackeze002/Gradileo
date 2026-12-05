import type { Explainer } from '@/video/script.ts';
import { acidIonising } from '../../chem20/videos/lib/c20-particles.ts';

const video: Explainer = {
  id: 'c9-4-1',
  lessonId: 'c9-4-1',
  title: 'Acids, Bases and Indicators',
  style: 'paper',
  thumbnail: 'ind',
  summary:
    'Acids release hydrogen ions in water, taste sour and turn blue litmus red. Bases neutralize acids, and alkalis are bases that dissolve in water and release hydroxide ions. Indicators change colour: litmus is red in acid and blue in alkali, phenolphthalein is pink in alkali, and universal indicator shows how strong.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Acids and bases', md: 'Red cabbage juice turns pink in vinegar and green in soap.', question: 'What is the juice telling us?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['vinegar', '→', 'pink', '·', 'soap', '→', 'green']] },
      ],
      lines: [
        { say: 'Lemon juice, vinegar and cola taste sour. Soap and oven cleaner feel slippery.', show: 'hook' },
        { say: 'Boil some red cabbage and keep the purple juice. Add a little vinegar, and it turns pink. Add soapy water, and it turns green.', show: 'x' },
        { say: 'Nothing was tasted or touched. So what is the juice telling us?', show: 'hook.question' },
        { say: 'By the end of this video, you will know what makes an acid or a base, and how chemists use coloured dyes to tell them apart safely.' },
      ],
    },
    {
      chapter: 'Acids, bases and alkalis',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'acids, bases and alkalis' },
        { kind: 'callout', id: 'acid', tone: 'definition', title: 'Acid', md: 'Releases **hydrogen ions**, $\\ce{H+}$, in water. Sour; pH below 7. Examples: $\\ce{HCl}$, $\\ce{H2SO4}$, $\\ce{HNO3}$.' },
        { kind: 'callout', id: 'base', tone: 'definition', title: 'Base and alkali', md: 'A **base** neutralizes an acid. An **alkali** is a base that **dissolves in water**, releasing **hydroxide ions**, $\\ce{OH-}$; pH above 7.' },
        { kind: 'callout', id: 'safe', tone: 'mistake', title: 'Never taste or touch to test', md: 'Strong acids and alkalis are **corrosive**. Use indicators, and wear eye protection.' },
      ],
      lines: [
        { say: 'An acid is a substance that releases hydrogen ions, H plus, in water. Acids taste sour and have a pH below seven. Hydrochloric, sulfuric and nitric acids are common in the lab.', show: ['step', 'acid'] },
        { say: 'A base is a substance that neutralizes an acid. An alkali is a base that dissolves in water. Alkalis release hydroxide ions, O H minus, and have a pH above seven.', show: 'base' },
        { say: 'So every alkali is a base, but not every base is an alkali. Copper oxide neutralizes acids, so it is a base, but it does not dissolve in water, so it is not an alkali.' },
        { say: 'Strong acids and alkalis are corrosive: they damage skin and eyes. So we never taste or touch them to find out. We use indicators instead.', show: 'safe' },
      ],
    },
    {
      chapter: 'An acid in water, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'an acid in water, up close' }, { ...acidIonising('hi', 440), key: true }],
      lines: [
        { say: 'Here is what releasing hydrogen ions means. These are hydrogen chloride molecules, a hydrogen atom joined to a chlorine atom, among water molecules in blue.', show: ['step', 'hi', 'hi.labels', 'hi.key', 'hi.tally'] },
        { say: 'When a hydrogen chloride molecule meets a water molecule, the hydrogen leaves the chlorine and joins the water. The water carries it as a hydrogen ion, and the chlorine is set free as a chloride ion.', play: 'hi.go' },
        { say: 'Soon every molecule has split up. Those hydrogen ions moving through the water are what make the solution an acid.' },
      ],
    },
    {
      chapter: 'Indicators',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'indicators' },
        {
          kind: 'table',
          id: 'ind',
          head: ['Indicator', 'In acid', 'Neutral', 'In alkali'],
          rows: [
            ['blue litmus', 'red', 'blue', 'blue'],
            ['red litmus', 'red', 'red', 'blue'],
            ['phenolphthalein', 'colourless', 'colourless', 'pink'],
            ['universal indicator', 'red, orange or yellow', 'green', 'blue or purple'],
          ],
        },
      ],
      lines: [
        { say: 'An indicator is a dye that has different colours in acids and alkalis.', show: ['step', 'ind'] },
        { say: 'Litmus is red in acid and blue in alkali. Blue litmus turns red in an acid, and red litmus turns blue in an alkali.', show: ['ind.0', 'ind.1'], focus: 'ind.1' },
        { say: 'Phenolphthalein is colourless in acid, and turns pink in an alkali.', show: 'ind.2', focus: 'ind.2' },
        { say: 'Litmus only tells you acid or alkali. Universal indicator is a mixture of dyes, and its colour shows how acidic or alkaline a solution is, from red, through green, to purple.', show: 'ind.3', focus: 'ind.3' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A solution turns red litmus blue and phenolphthalein pink. What is it?',
          choices: ['an acid', 'pure water', 'a neutral salt solution', 'an alkali'],
          answer: 3,
          working: 'Both changes happen only in alkalis.',
        },
      ],
      lines: [
        { say: 'Your turn. A solution turns red litmus blue, and phenolphthalein pink. What is it? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, an alkali. Red litmus turns blue only in an alkali, and phenolphthalein turns pink only in an alkali.', show: 'q.answer' },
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
            ['acids', '→', 'H⁺', '·', 'sour', '·', 'blue litmus red'],
            ['alkalis', '→', 'soluble bases', '→', 'OH⁻'],
            ['litmus', '→', 'red / blue', '·', 'phenolphthalein', '→', 'pink'],
            ['universal indicator', '→', { text: 'how strong', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Acids release hydrogen ions, taste sour and turn blue litmus red.', show: ['step', 'recap.0'] },
        { say: 'Bases neutralize acids, and alkalis are bases that dissolve and release hydroxide ions.', show: 'recap.1' },
        { say: 'Litmus is red in acid and blue in alkali, and phenolphthalein is pink in alkali.', show: 'recap.2' },
        { say: 'And universal indicator shows how acidic or alkaline a solution is.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the cabbage',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the cabbage', md: 'Red cabbage juice is an indicator.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['pink', '→', 'acid', '·', 'green', '→', { text: 'alkali', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the cabbage. Its juice contains a dye that changes colour with acids and alkalis, which makes it an indicator.', show: ['end', 'ans.0'] },
        { say: 'Pink means the vinegar is an acid, and green means the soapy water is alkaline. It works just like litmus, only with a kitchen ingredient. Next, you will put a number on it, with the pH scale.' },
      ],
    },
  ],
};

export default video;
