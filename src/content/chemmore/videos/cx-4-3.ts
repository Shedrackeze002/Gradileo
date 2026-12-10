import type { Explainer } from '@/video/script.ts';
import { still } from '../../chem10/videos/lib/c10-particles.ts';

const video: Explainer = {
  id: 'cx-4-3',
  lessonId: 'cx-4-3',
  title: 'Potable Water and Waste Water',
  style: 'paper',
  thumbnail: false,
  summary:
    'Potable water is safe to drink but not pure: it still contains dissolved substances. Fresh water is filtered and sterilised; sea water is desalinated by distillation or reverse osmosis, which takes much more energy; and waste water is screened, settled and treated by bacteria before it is returned to rivers.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Potable water', md: 'Tap water is safe.', question: 'Is it pure?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['tap water', '→', 'safe', '·', 'pure?']] },
      ],
      lines: [
        { say: 'The water from your tap is safe to drink, but it is not pure.', show: 'hook' },
        { say: 'Some of it may once have gone down a drain.', show: 'x' },
        { say: 'How is water made safe to drink?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will see how potable water is made from fresh, sea and waste water.' },
      ],
    },
    {
      chapter: 'Potable water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'potable water' }, { kind: 'callout', id: 'def', tone: 'definition', title: 'Potable water', md: 'Water that is **safe to drink**. It has low levels of dissolved salts and microbes, but it is **not pure**: it still contains dissolved substances.' }],
      lines: [
        { say: 'Potable water is water that is safe to drink. It has low levels of dissolved salts and microbes.', show: ['step', 'def'] },
        { say: 'But in chemistry, pure means a single substance. Tap water contains dissolved substances, so it is potable, not pure.' },
      ],
    },
    {
      chapter: 'From fresh water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'from fresh water' }, { kind: 'bullets', id: 'b', items: ['Choose a source: rain collected in lakes, rivers or the ground', 'Filter it through beds to remove solids', 'Sterilise it with chlorine, ozone or ultraviolet light to kill microbes'] }],
      lines: [
        { say: 'In much of Britain, potable water comes from fresh water: rain that collects in lakes, reservoirs, rivers and the ground.', show: ['step', 'b.0'] },
        { say: 'It is passed through filter beds to remove solids.', show: 'b.1' },
        { say: 'Then it is sterilised, with chlorine, ozone or ultraviolet light, to kill microbes.', show: 'b.2' },
      ],
    },
    {
      chapter: 'From sea water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'from sea water' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Desalination', md: 'Removing the dissolved salts from salty water.' },
        { kind: 'table', id: 't', head: ['Method', 'How it works'], rows: [['Distillation', 'Boil the water, then condense the steam; the salt is left behind'], ['Reverse osmosis', 'Force the water at high pressure through a membrane that stops the ions']] },
      ],
      lines: [
        { say: 'Where fresh water is scarce, sea water can be desalinated, which means removing the dissolved salts.', show: ['step', 'def'] },
        { say: 'In distillation, the water is boiled and the steam is condensed, leaving the salt behind.', show: 't.0', focus: 't.0' },
        { say: 'In reverse osmosis, the water is forced at high pressure through a membrane that lets water molecules through but not the ions. Both methods need a great deal of energy.', show: 't.1', focus: 't.1' },
      ],
    },
    {
      chapter: 'Distillation, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'distillation, up close' }, still('st', 400)],
      lines: [
        { say: 'Here is distillation up close: sea water heated on the left, and a cold condenser on the right.', show: ['step', 'st', 'st.labels'] },
        { say: 'Water molecules escape as steam, cross over and condense as pure water. The ions of the salt cannot escape, so they stay behind.', play: 'st.boil' },
        { say: 'Keep heating, and more pure water collects, while the salt left behind gets more concentrated.', play: 'st.more' },
      ],
    },
    {
      chapter: 'Treating waste water',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'treating waste water' }, { kind: 'bullets', id: 'b', items: ['Screening removes large objects and grit', 'Sedimentation separates sludge from effluent', 'Bacteria break down the effluent (aerobic) and the sludge (anaerobic)'] }],
      lines: [
        { say: 'Sewage from homes, farms and factories must be treated before it goes back to a river. First, screening removes large objects and grit.', show: ['step', 'b.0'] },
        { say: 'In sedimentation tanks, the solids settle as sludge, leaving a liquid called effluent.', show: 'b.1' },
        { say: 'Bacteria then break down the effluent, using air, and the sludge, without air. The sludge can even give off methane, which is used as a fuel.', show: 'b.2' },
      ],
    },
    {
      chapter: 'A common mistake',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 6, label: 'a common mistake' }, { kind: 'callout', id: 'm', tone: 'mistake', title: 'Filtering does not remove salt', md: 'Salt is **dissolved**, so its ions pass straight through a filter. Removing it needs distillation or reverse osmosis.' }],
      lines: [{ say: 'A common mistake is to think that filtering removes salt. Salt is dissolved, so its ions pass straight through a filter. You need distillation or reverse osmosis.', show: ['step', 'm'] }],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which source of potable water usually needs the **most** energy to treat?',
          choices: ['Sea water', 'Rain water from a reservoir', 'Water from a river', 'Ground water from a well'],
          answer: 0,
          working: 'Sea water must be **desalinated**, by boiling it or by forcing it through a membrane at high pressure.',
        },
      ],
      lines: [
        { say: 'Your turn. Which source of potable water usually needs the most energy to treat? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, sea water. Desalination means boiling the water or pumping it at high pressure, and both use far more energy than filtering and sterilising fresh water.', show: 'q.answer' },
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
            ['potable', '=', 'safe', '·', 'not pure'],
            ['fresh water', '→', 'filter', '→', 'sterilise'],
            ['sea water', '→', 'desalinate', '·', 'lots of energy'],
            ['waste water', '→', 'screen · settle · bacteria'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Potable water is safe to drink, but it is not pure.', show: ['step', 'recap.0'] },
        { say: 'Fresh water is filtered and sterilised.', show: 'recap.1' },
        { say: 'Sea water is desalinated, by distillation or reverse osmosis, which takes a lot of energy.', show: 'recap.2' },
        { say: 'And waste water is screened, settled, and broken down by bacteria before it returns to a river.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the tap',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the tap', md: 'Cleaned, not purified.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['filtered', '+', 'sterilised', '→', { text: 'potable', on: true }]] },
      ],
      lines: [
        { say: 'Now back to your tap. The water has been filtered and sterilised, so it is safe.', show: ['end', 'ans.0'] },
        { say: 'It still carries dissolved minerals, which is why a chemist would never call it pure.' },
      ],
    },
  ],
};

export default video;
