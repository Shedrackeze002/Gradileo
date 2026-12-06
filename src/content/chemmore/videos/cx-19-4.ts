import type { Explainer } from '@/video/script.ts';
import { starchHydrolysis } from './lib/cx-waec.ts';

const video: Explainer = {
  id: 'cx-19-4',
  lessonId: 'cx-19-4',
  title: 'Carbohydrates and Food Tests',
  style: 'paper',
  thumbnail: 'st',
  summary:
    'Carbohydrates contain carbon, hydrogen and oxygen, with hydrogen and oxygen in the ratio 2 : 1. Monosaccharides such as glucose join, losing water, into disaccharides such as sucrose and polysaccharides such as starch, and hydrolysis by acid or enzymes splits them again. Iodine shows starch, Benedict’s solution shows a reducing sugar, the Biuret test shows protein, and an ethanol emulsion shows fat. Sucrose is not a reducing sugar, so it must be hydrolysed and neutralised before the Benedict’s test.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Carbohydrates', md: 'Yam, sugar, ripe fruit.', question: 'What do they share?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['starch', '·', 'sucrose', '·', 'glucose', '·', 'fructose']] },
      ],
      lines: [
        { say: 'Yam, cassava, rice and bread are mostly starch.', show: 'hook' },
        { say: 'The sugar in tea is sucrose, and ripe fruit tastes sweet because of glucose and fructose.', show: 'x' },
        { say: 'How are all of these related?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will classify carbohydrates, describe hydrolysis, and test foods.' },
      ],
    },
    {
      chapter: 'Classifying carbohydrates',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'classifying carbohydrates' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Carbohydrate', md: 'A compound of carbon, hydrogen and oxygen, with hydrogen and oxygen in the ratio **2 : 1**, as in water.' },
        { kind: 'table', id: 't', head: ['Class', 'Formula', 'Examples'], rows: [['Monosaccharide', 'C₆H₁₂O₆', 'glucose, fructose, galactose'], ['Disaccharide', 'C₁₂H₂₂O₁₁', 'sucrose, maltose, lactose'], ['Polysaccharide', '(C₆H₁₀O₅)ₙ', 'starch, cellulose, glycogen']] },
      ],
      lines: [
        { say: 'A carbohydrate contains carbon, hydrogen and oxygen, with twice as many hydrogen atoms as oxygen atoms, as in water.', show: ['step', 'def'] },
        { say: 'Single sugar units, such as glucose, are monosaccharides. Two of them join, losing a molecule of water, to make a disaccharide such as sucrose, and many join into a polysaccharide such as starch.', show: 't' },
      ],
    },
    {
      chapter: 'Breaking starch down',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'breaking starch down' }, starchHydrolysis('st')],
      lines: [
        { say: 'Here are starch molecules, long chains of glucose units, in dilute acid.', show: ['step', 'st', 'st.key', 'st.thermo'] },
        { say: 'As the mixture is heated, water splits the links between the units, one by one. This is hydrolysis. The chains break into shorter pieces, and finally into single glucose molecules.', play: 'st.boil' },
      ],
    },
    {
      chapter: 'Hydrolysis',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'hydrolysis' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{C12H22O11 + H2O -> C6H12O6 + C6H12O6}', '\\text{sucrose} \\to \\text{glucose + fructose}'] },
        { kind: 'math', id: 'c', size: 'md', lines: ['68.4 \\div 342 = 0.200\\ \\text{mol} \\;\\Rightarrow\\; 0.200 \\times 180 = 36.0\\ \\text{g glucose}'] },
      ],
      lines: [
        { say: 'Dilute acid or enzymes split the links. Sucrose gives glucose and fructose, maltose gives two glucose, lactose gives glucose and galactose, and starch gives maltose and then glucose.', show: ['step', 'm'] },
        { say: 'Sixty-eight point four grams of sucrose is zero point two zero zero moles. Each sucrose gives one glucose, so that is zero point two zero zero moles of glucose, or thirty-six grams.', caption: '68.4 g of sucrose is 0.200 mol. Each sucrose gives one glucose, so that is 0.200 mol of glucose, or 36.0 g.', show: 'c', focus: 'c' },
      ],
    },
    {
      chapter: 'Food tests',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'food tests' },
        {
          kind: 'table',
          id: 't',
          head: ['Food molecule', 'Test', 'Positive result'],
          rows: [
            ['Starch', 'iodine solution', 'blue-black'],
            ['Reducing sugar', 'warm with Benedict’s solution', 'brick-red precipitate'],
            ['Protein', 'NaOH, then CuSO₄ (Biuret)', 'violet'],
            ['Fat or oil', 'shake with ethanol, add water', 'cloudy white emulsion'],
          ],
        },
      ],
      lines: [
        { say: 'Iodine solution turns blue-black with starch. A reducing sugar, warmed with Benedict’s solution, gives a brick-red precipitate.', show: ['step', 't.0', 't.1'] },
        { say: 'In the Biuret test, sodium hydroxide and then copper sulfate turn violet with a protein. And a fat, shaken with ethanol and then water, gives a cloudy white emulsion. It also leaves a see-through spot on paper.', show: ['t.2', 't.3'] },
      ],
    },
    {
      chapter: 'Sucrose is not reducing',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'sucrose is not reducing' },
        { kind: 'callout', id: 'w', tone: 'mistake', title: 'Hydrolyse and neutralise first', md: 'Sucrose gives **no change** with Benedict’s solution. Boil it with dilute HCl, **neutralise** with sodium hydrogencarbonate, then test: now it gives brick red.' },
      ],
      lines: [
        { say: 'All monosaccharides and most disaccharides are reducing sugars, but sucrose is not. It gives no change with Benedict’s solution.', show: ['step', 'w'] },
        { say: 'Boil it with dilute hydrochloric acid first, and it hydrolyses to glucose and fructose. Then neutralise it with sodium hydrogencarbonate, because Benedict’s solution only works when alkaline, and now it gives brick red.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A food gives no change with Benedict’s solution, but brick red after boiling with dilute HCl and neutralising. It also stays brown with iodine. What does it contain?',
          choices: ['Glucose', 'Starch', 'Protein', 'Sucrose'],
          answer: 3,
          working: 'A non-reducing sugar that becomes reducing on hydrolysis, and no starch: sucrose.',
        },
      ],
      lines: [
        { say: 'Your turn. A food gives no change with Benedict’s solution, but brick red after boiling with acid and neutralising. It stays brown with iodine. What does it contain? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, sucrose. It is not a reducing sugar until it is hydrolysed, and the iodine shows there is no starch. Glucose would have given brick red straight away.', show: 'q.answer' },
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
            ['mono', '→', 'di', '→', 'poly'],
            ['sucrose', '→', 'glucose + fructose', '·', 'starch', '→', 'glucose'],
            ['iodine · Benedict’s · Biuret · emulsion'],
            ['sucrose', '→', 'hydrolyse first', '→', { text: 'Benedict’s', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Monosaccharides join into disaccharides and polysaccharides.', show: ['step', 'recap.0'] },
        { say: 'Hydrolysis splits them again: sucrose gives glucose and fructose, and starch gives glucose.', show: 'recap.1' },
        { say: 'Iodine shows starch, Benedict’s solution a reducing sugar, the Biuret test protein, and the ethanol emulsion fat.', show: 'recap.2' },
        { say: 'And sucrose is non-reducing, so hydrolyse and neutralise it before the Benedict’s test.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the yam',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the yam', md: 'Chains of glucose.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['starch', '→', 'hydrolysis', '→', { text: 'glucose', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the yam. Its starch is long chains of glucose, which digestion breaks apart by hydrolysis.', show: ['end', 'ans.0'] },
        { say: 'So yam, rice and ripe fruit all end up giving your body the same sugar.' },
      ],
    },
  ],
};

export default video;
