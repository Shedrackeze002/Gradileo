import type { Explainer } from '@/video/script.ts';
import { soapCleaning } from './lib/cx-waec.ts';

const video: Explainer = {
  id: 'cx-19-3',
  lessonId: 'cx-19-3',
  title: 'Fats, Oils, Soaps and Detergents',
  style: 'paper',
  thumbnail: 'sc',
  summary:
    'Fats and oils are triglycerides, esters of glycerol with three fatty acids, and oils are liquid because their unsaturated chains are kinked. Hydrogenation with nickel hardens oils into margarine. Saponification by sodium hydroxide, three moles for each mole of fat, gives glycerol and soap. A soap particle has a water-loving head and a grease-loving tail, so it lifts grease off in droplets, and soapless detergents do not form scum in hard water.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Fats, oils and soap', md: 'Palm oil for cooking.', question: 'How does it become soap?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['palm oil', '+', 'alkali', '→', 'soap']] },
      ],
      lines: [
        { say: 'Palm oil is used for cooking across West Africa.', show: 'hook' },
        { say: 'Boil the same oil with an alkali, and it turns into soap.', show: 'x' },
        { say: 'What happens to the oil, and how does soap clean?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will describe fats and oils, hardening, saponification, and detergents.' },
      ],
    },
    {
      chapter: 'Fats and oils',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'fats and oils' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Triglyceride', md: 'An ester of one molecule of **glycerol** (propane-1,2,3-triol) and three long-chain **fatty acids**. Fats and oils are triglycerides.' },
        { kind: 'table', id: 't', head: ['', 'Oil', 'Fat'], rows: [['Chains', 'unsaturated, kinked', 'mostly saturated'], ['At room temperature', 'liquid', 'solid'], ['Bromine water', 'decolourised', 'little change']] },
      ],
      lines: [
        { say: 'Fats and oils are triglycerides: esters made from one glycerol molecule and three long-chain fatty acids.', show: ['step', 'def'] },
        { say: 'Oils are liquid because their chains are unsaturated. Their double bonds put kinks in the chains, so the molecules cannot pack closely. Fats have more saturated chains, and are solid.', show: 't' },
      ],
    },
    {
      chapter: 'Hardening and going rancid',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'hardening and going rancid' },
        { kind: 'bullets', id: 'b', items: ['**Hydrogenation**: hydrogen adds to the C=C bonds, nickel catalyst, about 150 °C.', 'It raises the melting point: vegetable oil becomes **margarine**.', 'Fats go **rancid** when oxidised or hydrolysed, giving smelly fatty acids.'] },
      ],
      lines: [
        { say: 'Hydrogenation adds hydrogen to the double bonds, over a nickel catalyst at about one hundred fifty degrees. The straighter chains pack better, so the melting point rises, and vegetable oil hardens into margarine.', caption: 'Hydrogenation adds hydrogen to the double bonds, over a nickel catalyst at about 150 °C. The straighter chains pack better, so the melting point rises, and vegetable oil hardens into margarine.', show: ['step', 'b.0', 'b.1'] },
        { say: 'Fats and oils go rancid when they are oxidised or hydrolysed, releasing smelly fatty acids.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Saponification',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'saponification' },
        { kind: 'math', id: 'e', size: 'md', lines: ['\\text{fat} + 3\\ce{NaOH} \\longrightarrow \\text{glycerol} + 3\\ \\text{soap (sodium salts of fatty acids)}'] },
        { kind: 'math', id: 'm', size: 'md', lines: ['178 \\div 890 = 0.200\\ \\text{mol fat} \\;\\Rightarrow\\; 0.600\\ \\text{mol } \\ce{NaOH} = 24.0\\ \\text{g}'] },
      ],
      lines: [
        { say: 'Saponification is the hydrolysis of a fat by an alkali. It gives glycerol, and the sodium salts of the fatty acids, which are soap. One mole of fat needs three moles of sodium hydroxide.', show: ['step', 'e'] },
        { say: 'Salt is then added to make the soap separate out. Potassium hydroxide gives softer, more soluble soaps.' },
        { say: 'One hundred seventy-eight grams of glyceryl tristearate is zero point two zero zero moles, so it needs zero point six zero zero moles of sodium hydroxide, which is twenty-four grams.', caption: '178 g of glyceryl tristearate is 0.200 mol, so it needs 0.600 mol of sodium hydroxide, which is 24.0 g.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'How soap cleans',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'how soap cleans' }, soapCleaning('sc')],
      lines: [
        { say: 'A soap particle has a long hydrocarbon tail that hates water and loves grease, and an ionic head that loves water. Here is a blob of grease in plain water, and in soapy water.', show: ['step', 'sc', 'sc.labels', 'sc.key'] },
        { say: 'Stir both. The soap tails work their way into the grease while the heads stay in the water, so the grease breaks up and spreads out through the water, held there by the soap, ready to be rinsed away. In plain water, the grease stays in one lump.', play: 'sc.wash' },
      ],
    },
    {
      chapter: 'Soaps and soapless detergents',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'soaps and soapless detergents' },
        { kind: 'table', id: 't', head: ['', 'Soap', 'Soapless detergent'], rows: [['Made from', 'fats and oils', 'petroleum products'], ['In hard water', 'forms scum with Ca²⁺ and Mg²⁺', 'no scum'], ['In the environment', 'biodegradable', 'some cause foam in rivers']] },
      ],
      lines: [
        { say: 'Soap is made from fats and oils. Soapless detergents are made from petroleum products.', show: ['step', 't.0'] },
        { say: 'In hard water, soap forms scum with calcium and magnesium ions. A soapless detergent does not, because its calcium salts are soluble. But soap is biodegradable, while some detergents are not, and cause foam in rivers.', show: ['t.1', 't.2'] },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What mass of sodium hydroxide ($M = 40$) is needed to saponify 89 g of glyceryl tristearate ($M = 890$)?',
          choices: ['4.00 g', '12.0 g', '24.0 g', '36.0 g'],
          answer: 1,
          working: 'Fat $= 89 \\div 890 = 0.100$ mol, so $\\ce{NaOH} = 0.300$ mol $= 0.300 \\times 40 = 12.0$ g.',
        },
      ],
      lines: [
        { say: 'Your turn. What mass of sodium hydroxide is needed to saponify eighty-nine grams of glyceryl tristearate? Pause the video and try it.', caption: 'Your turn. What mass of sodium hydroxide is needed to saponify 89 g of glyceryl tristearate? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Eighty-nine grams is zero point one zero zero moles of fat, which needs three times as much sodium hydroxide, zero point three zero zero moles, or twelve grams.', caption: 'The answer is B. 89 g is 0.100 mol of fat, which needs three times as much sodium hydroxide, 0.300 mol, or 12.0 g.', show: 'q.answer' },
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
            ['triglycerides', '·', 'oils', '→', 'more unsaturated'],
            ['H₂', '+', 'Ni', '→', 'margarine'],
            ['fat', '+', '3NaOH', '→', 'glycerol', '+', 'soap'],
            ['head', '→', 'water', '·', 'tail', '→', { text: 'grease', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Fats and oils are triglycerides, and oils are more unsaturated than fats.', show: ['step', 'recap.0'] },
        { say: 'Hydrogenation with a nickel catalyst hardens oils into margarine.', show: 'recap.1' },
        { say: 'Saponification turns a fat and three sodium hydroxide into glycerol and soap.', show: 'recap.2' },
        { say: 'And soap has a water-loving head and a grease-loving tail, while soapless detergents form no scum in hard water.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to black soap',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to black soap', md: 'Oil and alkali.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['palm oil', '+', 'ash alkali', '→', { text: 'black soap', on: true }]] },
      ],
      lines: [
        { say: 'Now back to black soap. Boiling palm oil with alkali from plant ash breaks the triglycerides into glycerol and soap.', show: ['end', 'ans.0'] },
        { say: 'The soap’s tails grip grease, and its heads pull it into the water.' },
      ],
    },
  ],
};

export default video;
