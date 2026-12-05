import type { Explainer } from '@/video/script.ts';
import { bromineAdds } from '../../chem30/videos/lib/c30-molecules.ts';

const video: Explainer = {
  id: 'cx-9-5',
  lessonId: 'cx-9-5',
  title: 'Organic Analysis',
  style: 'paper',
  thumbnail: false,
  summary:
    'Test-tube reactions identify functional groups: bromine water for alkenes, acidified dichromate for primary and secondary alcohols, Tollens’ and Fehling’s for aldehydes, and hydrogencarbonate for acids. Infrared spectra show bonds by their wavenumbers, with a broad O–H and a sharp C=O, and the fingerprint region identifies the compound. High-resolution mass spectrometry tells apart formulas with the same whole-number mass.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Identifying organic compounds', md: 'A colourless liquid.', question: 'What is it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['colourless liquid', '→', 'alcohol?', '·', 'aldehyde?', '·', 'acid?']] },
      ],
      lines: [
        { say: 'A chemist has made a colourless liquid.', show: 'hook' },
        { say: 'Is it an alcohol, an aldehyde or an acid, and what is its formula?', show: 'x' },
        { say: 'How can test tubes and instruments answer each question in turn?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will identify functional groups, and find formulas from precise masses.' },
      ],
    },
    {
      chapter: 'Test-tube reactions',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'test-tube reactions' },
        { kind: 'table', id: 't', head: ['Group', 'Test', 'Positive result'], rows: [['Alkene', 'bromine water', 'orange to colourless'], ['Primary or secondary alcohol', 'acidified dichromate', 'orange to green'], ['Aldehyde', 'Tollens’ reagent', 'silver mirror'], ['Carboxylic acid', 'sodium hydrogencarbonate', 'fizzing']] },
      ],
      lines: [
        { say: 'An alkene decolourises orange bromine water.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'A primary or secondary alcohol turns acidified dichromate from orange to green.', show: 't.1', focus: 't.1' },
        { say: 'An aldehyde gives a silver mirror with Tollens’ reagent, and a brick-red precipitate with Fehling’s solution. Ketones give neither.', show: 't.2', focus: 't.2' },
        { say: 'And a carboxylic acid fizzes with sodium hydrogencarbonate, giving carbon dioxide.', show: 't.3', focus: 't.3' },
      ],
    },
    {
      chapter: 'Bromine water, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'bromine water, up close' }, bromineAdds('ba')],
      lines: [
        { say: 'Here is why bromine water loses its colour. The alkene’s double bond opens, and a bromine atom joins each carbon. The coloured bromine is used up, so the orange colour goes.', show: ['step', 'ba'], play: 'ba.go' },
      ],
    },
    {
      chapter: 'Infrared spectra',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'infrared spectra' },
        { kind: 'table', id: 't', head: ['Bond', 'Wavenumber'], rows: [['O–H in an alcohol', '3230–3550 cm⁻¹, broad'], ['O–H in an acid', '2500–3000 cm⁻¹, very broad'], ['C=O', '1680–1750 cm⁻¹, sharp']] },
      ],
      lines: [
        { show: 'step', say: 'Bonds absorb infrared radiation at frequencies that make them vibrate. Each type of bond absorbs in its own range of wavenumbers.' },
        { say: 'An alcohol shows a broad O H dip between about thirty-two hundred and thirty-five hundred.', caption: 'An alcohol shows a broad O–H dip between about 3200 and 3500.', show: 't.0', focus: 't.0' },
        { say: 'A carboxylic acid’s O H is even broader, lower down, and a C double bond O gives a sharp dip near seventeen hundred.', caption: 'A carboxylic acid’s O–H is even broader, lower down, and a C=O gives a sharp dip near 1700.', show: ['t.1', 't.2'], focus: ['t.1', 't.2'] },
        { say: 'Below about fifteen hundred is the fingerprint region, unique to each compound. Matching it to a database identifies the compound exactly.', caption: 'Below about 1500 is the fingerprint region, unique to each compound. Matching it to a database identifies the compound exactly.' },
      ],
    },
    {
      chapter: 'Precise masses',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'precise masses' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CO2}: 43.9898', '\\ce{C3H8}: 44.0624', '\\ce{C2H4O}: 44.0261'] }],
      lines: [
        { say: 'In a mass spectrum, the molecular ion peak gives the relative molecular mass. But carbon dioxide, propane and ethanal all have a mass of forty-four.', caption: 'In a mass spectrum, the molecular ion peak gives the relative molecular mass. But CO₂, C₃H₈ and C₂H₄O all have a mass of 44.', show: ['step', 'm'] },
        { say: 'Precise atomic masses are not whole numbers, so a high-resolution instrument tells them apart. A molecular ion at forty-four point zero two six one must be C two H four O.', caption: 'Precise atomic masses are not whole numbers, so a high-resolution instrument tells them apart. A molecular ion at 44.0261 must be C₂H₄O.', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'An infrared spectrum has a very broad dip from 2500 to 3000 cm⁻¹ and a sharp dip at 1710 cm⁻¹. What is the compound?',
          choices: ['An alcohol', 'An alkene', 'A carboxylic acid', 'A ketone'],
          answer: 2,
          working: 'A very broad O–H at 2500–3000 **and** a C=O near 1700 together show a **carboxylic acid**.',
        },
      ],
      lines: [
        { say: 'Your turn. An infrared spectrum has a very broad dip from twenty-five hundred to three thousand, and a sharp dip at seventeen hundred ten. What is the compound? Pause the video and try it.', caption: 'Your turn. An infrared spectrum has a very broad dip from 2500 to 3000 cm⁻¹, and a sharp dip at 1710 cm⁻¹. What is the compound? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is C, a carboxylic acid. It has both a very broad acid O H and a C double bond O.', caption: 'The answer is C, a carboxylic acid. It has both a very broad acid O–H and a C=O.', show: 'q.answer' },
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
            ['Br₂ water', '·', 'dichromate', '·', 'Tollens’', '·', 'NaHCO₃'],
            ['IR', '→', 'broad O–H', '·', 'sharp C=O'],
            ['fingerprint region', '→', 'exact compound'],
            ['precise mass', '→', { text: 'the formula', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Bromine water, dichromate, Tollens’ reagent and hydrogencarbonate identify functional groups.', show: ['step', 'recap.0'] },
        { say: 'In infrared, look for a broad O H and a sharp C double bond O.', caption: 'In infrared, look for a broad O–H and a sharp C=O.', show: 'recap.1' },
        { say: 'The fingerprint region identifies the exact compound.', show: 'recap.2' },
        { say: 'And precise masses tell apart formulas with the same whole-number mass.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the liquid',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the liquid', md: 'Three clues, one answer.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['tests', '+', 'IR', '+', 'mass', '→', { text: 'identified', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the colourless liquid. The test tubes name its family, and the infrared spectrum confirms its bonds.', show: ['end', 'ans.0'] },
        { say: 'A precise mass then picks out the one formula that fits.' },
      ],
    },
  ],
};

export default video;
