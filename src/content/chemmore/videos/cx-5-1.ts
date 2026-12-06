import type { Explainer } from '@/video/script.ts';
import { goldFoilShots } from '../../chem9/videos/lib/c9-scatter.ts';

const video: Explainer = {
  id: 'cx-5-1',
  lessonId: 'cx-5-1',
  title: 'The Development of the Atom and the Periodic Table',
  style: 'paper',
  thumbnail: false,
  summary:
    'The model of the atom changed as new evidence arrived: Dalton’s solid spheres, Thomson’s plum pudding, Rutherford’s nuclear model from alpha particle scattering, Bohr’s electron shells and Chadwick’s neutron. Mendeleev ordered the elements by properties, swapping some and leaving gaps; isotopes later explained why atomic number, not atomic weight, gives the right order.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Models of the atom', md: 'No one has looked inside an atom.', question: 'How do we know what it is like?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['Dalton', '→', 'Thomson', '→', 'Rutherford', '→', 'Bohr']] },
      ],
      lines: [
        { say: 'Nobody has ever looked inside an atom the way you look at a chair.', show: 'hook' },
        { say: 'Everything we know about it came from experiments.', show: 'x' },
        { say: 'How did surprising results keep changing the picture?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will follow the model of the atom, and how Mendeleev built the periodic table.' },
      ],
    },
    {
      chapter: 'Models of the atom',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'models of the atom' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Scientific model', md: 'A simplified picture that explains the evidence. When new evidence does not fit, the model is **changed or replaced**.' },
        { kind: 'table', id: 't', head: ['Scientist', 'Model'], rows: [['Dalton', 'Tiny solid spheres that cannot be divided'], ['Thomson', 'The electron; the plum pudding model'], ['Rutherford', 'A tiny, positive nucleus with mostly empty space'], ['Bohr', 'Electrons in shells at fixed distances'], ['Chadwick', 'The neutron, in the nucleus']] },
      ],
      lines: [
        { say: 'A scientific model is a simplified picture that explains the evidence. When new evidence does not fit, the model changes.', show: ['step', 'def'] },
        { say: 'In the early eighteen hundreds, John Dalton pictured atoms as tiny solid spheres that could not be divided.', caption: 'In the early 1800s, John Dalton pictured atoms as tiny solid spheres that could not be divided.', show: 't.0', focus: 't.0' },
        { say: 'Then J. J. Thomson discovered the electron. Atoms could be divided, so he proposed the plum pudding model: a ball of positive charge with electrons embedded in it.', show: 't.1', focus: 't.1' },
        { say: 'Rutherford’s experiment led to the nuclear model, Bohr placed the electrons in shells, and Chadwick discovered the neutron.', show: ['t.2', 't.3', 't.4'], focus: ['t.2', 't.3', 't.4'] },
      ],
    },
    {
      chapter: 'Alpha particle scattering',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'alpha particle scattering' }, { kind: 'table', id: 't', head: ['What they saw', 'What it showed'], rows: [['Most passed straight through', 'Most of the atom is empty space'], ['A few were deflected', 'The centre is positively charged'], ['A very few bounced back', 'Mass and charge are in a tiny nucleus']] }],
      lines: [
        { say: 'Rutherford’s team fired positive alpha particles at very thin gold foil. Most passed straight through, so most of the atom is empty space.', show: ['step', 't.0'], focus: 't.0' },
        { say: 'A few were deflected, so the centre must be positively charged.', show: 't.1', focus: 't.1' },
        { say: 'And a very few bounced straight back. Only something tiny, dense and charged could do that, so the mass and positive charge must be in a tiny nucleus. The plum pudding model could not explain this, so it was replaced.', show: 't.2', focus: 't.2' },
      ],
    },
    {
      chapter: 'The experiment, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'the experiment, up close' }, goldFoilShots('foil')],
      lines: [
        { say: 'Here is the experiment up close: alpha particles fired at the atoms of the foil.', show: ['step', 'foil', 'foil.labels'] },
        { say: 'Fire them one at a time. Almost all of them fly straight through the empty space.', show: 'foil.count', play: 'foil.first' },
        { say: 'Keep firing. A few pass close to a nucleus and are pushed aside, and a very few head straight for one and bounce back. Only a tiny, dense, positive nucleus could turn them round like that.', play: 'foil.rest' },
      ],
    },
    {
      chapter: 'Mendeleev’s periodic table',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'Mendeleev’s periodic table' }, { kind: 'bullets', id: 'b', items: ['Early tables followed atomic weight strictly, and the pattern broke down', 'Mendeleev swapped some elements to keep similar ones together', 'He left gaps for undiscovered elements and predicted their properties', 'Isotopes later explained his swaps: the order is atomic number'] }],
      lines: [
        { say: 'Early periodic tables listed the elements strictly by atomic weight, which put some elements in groups with very different elements.', show: ['step', 'b.0'] },
        { say: 'In eighteen sixty-nine, Dmitri Mendeleev swapped some pairs, so that each element sat with elements of similar properties.', caption: 'In 1869, Dmitri Mendeleev swapped some pairs, so that each element sat with elements of similar properties.', show: 'b.1' },
        { say: 'He also left gaps, and predicted the properties of the missing elements. When gallium and germanium were found, they matched.', show: 'b.2' },
        { say: 'Later, the discovery of isotopes explained the swaps. Atomic weight depends on the mix of isotopes, so the true order is atomic number, the number of protons.', show: 'b.3' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'In the scattering experiment, a very few alpha particles bounced back from the gold foil. What did this show?',
          choices: ['Most of the atom is empty space', 'The mass is concentrated in a tiny, charged nucleus', 'Atoms cannot be divided', 'Electrons orbit in shells'],
          answer: 1,
          working: 'Only something small, dense and charged could turn an alpha particle back.',
        },
      ],
      lines: [
        { say: 'Your turn. In the scattering experiment, a very few alpha particles bounced back from the gold foil. What did this show? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is B. Only a tiny, dense, charged nucleus could turn an alpha particle back. Choice A is what the particles that passed straight through showed.', show: 'q.answer' },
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
            ['new evidence', '→', 'new model'],
            ['alpha scattering', '→', 'tiny, dense nucleus'],
            ['Mendeleev', '→', 'swaps', '+', 'gaps'],
            ['modern table', '→', { text: 'atomic number', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Dalton, Thomson, Rutherford, Bohr and Chadwick each changed the model of the atom, as new evidence arrived.', show: ['step', 'recap.0'] },
        { say: 'Alpha particle scattering showed a tiny, dense, positive nucleus.', show: 'recap.1' },
        { say: 'Mendeleev swapped some elements and left gaps for ones not yet discovered.', show: 'recap.2' },
        { say: 'And the modern periodic table is in order of atomic number.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the atom',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the atom', md: 'Each experiment redrew it.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['experiment', '→', { text: 'a better model', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the atom. No one saw inside it, but alpha particles bouncing back showed a tiny, dense nucleus.', show: ['end', 'ans.0'] },
        { say: 'Each new result like that redrew the model, which is how science is meant to work.' },
      ],
    },
  ],
};

export default video;
