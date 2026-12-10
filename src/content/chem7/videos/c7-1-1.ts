import type { Explainer, ParticlesEl } from '@/video/script.ts';

// The particles here are simulated (src/video/particles.ts).

/** A chemical's vapour leaving an open bottle (the left of the box) and spreading through the air. */
const vapour: ParticlesEl = {
  kind: 'particles',
  id: 'v',
  boxes: [
    {
      id: 'a',
      state: 'gas',
      kinds: [{ n: 14, tone: 'opp', name: 'vapour' }, { n: 22, tone: 'adj', name: 'air' }],
      apart: true,
      divider: 0.2,
      width: 18,
      height: 7,
      temp: 0.8,
      label: 'vapour leaving an open bottle',
    },
  ],
  clips: { open: { phases: [{ dur: 14, lift: ['a'] }] } },
  key: true,
  height: 360,
};

const video: Explainer = {
  id: 'c7-1-1',
  lessonId: 'c7-1-1',
  title: 'Working Safely in the Lab',
  style: 'paper',
  thumbnail: 'syms',
  summary:
    'Hazard symbols in red diamonds warn of a chemical’s dangers: a flame means flammable, a flame over a circle means an oxidizer, a skull means toxic, and dripping liquid means corrosive. Wear goggles, tie back hair, never eat or taste anything in a lab, waft to smell, point heated test tubes away from people, and report every accident.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Working safely in the lab', md: 'A bottle’s label shows a flame sitting on a circle.', question: 'Is it safe to use near a burner?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['red diamond', '→', 'one danger', '·', 'any language']] },
      ],
      lines: [
        { say: 'A science lab is full of useful things that can also hurt you: flames, hot glass, and chemicals that burn, poison or catch fire.', show: 'hook' },
        { say: 'Every dangerous chemical carries small warning pictures in red diamonds.', show: 'x' },
        { say: 'Picture a bottle whose label shows a flame sitting on top of a circle. Is it safe to use near a lit burner?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to read the hazard symbols, and you will know the few simple rules that keep everyone safe.' },
      ],
    },
    {
      chapter: 'Hazard symbols',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'hazard symbols' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Hazard symbol', md: 'A small picture in a **red-bordered diamond** on a chemical’s label. Each picture warns of one kind of danger.' },
        {
          kind: 'table',
          id: 'syms',
          head: ['The picture shows', 'It warns'],
          rows: [
            ['a flame', 'flammable: catches fire easily'],
            ['a flame above a circle', 'oxidizer: makes other things burn fiercely'],
            ['liquid dripping onto a hand', 'corrosive: attacks skin, eyes and metals'],
            ['a skull and crossbones', 'toxic: a small amount can poison'],
            ['an exclamation mark', 'harmful or irritant'],
          ],
        },
      ],
      lines: [
        { say: 'Every bottle of a dangerous chemical carries hazard symbols. Each one is a small picture inside a red diamond, and each picture warns of one kind of danger, in any language.', show: ['step', 'def'] },
        { say: 'A plain flame means the substance is flammable. It catches fire easily, so keep it away from flames, sparks and heat.', show: ['syms', 'syms.0'], focus: 'syms.0' },
        { say: 'A flame sitting on a circle is different. It marks an oxidizer, which may not burn itself, but makes other things burn far more fiercely.', show: 'syms.1', focus: 'syms.1' },
        { say: 'Liquid dripping onto a hand means corrosive, so wear goggles and gloves. A skull and crossbones means toxic, and an exclamation mark means harmful or irritating.', show: ['syms.2', 'syms.3', 'syms.4'], focus: ['syms.2', 'syms.3', 'syms.4'] },
      ],
    },
    {
      chapter: 'Rules for working safely',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'rules for working safely' },
        {
          kind: 'bullets',
          id: 'rules',
          items: [
            '**Goggles on** whenever chemicals are out or anything is heated.',
            '**Tie back long hair**, and stand up when using a burner.',
            '**Never eat, drink or taste** in a lab. **Waft** to smell.',
            'Point a heated test tube **away from everyone**.',
            '**Tell your teacher at once** about any spill, breakage or injury.',
          ],
        },
      ],
      lines: [
        { say: 'Most accidents in a school lab come from a few careless moments, and these rules prevent nearly all of them.', show: ['step', 'rules.0'] },
        { say: 'Tie back long hair, and tuck in anything loose, so that nothing can fall into a flame.', show: 'rules.1' },
        { say: 'Never eat, drink or taste anything in a lab. To smell a chemical, never sniff it directly. Waft the air towards your nose with your hand.', show: 'rules.2' },
        { say: 'When you heat a test tube, point its open end away from everyone, in case the liquid spits out.', show: 'rules.3' },
        { say: 'And tell your teacher straight away about any spill, breakage, cut or burn. If acid splashes on your skin, rinse it under running water for several minutes.', show: 'rules.4' },
      ],
    },
    {
      chapter: 'Wafting, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'wafting, up close' }, vapour],
      lines: [
        { say: 'Wafting makes sense once you picture the particles. On the left, a bottle has just been opened, and its orange vapour particles are crowded at its mouth.', show: ['step', 'v', 'v.labels', 'v.key'] },
        { say: 'Let’s watch. The vapour spreads out into the air on its own, but it stays most crowded close to the bottle. Put your nose right over the mouth, and you breathe in a strong dose all at once.', play: 'v.open' },
        { say: 'Wafting brings you only the thin edge of it, a few particles mixed with plenty of air: enough to smell, and not enough to harm you.' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A bottle’s label shows a flame sitting on top of a circle. What does it warn?',
          choices: [
            'The substance catches fire very easily by itself.',
            'The substance makes other things burn more fiercely.',
            'The substance is poisonous if swallowed.',
            'The substance is a gas kept under pressure.',
          ],
          answer: 1,
          working: 'A flame over a circle marks an oxidizer: it feeds a fire. A plain flame would mean flammable.',
        },
      ],
      lines: [
        { say: 'Your turn. A label shows a flame sitting on top of a circle. What does it warn? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. A flame over a circle marks an oxidizer, which makes other things burn more fiercely. Choice A would be shown by a plain flame.', show: 'q.answer' },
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
            ['red diamonds', '→', 'read every label'],
            ['flame', '→', 'flammable', '·', 'flame on a circle', '→', { text: 'oxidizer', on: true }],
            ['goggles', '·', 'hair tied back', '·', 'waft to smell'],
            ['any accident', '→', 'tell your teacher'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Hazard symbols in red diamonds warn of the dangers of a chemical, so read every label before you use it.', show: ['step', 'recap.0'] },
        { say: 'A plain flame means flammable, and a flame over a circle means an oxidizer.', show: 'recap.1' },
        { say: 'Wear goggles, tie back long hair, never eat or taste anything, and waft to smell.', show: 'recap.2' },
        { say: 'And report every accident to your teacher at once.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the bottle',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the bottle', md: 'A flame on a circle marks an oxidizer.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['oxidizer', '→', 'makes other things burn fiercely'], ['keep it', '→', { text: 'away from the burner', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the bottle. A flame sitting on a circle marks an oxidizer.', show: ['end', 'ans.0'] },
        { say: 'It may not burn itself, but it makes anything else burn far more fiercely, so it is kept well away from the burner and from anything that could catch fire. Next, you will find out what counts as matter.', show: 'ans.1' },
      ],
    },
  ],
};

export default video;
