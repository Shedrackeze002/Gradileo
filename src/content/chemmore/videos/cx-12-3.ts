import type { Explainer } from '@/video/script.ts';
import { esterification } from '../../chem30/videos/lib/c30-organic.ts';

const video: Explainer = {
  id: 'cx-12-3',
  lessonId: 'cx-12-3',
  title: 'Carboxylic Acid Derivatives and Acylation',
  style: 'paper',
  thumbnail: false,
  summary:
    'Esters are named alkyl alkanoate, the alcohol part first. Acid hydrolysis gives the acid and alcohol reversibly, while alkaline hydrolysis gives the carboxylate salt and goes to completion. Fats with sodium hydroxide give soap, and with methanol give biodiesel. Acyl chlorides react with water, alcohols, ammonia and amines by nucleophilic addition–elimination, giving HCl; acid anhydrides react the same way but give a carboxylic acid.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Esters and acylation', md: 'Pear drops, soap, biodiesel, aspirin.', question: 'What links them?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['pear drops', '·', 'soap', '·', 'biodiesel', '·', 'aspirin']] },
      ],
      lines: [
        { say: 'The smell of pear drops, the soap in your bathroom, biodiesel and aspirin.', show: 'hook' },
        { say: 'They look unrelated, but they all come from one family of reactions.', show: 'x' },
        { say: 'What is that family?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will name esters, predict their hydrolysis, and predict acylation products.' },
      ],
    },
    {
      chapter: 'Esters',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'esters' },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CH3COOH + CH3CH2OH <=> CH3COOCH2CH3 + H2O}'] },
        { kind: 'table', id: 't', head: ['Hydrolysis', 'Products', 'Reversible?'], rows: [['dilute acid', 'acid + alcohol', 'yes'], ['NaOH(aq)', 'carboxylate salt + alcohol', 'no']] },
      ],
      lines: [
        { say: 'An ester forms from a carboxylic acid and an alcohol. It is named with the alcohol part first: ethanoic acid and ethanol give ethyl ethanoate.', show: ['step', 'm'], focus: 'm' },
        { say: 'Heating an ester with dilute acid splits it back into the acid and the alcohol, but the reaction is reversible.', show: 't.0', focus: 't.0' },
        { say: 'With sodium hydroxide, it goes to completion, giving the sodium salt of the acid and the alcohol.', show: 't.1', focus: 't.1' },
        { say: 'Fats are esters of propane-one-two-three-triol. With sodium hydroxide they give soap, and with methanol they give biodiesel.', caption: 'Fats are esters of propane-1,2,3-triol. With sodium hydroxide they give soap, and with methanol they give biodiesel.' },
      ],
    },
    {
      chapter: 'Acylation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'acylation' }, { kind: 'table', id: 't', head: ['With ethanoyl chloride', 'Product'], rows: [['water', 'ethanoic acid + HCl'], ['an alcohol', 'an ester + HCl'], ['ammonia', 'ethanamide + $\\ce{NH4Cl}$'], ['a primary amine', 'an N-substituted amide']] }],
      lines: [
        { show: 'step', say: 'Acyl chlorides, such as ethanoyl chloride, react with nucleophiles by nucleophilic addition elimination. The nucleophile adds to the carbon, then H C l is eliminated.', caption: 'Acyl chlorides, such as ethanoyl chloride, react with nucleophiles by nucleophilic addition–elimination. The nucleophile adds to the carbon, then HCl is eliminated.' },
        { say: 'With water, you get a carboxylic acid. With an alcohol, an ester.', show: ['t.0', 't.1'], focus: ['t.0', 't.1'] },
        { say: 'With ammonia, an amide, and with a primary amine, an N-substituted amide.', show: ['t.2', 't.3'], focus: ['t.2', 't.3'] },
        { say: 'Acid anhydrides react in the same way, but give a carboxylic acid instead of H C l. Aspirin is made with ethanoic anhydride, which is cheaper and less corrosive.', caption: 'Acid anhydrides react in the same way, but give a carboxylic acid instead of HCl. Aspirin is made with ethanoic anhydride, which is cheaper and less corrosive.' },
      ],
    },
    {
      chapter: 'Acylation, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'acylation, up close' }, esterification('ac', { n: 2, m: 2, acid: 'ethanoyl chloride', alcohol: 'ethanol', ester: 'ethyl ethanoate', chloride: true })],
      lines: [
        { say: 'Here is ethanoyl chloride meeting ethanol, with every atom drawn.', show: ['step', 'ac'] },
        { say: 'The chlorine atom and the alcohol’s hydrogen leave as hydrogen chloride, and the carbon bonds to the alcohol’s oxygen: the ester ethyl etha-no-ate.', caption: 'The chlorine atom and the alcohol’s hydrogen leave as hydrogen chloride, and the carbon bonds to the alcohol’s oxygen: the ester ethyl ethanoate.', play: 'ac.go' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Two products, every time', md: 'An acyl chloride gives HCl (or $\\ce{NH4Cl}$ with ammonia); an anhydride gives a carboxylic acid.' }],
      lines: [{ say: 'A common mistake is to forget the second product. An acyl chloride always gives H C l as well, and an anhydride gives a carboxylic acid.', caption: 'A common mistake is to forget the second product. An acyl chloride always gives HCl as well, and an anhydride gives a carboxylic acid.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Methyl propanoate is heated under reflux with sodium hydroxide solution. Which products form?',
          choices: ['Propanoic acid and methanol', 'Sodium methanoate and propanol', 'Methanoic acid and propan-1-ol', 'Sodium propanoate and methanol'],
          answer: 3,
          working: 'The propanoate part came from propanoic acid, which forms as its **sodium salt**; the methyl part came from methanol.',
        },
      ],
      lines: [
        { say: 'Your turn. Methyl propanoate is heated under reflux with sodium hydroxide solution. Which products form? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is D, sodium propanoate and methanol. In alkali, the acid forms as its sodium salt.', show: 'q.answer' },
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
            ['ester', '=', 'alkyl alkanoate'],
            ['acid', '→', 'reversible', '·', 'alkali', '→', 'carboxylate'],
            ['fat', '+', 'NaOH', '→', 'soap', '·', 'MeOH', '→', 'biodiesel'],
            ['acyl chloride', '→', 'HCl', '·', 'anhydride', '→', { text: 'acid', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Esters are named alkyl alkanoate.', show: ['step', 'recap.0'] },
        { say: 'Acid hydrolysis is reversible, and alkaline hydrolysis gives a carboxylate salt.', show: 'recap.1' },
        { say: 'Fats give soap with sodium hydroxide, and biodiesel with methanol.', show: 'recap.2' },
        { say: 'And acyl chlorides give H C l, while anhydrides give a carboxylic acid.', caption: 'And acyl chlorides give HCl, while anhydrides give a carboxylic acid.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to aspirin',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to aspirin', md: 'An acylation.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['salicylic acid', '+', 'anhydride', '→', { text: 'aspirin', on: true }]] },
      ],
      lines: [
        { say: 'Now back to aspirin. It is made by acylating salicylic acid with ethanoic anhydride.', show: ['end', 'ans.0'] },
        { say: 'Esters and acyl groups link all four, from the smell of pear drops to the tablet in your cupboard.' },
      ],
    },
  ],
};

export default video;
