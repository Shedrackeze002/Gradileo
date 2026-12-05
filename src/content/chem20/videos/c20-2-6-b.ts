import type { Explainer, ParticlesEl } from '@/video/script.ts';

/**
 * The container before and after gas is added (simulated, src/video/particles.ts): six particles in
 * 9.8 L, then ten (the four added in green) in 16.5 L, at the same temperature and pressure.
 */
const GAS = { bond: 0.15, heavy: 0 } as const;
const adding: ParticlesEl = {
  kind: 'particles',
  id: 'f',
  boxes: [
    { id: 'a', state: 'gas', width: 6, height: 12, temp: 1.6, lid: 0.5, piston: true, kinds: [{ n: 6, ...GAS }], label: '0.40 mol, 9.8 L' },
    { id: 'b', state: 'gas', width: 6, height: 12, temp: 1.6, lid: (0.5 * 16.5) / 9.8, piston: true, kinds: [{ n: 6, ...GAS }, { n: 4, tone: 'good', ...GAS }], label: '0.673 mol, 16.5 L' },
  ],
  clips: {},
  height: 500,
};

const video: Explainer = {
  id: 'c20-2-6-b',
  lessonId: 'c20-2-6',
  title: "Avogadro's Law and Molar Volume, Part 2: More or Less Gas",
  style: 'paper',
  thumbnailTitle: 'More or Less Gas',
  thumbnail: 'f',
  summary:
    "Avogadro's law, V₂ = V₁ × n₂/n₁, works for any ratio of amounts: check that less gas takes up less room. To find how much gas to add to reach a new volume, find the new total amount first, then subtract the amount already in the container.",
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Using Avogadro’s law', md: '6.0 L holds 0.25 mol of gas.', question: 'How much must be added to reach 9.0 L?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['6.0 L', '·', '0.25 mol', '→', '9.0 L']] },
      ],
      lines: [
        { say: 'In part one, you saw that at the same temperature and pressure, the volume of a gas is directly proportional to the amount.', show: 'hook' },
        { say: 'A balloon holds six point nought litres, which is nought point two five moles of gas.', show: 'x' },
        { say: 'How much more gas must be added for it to reach nine point nought litres?', show: 'hook.question' },
        { say: 'By the end of this part, you will be able to use Avogadro’s law for any ratio of amounts, and find how much gas to add.' },
      ],
    },
    {
      chapter: 'A smaller amount',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'a smaller amount' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'A flexible container holds $1.25\\ \\text{mol}$ of gas in $30.5\\ \\text{L}$. At the same temperature and pressure, what volume would $0.60\\ \\text{mol}$ of the gas occupy, to the nearest tenth?' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['V_2 = V_1 \\times \\dfrac{n_2}{n_1} = 30.5 \\times \\dfrac{0.60}{1.25} = 14.64\\ \\text{L}', '\\text{Check: } 0.60 < \\tfrac{1}{2} \\times 1.25 \\text{ and } 14.6 < \\tfrac{1}{2} \\times 30.5 \\ \\good{\\checkmark}', 'V_2 = \\good{14.6\\ \\text{L}}'],
        },
      ],
      lines: [
        {
          say: 'The ratio of the amounts need not be a whole number. A flexible container holds one point two five moles of gas in thirty point five litres. What volume would zero point six zero moles occupy, at the same temperature and pressure?',
          caption: 'The ratio of the amounts need not be a whole number. A flexible container holds 1.25 mol of gas in 30.5 L. What volume would 0.60 mol occupy, at the same temperature and pressure?',
          show: 'q',
        },
        { say: 'Use the same equation. Thirty point five, times zero point six zero over one point two five, is fourteen point six four litres.', caption: 'Use the same equation. 30.5 × 0.60/1.25 = 14.64 L.', show: ['step', 'm.0'], focus: 'm.0' },
        {
          say: 'Check that the answer moves the right way: less gas must take up less room. Zero point six zero moles is less than half of one point two five, and fourteen point six litres is less than half of thirty point five.',
          caption: 'Check that the answer moves the right way: less gas must take up less room. 0.60 mol is less than half of 1.25 mol, and 14.6 L is less than half of 30.5 L.',
          show: 'm.1',
          focus: 'm.1',
        },
        { say: 'So the gas occupies fourteen point six litres, to the nearest tenth.', caption: 'So the gas occupies 14.6 L, to the nearest tenth.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'How much gas to add',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'how much gas to add' },
        { kind: 'text', id: 'q', size: 'md', align: 'center', md: 'A flexible container holds $0.40\\ \\text{mol}$ of gas in $9.8\\ \\text{L}$. How many moles of gas must be **added** to make its volume $16.5\\ \\text{L}$ at the same temperature and pressure? Give the answer to the nearest thousandth.' },
        {
          kind: 'math',
          id: 'm',
          size: 'lg',
          lines: ['n_2 = n_1 \\times \\dfrac{V_2}{V_1} = 0.40 \\times \\dfrac{16.5}{9.8} = 0.673\\ \\text{mol}', '\\text{added} = 0.673 - 0.40 = \\good{0.273\\ \\text{mol}}'],
        },
      ],
      lines: [
        {
          say: 'Sometimes you need the amount of gas to add. A flexible container holds zero point four zero moles of gas in nine point eight litres. How many moles must be added to make its volume sixteen point five litres?',
          caption: 'Sometimes you need the amount of gas to add. A flexible container holds 0.40 mol of gas in 9.8 L. How many moles must be added to make its volume 16.5 L?',
          show: 'q',
        },
        { say: 'First, find the total amount the new volume needs. n two equals n one, times V two over V one. That is zero point six seven three moles.', caption: 'First, find the total amount the new volume needs. n₂ = n₁ × V₂/V₁. That is 0.673 mol.', show: ['step', 'm.0'], focus: 'm.0' },
        { say: 'Then subtract what is already there. Zero point six seven three minus zero point four zero is zero point two seven three moles.', caption: 'Then subtract what is already there. 0.673 − 0.40 = 0.273 mol.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'The total is not the amount added',
      layout: 'split',
      leftWidth: 600,
      left: [{ kind: 'step', id: 'step', n: 3, label: 'the total is not the amount added' }, adding],
      right: [
        { kind: 'callout', id: 'oops', tone: 'mistake', title: 'The total is not the amount added', md: '$0.673\\ \\text{mol}$ is what the container holds **after** the gas is added. Subtract the $0.40\\ \\text{mol}$ that was there to begin with: $0.273\\ \\text{mol}$ is added.' },
      ],
      lines: [
        { say: 'Here is the container before the gas is added: zero point four zero moles in nine point eight litres.', caption: 'Here is the container before the gas is added: 0.40 mol in 9.8 L.', show: ['step', 'f', 'f.labels'], focus: 'f.a' },
        { say: 'Afterwards, it holds zero point six seven three moles in sixteen point five litres. That is the total, not the amount added.', caption: 'Afterwards, it holds 0.673 mol in 16.5 L. That is the total, not the amount added.', focus: 'f.b' },
        { say: 'The question asks how much is added, so subtract the zero point four zero moles that were there to begin with.', caption: 'The question asks how much is added, so subtract the 0.40 mol that was there to begin with.', show: 'oops', focus: 'f.b' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A flexible container holds $0.50\\ \\text{mol}$ of gas in $12.0\\ \\text{L}$. How many moles of gas must be added to make its volume $18.0\\ \\text{L}$ at the same temperature and pressure? Give the answer to the nearest hundredth.',
          choices: ['$0.75\\ \\text{mol}$', '$0.33\\ \\text{mol}$', '$0.25\\ \\text{mol}$', '$1.25\\ \\text{mol}$'],
          answer: 2,
          working: 'The total needed is $n_2 = 0.50 \\times \\dfrac{18.0}{12.0} = 0.75\\ \\text{mol}$, so $0.75 - 0.50 = 0.25\\ \\text{mol}$ must be added.',
        },
      ],
      lines: [
        {
          say: 'Your turn. A flexible container holds zero point five zero moles of gas in twelve point zero litres. How many moles must be added to make its volume eighteen point zero litres? Pause the video and try it.',
          caption: 'Your turn. A flexible container holds 0.50 mol of gas in 12.0 L. How many moles must be added to make its volume 18.0 L? Pause the video and try it.',
          show: 'q',
          wait: 6,
        },
        { say: 'The answer is C, zero point two five moles. The new volume needs zero point seven five moles in total, and zero point five zero are already there. Choice A is the total, not the amount added.', caption: 'The answer is C, 0.25 mol. The new volume needs 0.75 mol in total, and 0.50 mol is already there. Choice A is the total, not the amount added.', show: 'q.answer' },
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
            ['V₂', '=', 'V₁ × n₂ ÷ n₁'],
            ['less gas', '→', 'less room'],
            ['new total', '−', 'what is there', '=', { text: 'to add', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. V two equals V one times n two over n one, for any ratio of amounts.', caption: 'So, to recap. V₂ = V₁ × n₂/n₁, for any ratio of amounts.', show: ['step', 'recap.0'] },
        { say: 'Check the direction: less gas takes up less room.', show: 'recap.1' },
        { say: 'To find the gas to add, find the new total, then subtract what is already there.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the balloon',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the balloon', md: 'Find the new total, then subtract.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['0.25 × 9.0/6.0', '=', '0.375 mol', '→', 'add', { text: '0.125 mol', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the balloon. Nine litres is one and a half times six, so it needs one and a half times the gas: nought point three seven five moles.', show: ['end', 'ans.0'] },
        { say: 'It already has nought point two five, so we add the difference, nought point one two five moles. In part three, you will recap the mole and meet the molar volume. See you there!' },
      ],
    },
  ],
};

export default video;
