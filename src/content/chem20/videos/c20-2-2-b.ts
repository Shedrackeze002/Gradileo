import type { Explainer, ParticlesEl } from '@/video/script.ts';
import { figure } from '@/video/solids.ts';
import { barometer } from './lib/c20-2a-figures.ts';

// A mercury barometer at sea level: the air holds up a column about 760 mm high.
const baro = figure('b', [barometer()], 560);

/**
 * A column of air (simulated, src/video/particles.ts) with no lid, pulled down by gravity: crowded
 * at the bottom, thin higher up, every particle hitting the ground adding to the pressure there.
 */
const air: ParticlesEl = {
  kind: 'particles',
  id: 'air',
  boxes: [{ id: 'a', state: 'gas', width: 8, height: 14, temp: 1.2, open: true, kinds: [{ n: 24, size: 0.7, bond: 0.15, heavy: 3.5, tone: 'adj' }], label: 'air above the ground' }],
  clips: {},
  height: 560,
};

const video: Explainer = {
  id: 'c20-2-2-b',
  lessonId: 'c20-2-2',
  title: 'Pressure and Temperature, Part 2: Atmospheric Pressure and the Barometer',
  style: 'paper',
  thumbnailTitle: 'Atmospheric Pressure',
  thumbnail: 'b',
  summary:
    'The weight of the air presses on everything beneath it: about 101 kPa at sea level, and less higher up. A mercury barometer measures it, holding up a column about 760 mm high at sea level. Chemists use three units of pressure: 1 atm = 101.325 kPa = 760 mm Hg.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Atmospheric pressure', md: 'The air holds up 760 mm of mercury.', question: 'How heavy is the air above us?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['air', '→', '760 mm Hg']] },
      ],
      lines: [
        { say: 'We live at the bottom of an ocean of air.', show: 'hook' },
        { say: 'Gravity pulls the atmosphere down, and its weight presses on everything beneath it.', show: 'x' },
        { say: 'We never feel crushed. So how large is that pressure, and how can we measure it?', show: 'hook.question' },
        { say: 'By the end of this part, you will know atmospheric pressure, how a barometer measures it, and three units for pressure.' },
      ],
    },
    {
      chapter: 'The pressure of the air',
      layout: 'split',
      leftWidth: 420,
      left: [{ kind: 'step', id: 'step', n: 1, label: 'the pressure of the air' }, air],
      right: [
        {
          kind: 'bullets',
          id: 'b',
          items: [
            'At sea level: about $101\\ \\text{kPa}$, or about $101\\,000\\ \\text{N}$ on every square metre.',
            'We do not feel it: the air pushes **equally from every side**, and our bodies push back.',
            'Higher up there is **less air above**, so the pressure is lower. It also changes a little with the weather.',
          ],
        },
      ],
      lines: [
        { say: 'Here is a column of air, its particles flying about but pulled down by gravity. They crowd together near the ground, and every one that hits the ground gives it a push.', show: ['step', 'air', 'air.labels', 'air.hits'], focus: 'air.hits' },
        { say: 'At sea level, the pressure of the atmosphere is about one hundred one kilopascals. That is a force of about one hundred one thousand newtons on every square metre, roughly the weight of a ten-tonne mass.', show: 'b.0' },
        { say: 'We do not feel it, because the air pushes equally from every side, and the fluids in our bodies push back out just as hard.', show: 'b.1' },
        { say: 'Higher up, there is less air above, so atmospheric pressure falls. Look at the top of the column: the particles are fewer and farther apart. Near the tops of the highest mountains, the pressure is only about a third of its value at sea level. It also rises and falls a little with the weather.', show: 'b.2', focus: 'air' },
      ],
    },
    {
      chapter: 'The barometer',
      layout: 'split',
      leftWidth: 640,
      left: [{ kind: 'step', id: 'step', n: 2, label: 'the barometer' }, baro],
      right: [
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Barometer', md: 'A **barometer** is an instrument that measures the pressure of the atmosphere.' },
        { kind: 'text', id: 'hg', size: 'md', md: 'Mercury is about $13.6$ times as dense as water. A water barometer would need a tube more than $10\\ \\text{m}$ tall.' },
      ],
      lines: [
        { say: 'A barometer is an instrument that measures the pressure of the atmosphere.', show: ['step', 'def'] },
        { say: 'The first barometer, made by Evangelista Torricelli in the sixteen forties, used mercury. A glass tube about a metre long, closed at one end, is filled with mercury and turned upside down in a dish of mercury.', show: ['b.dish', 'b.tube', 'b.column'] },
        { say: 'Some mercury runs out, but not all of it. The atmosphere, pressing down on the mercury in the dish, holds up a column in the tube, with a nearly empty space above it.', show: ['b.air', 'b.space'], focus: 'b.air' },
        { say: 'At sea level, the column stands about seven hundred sixty millimetres high. When the air pressure rises, it pushes the column higher. When the pressure falls, the column drops.', show: 'b.height', focus: 'b.height' },
        { say: 'Mercury is used because it is so dense, about thirteen point six times as dense as water. A barometer filled with water would need a tube more than ten metres tall.', show: 'hg', focus: 'b' },
      ],
    },
    {
      chapter: 'Three units of pressure',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'three units of pressure' },
        {
          kind: 'table',
          id: 't',
          head: ['Unit', 'Symbol', 'Where it comes from'],
          rows: [
            ['kilopascal', 'kPa', '$1000$ pascals; the pascal is the SI unit'],
            ['atmosphere', 'atm', 'close to the average air pressure at sea level'],
            ['millimetre of mercury', 'mm Hg', 'holds up a column of mercury $1\\ \\text{mm}$ high'],
          ],
        },
        { kind: 'math', id: 'm', size: 'lg', lines: ['1\\ \\text{atm} = 101.325\\ \\text{kPa} = 760\\ \\text{mm Hg}'] },
      ],
      lines: [
        { say: 'The barometer gives one of the three units of pressure used in chemistry. The kilopascal is a thousand pascals, and the pascal is the S I unit of pressure.', caption: 'The barometer gives one of the three units of pressure used in chemistry. The kilopascal is a thousand pascals, and the pascal is the SI unit of pressure.', show: ['step', 't', 't.0'] },
        { say: 'The atmosphere is a unit close to the average pressure of the air at sea level.', show: 't.1' },
        { say: 'And the millimetre of mercury is the pressure that holds up a column of mercury one millimetre high.', show: 't.2' },
        { say: 'The three units are related. One atmosphere equals one hundred one point three two five kilopascals, which equals seven hundred sixty millimetres of mercury.', show: 'm', focus: 'm' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A mercury barometer is carried from sea level to the top of a high mountain. What happens to the height of its mercury column?',
          choices: [
            'It falls, because there is less air above pressing down.',
            'It rises, because the air at the top is thinner.',
            'It stays at $760\\ \\text{mm}$, because the tube is the same.',
            'It falls to zero, because there is no air at the top.',
          ],
          answer: 0,
          working: 'Higher up there is less air above, so atmospheric pressure is lower, and it holds up a shorter column. Near the tops of the highest mountains it is only about a third of its value at sea level, but it is not zero.',
        },
      ],
      lines: [
        { say: 'Your turn. A mercury barometer is carried from sea level to the top of a high mountain. What happens to the height of its mercury column? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. Higher up there is less air above, so the pressure is lower, and it holds up a shorter column. Choice D goes too far: even on the highest mountains there is about a third of the sea level pressure.', show: 'q.answer' },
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
            ['sea level', '≈', '101 kPa', '·', 'lower higher up'],
            ['barometer', '→', '760 mm Hg'],
            ['1 atm', '=', '101.325 kPa', '=', { text: '760 mm Hg', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. Atmospheric pressure is about one hundred one kilopascals at sea level, and lower higher up.', show: ['step', 'recap.0'] },
        { say: 'A mercury barometer measures it. At sea level, the air holds up a column about seven hundred sixty millimetres high.', show: 'recap.1' },
        { say: 'And one atmosphere equals one hundred one point three two five kilopascals, or seven hundred sixty millimetres of mercury.', show: 'recap.2' },
      ],
    },
    {
      chapter: 'Back to the air',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the air', md: 'The air holds up a column of mercury.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['101 kPa', '≈', 'a 10-tonne car on', { text: 'every square metre', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the air. At sea level it pushes with about a hundred and one kilopascals, enough to hold up a column of mercury seven hundred and sixty millimetres tall.', show: ['end', 'ans.0'] },
        { say: 'That is like the weight of a ten-tonne load on every square metre. We are not crushed because the air inside our bodies pushes back just as hard. In part three, you will use these to convert pressures from one unit to another. See you there!' },
      ],
    },
  ],
};

export default video;
