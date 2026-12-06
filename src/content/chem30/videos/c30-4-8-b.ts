import type { Explainer } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { phDrops } from './lib/c30-4b-figures.ts';
import { bufferVsWater } from './lib/c30-particles.ts';

// The same 0.010 mol of HCl added to 1.00 L of an acetic acid–acetate buffer (pH 4.74 to 4.66)
// and to 1.00 L of pure water (pH 7.00 to 2.00).
const drops = figure('d', [phDrops({ buffer: [4.74, 4.66], water: [7.0, 2.0] })], 520);

const video: Explainer = {
  id: 'c30-4-8-b',
  lessonId: 'c30-4-8',
  title: 'Buffers and Titration Curves, Part 2: The pH of a Buffer',
  style: 'paper',
  thumbnailTitle: 'The pH of a Buffer',
  thumbnail: 'd',
  summary:
    'In a buffer, [H₃O⁺] = Ka × [acid]/[conjugate base], so with equal amounts the pH equals the pKa. A buffer of 0.100 mol/L acetic acid and sodium acetate has a pH of 4.74, and 0.010 mol of HCl added to 1.00 L of it lowers the pH only to 4.66, while the same acid takes pure water from 7.00 to 2.00. To hold a chosen pH, pick a weak acid whose pKa is close to it.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'The pH of a buffer', md: 'A buffer resists change.', question: 'By how much?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['buffer', '+', 'acid', '→', 'ΔpH?']] },
      ],
      lines: [
        { say: 'A buffer resists changes in p H.', show: 'hook' },
        { say: 'But we have not yet put a number on how much.', show: 'x' },
        { say: 'How little does the p H of a buffer change?', show: 'hook.question' },
        { say: 'By the end of this part, you will find the p H of a buffer, and choose a buffer for a target p H.' },
      ],
    },
    {
      chapter: 'The buffer equation',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'the buffer equation' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['[\\ce{H3O+}] = K_a \\times \\dfrac{[\\text{acid}]}{[\\text{conjugate base}]}', '[\\text{acid}] = [\\text{conjugate base}] \\ \\Rightarrow\\ \\text{pH} = \\text{p}K_a = -\\log K_a'],
        },
      ],
      lines: [
        { say: 'Rearrange the K A expression of the buffer’s weak acid: the hydronium ion concentration is K A times the acid concentration over the conjugate base concentration.', caption: 'Rearrange the Ka expression of the buffer’s weak acid: [H₃O⁺] is Ka times [acid] over [conjugate base].', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'When the acid and its conjugate base are equal, the hydronium ion concentration equals K A, so the p H equals the p K A.', caption: 'When the acid and its conjugate base are equal, [H₃O⁺] equals Ka, so the pH equals the pKa.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'How well a buffer resists',
      layout: 'split',
      leftWidth: 420,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'how well a buffer resists' }, drops],
      right: [
        {
          kind: 'text',
          id: 'q',
          size: 'md',
          md: 'Buffer: $0.100\\ \\text{mol/L}$ each of acetic acid and sodium acetate, $K_a = 1.8 \\times 10^{-5}$. Add $0.010\\ \\text{mol}$ of $\\ce{HCl}$ to $1.00\\ \\text{L}$.',
        },
        {
          kind: 'math',
          id: 'm',
          size: 'md',
          align: 'left',
          lines: [
            '\\text{before: } \\text{pH} = \\text{p}K_a = 4.74',
            '[\\ce{H3O+}] = 1.8 \\times 10^{-5} \\times \\dfrac{0.110}{0.090}',
            '= 2.2 \\times 10^{-5}, \\ \\text{pH} = \\good{4.66}',
            '\\text{water: } [\\ce{H3O+}] = 0.010, \\ \\text{pH} = \\bad{2.00}',
          ],
        },
      ],
      lines: [
        { say: 'A buffer holds zero point one zero zero moles per litre each of acetic acid and sodium acetate. With equal amounts, the hydronium ion concentration is just K A, so the p H is four point seven four.', caption: 'A buffer holds 0.100 mol/L each of acetic acid and sodium acetate. With equal amounts, [H₃O⁺] is just Ka, so the pH is 4.74.', show: ['step', 'q', 'm.0', 'd.axis', 'd.buffer'] },
        { say: 'Now add zero point zero one zero moles of hydrochloric acid to one litre. It turns zero point zero one zero moles per litre of acetate into acetic acid, giving zero point one one zero and zero point zero nine zero.', caption: 'Now add 0.010 mol of hydrochloric acid to 1.00 L. It turns 0.010 mol/L of acetate into acetic acid, giving 0.110 and 0.090 mol/L.', show: 'm.1', focus: 'm.1' },
        { say: 'The hydronium ion concentration becomes two point two times ten to the minus five, and the p H four point six six: a fall of less than zero point one.', caption: '[H₃O⁺] becomes 2.2 × 10⁻⁵ mol/L, and the pH 4.66: a fall of less than 0.1.', show: ['m.2', 'd.buffer-drop'], focus: ['m.2', 'd.buffer-drop'] },
        { say: 'Add the same acid to one litre of pure water, and the hydronium ion concentration is zero point zero one zero: the p H falls from seven point zero zero to two point zero zero.', caption: 'Add the same acid to 1.00 L of pure water, and [H₃O⁺] is 0.010 mol/L: the pH falls from 7.00 to 2.00.', show: ['m.3', 'd.water', 'd.water-drop'], focus: ['m.3', 'd.water-drop'] },
      ],
    },
    {
      chapter: 'Resisting, up close',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'resisting, up close' }, bufferVsWater('br', { seed: 2 })],
      lines: [
        { say: 'Here is the resistance up close: the same drops of sodium hydroxide into pure water on the left, and into an acetic acid and acetate buffer on the right. Each drop brings a sodium ion and a hydroxide ion. Watch the hydroxide ions in each box, and the count of how many are left, as the drops keep falling.', show: ['step', 'br', 'br.labels', 'br.key', 'br.tally'], play: 'br.drip' },
        { say: 'In the water they all stay, and the p H shoots up. In the buffer, acetic acid molecules use them up, and only the ratio of acid to acetate changes, a little at a time, so the p H hardly moves.', caption: 'In the water they all stay, and the pH shoots up. In the buffer, acetic acid molecules use them up, and only the ratio of acid to acetate changes, a little at a time, so the pH hardly moves.', focus: 'br.tally' },
      ],
    },
    {
      chapter: 'Choosing a buffer',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'choosing a buffer' },
        {
          kind: 'callout',
          id: 'tip',
          tone: 'tip',
          title: 'Choosing a buffer',
          md: 'A buffer works best within about one pH unit of the $\\text{p}K_a$ of its weak acid. To hold a chosen pH, pick a weak acid whose $\\text{p}K_a$ is close to it.',
        },
        {
          kind: 'table',
          id: 't',
          head: ['Buffer', '$K_a$ of the weak acid', '$\\text{p}K_a$'],
          rows: [
            ['acetic acid and sodium acetate', '$1.8 \\times 10^{-5}$', '$4.74$'],
            ['$\\ce{NaH2PO4}$ and $\\ce{Na2HPO4}$', '$6.2 \\times 10^{-8}$', '$7.21$'],
            ['ammonium chloride and ammonia', '$5.6 \\times 10^{-10}$', '$9.25$'],
          ],
        },
      ],
      lines: [
        { say: 'A buffer works best within about one p H unit of the p K A of its weak acid. So to hold a chosen p H, pick a weak acid whose p K A is close to it.', caption: 'A buffer works best within about one pH unit of the pKa of its weak acid. So to hold a chosen pH, pick a weak acid whose pKa is close to it.', show: ['step', 'tip'] },
        { say: 'Acetic acid suits a p H near four point seven, the phosphate pair a p H near seven point two, and ammonium ions with ammonia a p H near nine point three.', caption: 'Acetic acid suits a pH near 4.7, the phosphate pair a pH near 7.2, and ammonium ions with ammonia a pH near 9.3.', show: 't' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt:
            'A buffer contains $0.20\\ \\text{mol/L}$ acetic acid and $0.10\\ \\text{mol/L}$ sodium acetate. At $25^\\circ\\text{C}$, $K_a = 1.8 \\times 10^{-5}$. What is its pH, to two decimal places? Use $[\\ce{H3O+}] = K_a \\times \\dfrac{[\\text{acid}]}{[\\text{conjugate base}]}$.',
          choices: ['$4.44$', '$5.05$', '$4.74$', '$2.72$'],
          answer: 0,
          working: '$[\\ce{H3O+}] = 1.8 \\times 10^{-5} \\times \\dfrac{0.20}{0.10} = 3.6 \\times 10^{-5}\\ \\text{mol/L}$, so $\\text{pH} = -\\log(3.6 \\times 10^{-5}) = 4.44$.',
        },
      ],
      lines: [
        { say: 'Your turn. A buffer has zero point two zero moles per litre acetic acid and zero point one zero moles per litre sodium acetate. What is its p H? Pause the video and try it.', caption: 'Your turn. A buffer has 0.20 mol/L acetic acid and 0.10 mol/L sodium acetate. What is its pH? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A, four point four four. The hydronium ion concentration is K A times two: three point six times ten to the minus five. Choice B turns the ratio upside down, and choice C ignores it.', caption: 'The answer is A, 4.44. [H₃O⁺] is Ka times 2: 3.6 × 10⁻⁵ mol/L. Choice B turns the ratio upside down, and choice C ignores it.', show: 'q.answer' },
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
            ['[H₃O⁺]', '=', 'Ka × acid ÷ base', '·', 'equal', '→', 'pH = pKa'],
            ['added acid', '→', 'ratio barely moves'],
            ['target pH', '→', { text: 'pKa close to it', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. In a buffer, the hydronium ion concentration is K A times the ratio of acid to conjugate base. With equal amounts, the p H equals the p K A.', caption: 'So, to recap. In a buffer, [H₃O⁺] is Ka times the ratio of acid to conjugate base. With equal amounts, the pH equals the pKa.', show: ['step', 'recap.0'] },
        { say: 'Added acid changes that ratio only a little, so the p H barely moves.', caption: 'Added acid changes that ratio only a little, so the pH barely moves.', show: 'recap.1' },
        { say: 'And to hold a chosen p H, pick a weak acid whose p K A is close to it.', caption: 'And to hold a chosen pH, pick a weak acid whose pKa is close to it.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the buffer',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the buffer', md: 'The ratio hardly moves.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['ratio', '≈', 'same', '→', { text: 'pH ≈ same', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the buffer. Added acid turns a little base into acid, so the ratio changes only slightly.', show: ['end', 'ans.0'] },
        { say: 'The p H depends on that ratio, so it barely moves. In part three, you will read titration curves. See you there!' },
      ],
    },
  ],
};

export default video;
