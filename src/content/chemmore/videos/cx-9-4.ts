import type { Explainer } from '@/video/script.ts';
import { waterLeaves } from '../../chem30/videos/lib/c30-molecules.ts';

const video: Explainer = {
  id: 'cx-9-4',
  lessonId: 'cx-9-4',
  title: 'Alcohols: Production, Oxidation and Elimination',
  style: 'paper',
  thumbnail: false,
  summary:
    'Alcohols are primary, secondary or tertiary. Ethanol is made by fermentation, which is renewable but slow and impure, or by hydrating ethene, which is fast and pure but uses crude oil. Acidified dichromate oxidises primary alcohols to aldehydes (distil) or acids (reflux) and secondary alcohols to ketones, and does not oxidise tertiary alcohols. An acid catalyst dehydrates alcohols to alkenes.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Alcohols', md: 'Yeast in a vat, or ethene and steam.', question: 'Which way to make ethanol?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['fermentation', '·', 'hydration', '→', 'ethanol']] },
      ],
      lines: [
        { say: 'Ethanol is made in two very different ways.', show: 'hook' },
        { say: 'Yeast makes it in a vat, and a chemical plant makes it from ethene and steam.', show: 'x' },
        { say: 'Which way is better, and what can ethanol become next?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will compare the two methods, and predict what alcohols become.' },
      ],
    },
    {
      chapter: 'Making ethanol',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'making ethanol' },
        { kind: 'table', id: 't', head: ['', 'Fermentation', 'Hydration of ethene'], rows: [['Conditions', 'yeast, 35 °C, no air', 'steam, $\\ce{H3PO4}$, 300 °C, 60 atm'], ['Raw material', 'sugar: renewable', 'crude oil: finite'], ['Process', 'slow, batch', 'fast, continuous'], ['Product', 'dilute', 'almost pure']] },
      ],
      lines: [
        { say: 'Fermentation uses yeast at about thirty-five degrees, with air kept out so the ethanol is not oxidised. Its sugar comes from crops, so it is renewable.', caption: 'Fermentation uses yeast at about 35 °C, with air kept out so the ethanol is not oxidised. Its sugar comes from crops, so it is renewable.', show: ['step', 't.0', 't.1'], focus: 't.0' },
        { say: 'But it is slow, made in batches, and the ethanol is dilute.', show: ['t.2', 't.3'], focus: ['t.2', 't.3'] },
        { say: 'Hydrating ethene with steam and a phosphoric acid catalyst is fast, continuous and gives almost pure ethanol, but the ethene comes from crude oil, which will run out.' },
      ],
    },
    {
      chapter: 'Oxidation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'oxidation' },
        { kind: 'table', id: 't', head: ['Alcohol', 'With acidified dichromate'], rows: [['Primary, distil', 'aldehyde'], ['Primary, reflux', 'carboxylic acid'], ['Secondary', 'ketone'], ['Tertiary', 'no reaction: stays orange']] },
      ],
      lines: [
        { show: 'step', say: 'Warm an alcohol with acidified potassium dichromate, and the orange solution turns green as the alcohol is oxidised.' },
        { say: 'A primary alcohol gives an aldehyde, if you distil it off as it forms.', show: 't.0', focus: 't.0' },
        { say: 'Heat it under reflux instead, and the aldehyde is oxidised further, to a carboxylic acid.', show: 't.1', focus: 't.1' },
        { say: 'A secondary alcohol gives a ketone, and a tertiary alcohol does not react at all.', show: ['t.2', 't.3'], focus: ['t.2', 't.3'] },
      ],
    },
    {
      chapter: 'Elimination',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'elimination' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CH3CH(OH)CH3 -> CH3CH=CH2 + H2O}'] }],
      lines: [
        { say: 'Heating an alcohol with a concentrated acid catalyst removes water, giving an alkene. Propan-two-ol gives propene.', caption: 'Heating an alcohol with a concentrated acid catalyst removes water, giving an alkene. Propan-2-ol gives propene.', show: ['step', 'm'] },
        { say: 'That means alkenes, and the polymers made from them, can come from crops instead of crude oil.' },
      ],
    },
    {
      chapter: 'Elimination, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'elimination, up close' }, waterLeaves('wl')],
      lines: [
        { say: 'Here is elimination up close, with ethanol. The O H group and a hydrogen atom from the next carbon leave together as water, and the two carbons form a double bond: ethene.', caption: 'Here is elimination up close, with ethanol. The OH group and a hydrogen atom from the next carbon leave together as water, and the two carbons form a double bond: ethene.', show: ['step', 'wl'], play: 'wl.go' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Butan-2-ol is warmed with acidified potassium dichromate(VI). What forms?',
          choices: ['Butanone, a ketone', 'Butanal, an aldehyde', 'Butanoic acid', 'Nothing: it does not react'],
          answer: 0,
          working: 'Butan-2-ol is a **secondary** alcohol, so it is oxidised to a ketone, butanone.',
        },
      ],
      lines: [
        { say: 'Your turn. Butan-two-ol is warmed with acidified potassium dichromate. What forms? Pause the video and try it.', caption: 'Your turn. Butan-2-ol is warmed with acidified potassium dichromate. What forms? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is choice A, butanone. Butan-two-ol is a secondary alcohol, so it is oxidised to a ketone.', caption: 'The answer is choice A, butanone. Butan-2-ol is a secondary alcohol, so it is oxidised to a ketone.', show: 'q.answer' },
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
            ['fermentation', '→', 'renewable, slow', '·', 'hydration', '→', 'fast, crude oil'],
            ['primary', '→', 'aldehyde', '→', 'acid'],
            ['secondary', '→', 'ketone', '·', 'tertiary', '→', 'no reaction'],
            ['acid catalyst', '→', { text: 'alkene', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Fermentation is renewable but slow, while hydrating ethene is fast but uses crude oil.', show: ['step', 'recap.0'] },
        { say: 'A primary alcohol gives an aldehyde when distilled, or an acid under reflux.', show: 'recap.1' },
        { say: 'A secondary alcohol gives a ketone, and a tertiary alcohol does not react.', show: 'recap.2' },
        { say: 'And an acid catalyst dehydrates an alcohol to an alkene.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the ethanol',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the ethanol', md: 'A choice of trade-offs.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['yeast', '→', 'renewable', '·', 'plant', '→', { text: 'fast', on: true }]] },
      ],
      lines: [
        { say: 'Now back to ethanol. Yeast is renewable but slow and gives a dilute mixture.', show: ['end', 'ans.0'] },
        { say: 'Hydrating ethene is fast and pure, but its raw material comes from crude oil.' },
      ],
    },
  ],
};

export default video;
