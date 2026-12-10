import type { Explainer } from '@/video/script.ts';
import { nitration } from './lib/cx-molecules.ts';

const video: Explainer = {
  id: 'cx-12-4',
  lessonId: 'cx-12-4',
  title: 'Benzene and Electrophilic Substitution',
  style: 'paper',
  thumbnail: false,
  summary:
    'Benzene has a ring of six delocalised p electrons: all its carbon–carbon bonds are the same length, and its enthalpy of hydrogenation is 152 kJ mol⁻¹ less exothermic than three separate C=C bonds would give. To keep the ring, it reacts by electrophilic substitution: nitration with concentrated nitric and sulfuric acids, where the electrophile is NO₂⁺, and Friedel–Crafts acylation with an acyl chloride and aluminium chloride.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Benzene', md: 'Three double bonds?', question: 'Then why no reaction with bromine water?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['C₆H₆', '+', 'Br₂(aq)', '→', 'no change']] },
      ],
      lines: [
        { say: 'Benzene looks as if it should have three double bonds.', show: 'hook' },
        { say: 'Yet it does not decolourise bromine water the way alkenes do.', show: 'x' },
        { say: 'Why is benzene so unwilling to add?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will use the evidence for benzene’s structure, and describe its substitutions.' },
      ],
    },
    {
      chapter: 'The evidence',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the evidence' },
        { kind: 'bullets', id: 'b', items: ['All six C–C bonds: 0.139 nm, between single (0.154) and double (0.134)', 'Three separate C=C: expected −360 kJ mol⁻¹', 'Benzene: −208 kJ mol⁻¹, so 152 kJ mol⁻¹ more stable'] },
      ],
      lines: [
        { show: 'step', say: 'Each carbon has one p electron left over. The six p electrons overlap above and below the ring, forming a delocalised ring of electrons.' },
        { say: 'So all six carbon carbon bonds are the same length, between a single and a double bond.', caption: 'So all six C–C bonds are the same length, between a single and a double bond.', show: 'b.0' },
        { say: 'Cyclohexene, with one double bond, has an enthalpy of hydrogenation of minus one hundred twenty. Three separate double bonds would give minus three hundred sixty.', caption: 'Cyclohexene, with one double bond, has an enthalpy of hydrogenation of −120 kJ mol⁻¹. Three separate double bonds would give −360.', show: 'b.1' },
        { say: 'But benzene’s is only minus two hundred eight, so it is one hundred fifty-two kilojoules per mole more stable.', caption: 'But benzene’s is only −208, so it is 152 kJ mol⁻¹ more stable.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Nitration',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'nitration' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{HNO3 + 2H2SO4 -> NO2+ + H3O+ + 2HSO4-}', '\\ce{C6H6 + NO2+ -> C6H5NO2 + H+}'] }],
      lines: [
        { show: 'step', say: 'Addition would destroy the delocalised ring, so benzene reacts by electrophilic substitution instead.' },
        { say: 'To nitrate it, warm it to about fifty degrees with concentrated nitric and sulfuric acids. They make the electrophile, the nitronium ion.', caption: 'To nitrate it, warm it to about 50 °C with concentrated nitric and sulfuric acids. They make the electrophile, the nitronium ion, NO₂⁺.', show: 'm.0', focus: 'm.0' },
        { say: 'The nitronium ion replaces a hydrogen, giving nitrobenzene, which is used to make dyes and explosives.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Nitration, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'nitration, up close' }, nitration('nt')],
      lines: [
        { say: 'Here is the nitration of benzene up close, with the ring of delocalised electrons drawn as a circle. The nitronium ion is the electrophile. Watch the curly arrow from the ring to the nitrogen.', show: ['step', 'nt'], play: 'nt.attack' },
        { say: 'Two of the ring’s electrons make a bond to the nitrogen. For a moment, the ring is broken and carries a positive charge, and that carbon holds both a hydrogen and the nitro group.', focus: 'nt.C1' },
        { say: 'Then the carbon to hydrogen bond gives its electrons back to the ring, and the hydrogen leaves as a hydrogen ion. The delocalised ring is restored, which is why benzene substitutes instead of adding.', caption: 'Then the C–H bond gives its electrons back to the ring, and the hydrogen leaves as a hydrogen ion. The delocalised ring is restored, which is why benzene substitutes instead of adding.', play: 'nt.restore' },
      ],
    },
    {
      chapter: 'Friedel–Crafts acylation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'Friedel–Crafts acylation' }, { kind: 'math', id: 'm', size: 'md', lines: ['\\ce{CH3COCl + AlCl3 -> CH3CO+ + AlCl4-}', '\\ce{C6H6 + CH3CO+ -> C6H5COCH3 + H+}'] }],
      lines: [
        { say: 'In Friedel Crafts acylation, an acyl chloride and an aluminium chloride catalyst make the electrophile.', caption: 'In Friedel–Crafts acylation, an acyl chloride and an aluminium chloride catalyst make the electrophile.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'It substitutes into the ring, giving an aromatic ketone, phenylethanone.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What is the electrophile in the nitration of benzene?',
          choices: ['$\\ce{NO2+}$', '$\\ce{NO3-}$', '$\\ce{HNO3}$', '$\\ce{HSO4-}$'],
          answer: 0,
          working: 'Concentrated sulfuric acid protonates nitric acid, which loses water to give the **nitronium ion**, $\\ce{NO2+}$.',
        },
      ],
      lines: [
        { say: 'Your turn. What is the electrophile in the nitration of benzene? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is choice A, the nitronium ion, made from the two concentrated acids.', show: 'q.answer' },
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
            ['delocalised ring', '→', '6 p electrons'],
            ['equal bonds', '·', 'less exothermic H₂'],
            ['electrophilic substitution', '→', 'keeps the ring'],
            ['NO₂⁺', '·', { text: 'acyl cation + AlCl₃', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Benzene has a delocalised ring of six p electrons.', show: ['step', 'recap.0'] },
        { say: 'Equal bond lengths and a less exothermic hydrogenation are the evidence.', show: 'recap.1' },
        { say: 'It reacts by electrophilic substitution, keeping its stable ring.', show: 'recap.2' },
        { say: 'And nitration uses the nitronium ion, while acylation uses an acyl cation made with aluminium chloride.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the bromine water',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the bromine water', md: 'The ring is too stable.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['delocalised ring', '→', { text: 'substitutes, not adds', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the bromine water. Adding across benzene would break its stable delocalised ring.', show: ['end', 'ans.0'] },
        { say: 'So benzene reacts only with strong electrophiles, by substitution, and keeps the ring whole.' },
      ],
    },
  ],
};

export default video;
