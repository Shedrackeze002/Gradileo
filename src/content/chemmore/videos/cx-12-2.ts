import type { Explainer } from '@/video/script.ts';
import { ketoneReduced } from './lib/cx-molecules.ts';

const video: Explainer = {
  id: 'cx-12-2',
  lessonId: 'cx-12-2',
  title: 'Aldehydes and Ketones',
  style: 'paper',
  thumbnail: false,
  summary:
    'The C=O carbon is slightly positive, so aldehydes and ketones undergo nucleophilic addition. Tollens’ reagent and Fehling’s solution react only with aldehydes. Sodium tetrahydridoborate reduces aldehydes to primary alcohols and ketones to secondary alcohols, with the hydride ion as the nucleophile, and potassium cyanide then dilute acid gives hydroxynitriles, one carbon longer.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Aldehydes and ketones', md: 'The C=O group.', question: 'Why do nucleophiles attack it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['C=O', '→', 'δ+ carbon', '→', 'Nu⁻']] },
      ],
      lines: [
        { say: 'Aldehydes and ketones both contain the C double bond O group.', show: 'hook' },
        { say: 'It is polar, with a slightly positive carbon.', show: 'x' },
        { say: 'What happens when a nucleophile attacks that carbon?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will predict the products of nucleophilic addition.' },
      ],
    },
    {
      chapter: 'Telling them apart',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'telling them apart' }, { kind: 'table', id: 't', head: ['Test', 'Aldehyde', 'Ketone'], rows: [['Tollens’ reagent', 'silver mirror', 'no change'], ['Fehling’s solution', 'brick-red precipitate', 'no change']] }],
      lines: [
        { say: 'Only aldehydes can be oxidised further. So an aldehyde gives a silver mirror with Tollens’ reagent, and turns blue Fehling’s solution into a brick-red precipitate.', show: ['step', 't'], focus: 't' },
        { say: 'Ketones give no change with either.' },
      ],
    },
    {
      chapter: 'Reduction',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'reduction' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CH3CHO + 2[H] -> CH3CH2OH}', '\\ce{CH3COCH3 + 2[H] -> CH3CH(OH)CH3}'] }],
      lines: [
        { show: 'step', say: 'Sodium tetrahydridoborate is a source of hydride ions, which act as the nucleophile.' },
        { say: 'An aldehyde is reduced to a primary alcohol.', show: 'm.0', focus: 'm.0' },
        { say: 'A ketone is reduced to a secondary alcohol. Propanone gives propan-two-ol.', caption: 'A ketone is reduced to a secondary alcohol. Propanone gives propan-2-ol.', show: 'm.1', focus: 'm.1' },
        { say: 'In the mechanism, the hydride ion attacks the slightly positive carbon, the pi electrons move onto the oxygen, and the oxygen then takes a hydrogen ion from water.', caption: 'In the mechanism, the hydride ion attacks the δ+ carbon, the π electrons move onto the oxygen, and the oxygen then takes H⁺ from water.' },
      ],
    },
    {
      chapter: 'The mechanism, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the mechanism, up close' }, ketoneReduced('kr')],
      lines: [
        { say: 'Here is the mechanism up close, with propanone. The carbon of the C O double bond is slightly positive.', caption: 'Here is the mechanism up close, with propanone. The carbon of the C=O double bond is slightly positive.', show: ['step', 'kr'] },
        { say: 'The hydride ion attacks that carbon, and the pi electrons move onto the oxygen. Then the oxygen takes a hydrogen ion from water, giving propan-two-ol.', caption: 'The hydride ion attacks that carbon, and the π electrons move onto the oxygen. Then the oxygen takes a hydrogen ion from water, giving propan-2-ol.', play: 'kr.go' },
      ],
    },
    {
      chapter: 'Hydroxynitriles',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'hydroxynitriles' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CH3CHO + HCN -> CH3CH(OH)CN}', '\\text{2-hydroxypropanenitrile}'] }],
      lines: [
        { say: 'With potassium cyanide and then dilute acid, the cyanide ion adds to the C double bond O. The chain gets one carbon longer.', caption: 'With potassium cyanide and then dilute acid, the cyanide ion adds to the C=O. The chain gets one carbon longer.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Ethanal gives two hydroxypropanenitrile. The nitrile carbon counts as carbon one.', caption: 'Ethanal gives 2-hydroxypropanenitrile. The nitrile carbon counts as carbon 1.', show: 'm.1', focus: 'm.1' },
        { say: 'Potassium cyanide is used rather than hydrogen cyanide, which is a very toxic gas. Even so, it must be handled with great care.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What forms when butanone, $\\ce{CH3COCH2CH3}$, is reduced with $\\ce{NaBH4}$?',
          choices: ['Butan-1-ol', 'Butan-2-ol', 'Butanoic acid', 'Butanal'],
          answer: 1,
          working: 'Butanone is a **ketone**, so it is reduced to a secondary alcohol: butan-2-ol.',
        },
      ],
      lines: [
        { say: 'Your turn. What forms when butanone is reduced with sodium tetrahydridoborate? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B, butan-two-ol. Butanone is a ketone, so it gives a secondary alcohol.', caption: 'The answer is B, butan-2-ol. Butanone is a ketone, so it gives a secondary alcohol.', show: 'q.answer' },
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
            ['C=O carbon', '→', 'attacked'],
            ['Tollens’ · Fehling’s', '→', 'aldehydes only'],
            ['NaBH₄', '→', 'aldehyde → 1°', '·', 'ketone → 2°'],
            ['KCN, then acid', '→', { text: 'one C longer', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. The C double bond O carbon is attacked by nucleophiles.', caption: 'So, to recap. The C=O carbon is attacked by nucleophiles.', show: ['step', 'recap.0'] },
        { say: 'Tollens’ reagent and Fehling’s solution react only with aldehydes.', show: 'recap.1' },
        { say: 'Sodium tetrahydridoborate reduces aldehydes to primary alcohols, and ketones to secondary alcohols.', show: 'recap.2' },
        { say: 'And potassium cyanide then acid gives a hydroxynitrile, one carbon longer.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the C=O group',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the C=O group', md: 'Attack at the carbon.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['Nu⁻', '→', 'C', '·', 'O⁻', '→', { text: 'OH', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the C double bond O group. The nucleophile adds to the carbon, and the oxygen picks up a proton.', show: ['end', 'ans.0'] },
        { say: 'With hydride we get an alcohol, and with cyanide a hydroxynitrile one carbon longer.' },
      ],
    },
  ],
};

export default video;
