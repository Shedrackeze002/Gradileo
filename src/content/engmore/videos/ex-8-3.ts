import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'ex-8-3',
  lessonId: 'ex-8-3',
  title: 'Power and Conflict: the Modern Poems',
  style: 'paper',
  thumbnail: false,
  summary:
    'The nine more recent poems of the AQA Power and Conflict cluster, described in our own words because they are still in copyright: poems of nature and war, of soldiers and families after war, and of power, identity and history. Each poem’s first publication is credited in the lesson.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Power and Conflict', md: 'What war leaves behind, after the fighting stops.', question: 'How do modern poets show it?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['nine modern poems', '·', 'still in copyright']] },
      ],
      lines: [
        { say: 'Nine poems in the Power and Conflict cluster were written since the nineteen fifties.', show: 'hook' },
        { say: 'They are still in copyright, so this video describes them in our own words, and does not quote them.', show: 'x' },
        { say: 'They show nature at war with people, soldiers haunted after they come home, and people fighting for their identity. So how do modern poets show what conflict leaves behind?', show: 'hook.question' },
        { say: 'By the end of this video, you will know what each poem is about, and how to group them for comparison in an exam.' },
      ],
    },
    {
      chapter: 'Nature and war',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'nature and war' }, { kind: 'bullets', id: 'b', items: ['Storm on the Island: Seamus Heaney', 'Bayonet Charge: Ted Hughes'] }],
      lines: [
        { say: 'In Storm on the Island, islanders feel prepared for a storm, but end up admitting that they fear something they cannot even see. Heaney grew up in Northern Ireland, and many readers link the threat to its violence.', show: ['step', 'b.0'] },
        { say: 'In Bayonet Charge, a soldier in the First World War is suddenly running at the enemy. In the middle of the charge, he forgets why he is fighting at all.', show: 'b.1' },
      ],
    },
    {
      chapter: 'After the fighting',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'after the fighting' }, { kind: 'bullets', id: 'b', items: ['Remains: Simon Armitage', 'Poppies: Jane Weir', 'War Photographer: Carol Ann Duffy'] }],
      lines: [
        { say: 'In Remains, a soldier casually tells how he helped to shoot a looter. Back home, he sees the dead man whenever he shuts his eyes.', show: ['step', 'b.0'] },
        { say: 'In Poppies, a mother remembers her son leaving to join the army, and visits a war memorial, full of fear and grief.', show: 'b.1' },
        { say: 'In War Photographer, a photographer develops his pictures of war at home, knowing readers will feel sorry for a moment, then forget.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Power, identity and history',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'power, identity, history' }, { kind: 'bullets', id: 'b', items: ['Tissue: Imtiaz Dharker', 'The Émigrée: Carol Rumens', 'Kamikaze: Beatrice Garland', 'Checking Out Me History: John Agard'] }],
      lines: [
        { say: 'Tissue compares the power of maps and buildings with paper and skin: all of them fragile.', show: ['step', 'b.0'] },
        { say: 'In The Émigrée, a woman remembers the city she left as a child as full of sunlight, whatever the news says.', show: 'b.1' },
        { say: 'In Kamikaze, a Japanese pilot turns back from his mission, and his family shun him.', show: 'b.2' },
        { say: 'And in Checking Out Me History, a Caribbean speaker rejects the British history he was taught, and finds his own.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'Which two poems show conflict following someone home as memory?',
          choices: ['Remains and War Photographer', 'Tissue and Storm on the Island', 'Kamikaze and Checking Out Me History', 'Bayonet Charge and The Émigrée'],
          answer: 0,
          working: 'The soldier in “Remains” and the photographer in “War Photographer” are both home, but the memories return.',
        },
      ],
      lines: [
        { say: 'Your turn. Which two poems show conflict following someone home, as memory? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is choice A. The soldier in Remains and the photographer in War Photographer are both safe at home, but the memories will not leave them.', show: 'q.answer' },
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
            ['Heaney', '·', 'Hughes', '→', 'nature and war'],
            ['Armitage', '·', 'Weir', '·', 'Duffy', '→', 'after the fighting'],
            ['Dharker, Rumens, Garland, Agard', '→', 'identity'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Heaney and Hughes write about nature and war.', show: ['step', 'recap.0'] },
        { say: 'Armitage, Weir and Duffy show what war does to people after the fighting.', show: 'recap.1' },
        { say: 'And Dharker, Rumens, Garland and Agard explore power, identity and history.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the question',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the question', md: 'Three groups make comparison easier.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['pick two poems', '→', 'same group', '→', { text: 'compare methods', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the question. In the exam, you will have one poem printed in front of you, and you choose another to compare it with.', show: ['end', 'ans.0'] },
        { say: 'Pick a second poem from the same group, so the two share a subject, and then compare how each poet shows it.' },
        { say: 'A soldier’s memory, a mother’s worry, or a storm on an island can all show what conflict leaves behind, each in its own way.' },
      ],
    },
  ],
};

export default video;
