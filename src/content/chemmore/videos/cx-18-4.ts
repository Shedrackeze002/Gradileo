import type { Explainer } from '@/video/script.ts';
import { reaction } from '../../chem10/videos/lib/c10-equations.ts';
import { magnetSand } from '../../chem10/videos/lib/c10-particles.ts';

const video: Explainer = {
  id: 'cx-18-4',
  lessonId: 'cx-18-4',
  title: 'Mining, Ores and Cement',
  style: 'paper',
  thumbnail: 'ms',
  summary:
    'An ore is a rock with enough metal to be worth extracting: gold occurs native, while aluminium and manganese occur as oxides. Ores are mined in open pits or underground, then crushed and concentrated to remove waste rock. Gold is dissolved by cyanide, and illegal mining with mercury pollutes rivers and land, which reclamation repairs. Cement is made by heating limestone and clay in a rotary kiln to clinker, which is ground with gypsum, and it sets by hydration.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Mining and cement', md: 'Gold, bauxite, manganese, limestone.', question: 'How do ores become products?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['ore', '→', 'mine', '→', 'process', '→', 'product']] },
      ],
      lines: [
        { say: 'Gold, bauxite and manganese have been mined for generations.', show: 'hook' },
        { say: 'Limestone is quarried across West Africa to make cement.', show: 'x' },
        { say: 'How are ores mined and processed, and what does mining cost the land?', show: 'hook.question' },
        { say: 'By the end of this lesson, you will describe mining, its effects, and how cement is made and sets.' },
      ],
    },
    {
      chapter: 'Ores and mining',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'ores and mining' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Ore', md: 'A rock that contains enough of a metal or its compound to be **worth extracting**.' },
        { kind: 'bullets', id: 'b', items: ['Unreactive gold occurs **native**; aluminium and manganese occur as **oxides**.', '**Open-pit** mining is cheap but scars large areas.', '**Underground** mining reaches deep ores through shafts and tunnels.'] },
      ],
      lines: [
        { say: 'An ore is a rock with enough of a metal or its compound to be worth extracting. Unreactive gold is found native, as the metal itself, while reactive metals such as aluminium and manganese are found as oxides.', show: ['step', 'def', 'b.0'] },
        { say: 'Ores near the surface are dug from open pits, which is cheap but scars large areas. Deeper ores are reached underground, through shafts and tunnels.', show: ['b.1', 'b.2'] },
      ],
    },
    {
      chapter: 'Concentrating the ore',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'concentrating the ore' }, magnetSand('ms', 380)],
      lines: [
        { say: 'After mining, the ore is crushed and concentrated, to remove the waste rock, called gangue, so less energy is needed later. Washing and froth flotation do this, and for an iron ore, so does a magnet.', show: ['step', 'ms'] },
        { say: 'Here the magnet pulls the iron mineral out, and the sand is left behind.', play: 'ms.go' },
      ],
    },
    {
      chapter: 'Processing the ores',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'processing the ores' },
        { kind: 'table', id: 't', head: ['Ore', 'Main mineral', 'Processing'], rows: [['Gold ore', 'native gold', 'cyanide leaching'], ['Bauxite', 'aluminium oxide', 'alumina, then electrolysis'], ['Haematite', 'iron(III) oxide', 'blast furnace'], ['Manganese ore', 'manganese(IV) oxide', 'hard steels, dry cells']] },
        { kind: 'math', id: 'm', size: 'md', lines: ['\\text{gold dissolves as } \\ce{[Au(CN)2]-}'] },
      ],
      lines: [
        { say: 'Bauxite becomes alumina for electrolysis, haematite goes to the blast furnace, and manganese makes hard, tough steels for rails and rock crushers.', show: ['step', 't.1', 't.2', 't.3'] },
        { say: 'Gold is dissolved from crushed ore by cyanide solution, as a complex ion, and then recovered with zinc or activated carbon.', show: ['t.0', 'm'], focus: 'm' },
      ],
    },
    {
      chapter: 'Mining and the environment',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'mining and the environment' },
        { kind: 'callout', id: 'w', tone: 'mistake', title: 'Galamsey', md: 'Illegal small-scale gold mining often uses **mercury**, which is burned off as poisonous vapour, and its digging silts the rivers.' },
        { kind: 'callout', id: 'r', tone: 'key', title: 'Land reclamation', md: 'Filling in the pits, replacing the topsoil and replanting the land.' },
      ],
      lines: [
        { say: 'Mining clears forest and farmland, and its waste can pollute rivers. Illegal gold mining, known in Ghana as galamsey, collects gold with mercury and burns the mercury off as a poisonous vapour, while the digging silts the rivers.', show: ['step', 'w'] },
        { say: 'Land reclamation repairs the damage: the pits are filled in, the topsoil is put back, and the land is replanted.', show: 'r' },
      ],
    },
    {
      chapter: 'Making cement',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 5, label: 'making cement' },
        reaction('k', { from: [{ t: 'CaCO3' }], to: [{ t: 'CaO' }, { t: 'CO2' }], height: 260 }),
        { kind: 'bullets', id: 'b', items: ['Limestone and clay heated in a **rotary kiln** at about 1400 °C.', 'CaO reacts with the clay to form **clinker**, ground with a little **gypsum**.', 'Cement **sets by hydration**, even under water.'] },
      ],
      lines: [
        { say: 'Limestone and clay are crushed, mixed and heated in a rotary kiln at about fourteen hundred degrees. The limestone breaks down to calcium oxide and carbon dioxide.', caption: 'Limestone and clay are crushed, mixed and heated in a rotary kiln at about 1400 °C. The limestone breaks down to calcium oxide and carbon dioxide.', show: ['step', 'k', 'b.0'], play: 'k.go' },
        { say: 'The calcium oxide reacts with the silica and alumina in the clay, making clinker, which is ground with a little gypsum to slow the setting.', show: 'b.1' },
        { say: 'Cement sets by reacting with water, forming interlocking crystals, so it even sets under water. Mortar is cement, sand and water, and concrete adds gravel. A cement works gives off dust and a great deal of carbon dioxide.', show: 'b.2' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'What mass of carbon dioxide is released when 25 tonnes of limestone is fully decomposed? ($\\ce{CaCO3}$ = 100, $\\ce{CO2}$ = 44)',
          choices: ['11.0 tonnes', '44.0 tonnes', '14.0 tonnes', '5.68 tonnes'],
          answer: 0,
          working: '100 tonnes gives 44 tonnes, so $25 \\times 44 \\div 100 = 11.0$ tonnes.',
        },
      ],
      lines: [
        { say: 'Your turn. What mass of carbon dioxide is released when twenty-five tonnes of limestone is fully decomposed? Pause the video and try it.', caption: 'Your turn. What mass of carbon dioxide is released when 25 tonnes of limestone is fully decomposed? Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. One hundred tonnes of calcium carbonate gives forty-four tonnes of carbon dioxide, so twenty-five tonnes gives a quarter of that, eleven tonnes.', caption: 'The answer is A. 100 tonnes of calcium carbonate gives 44 tonnes of carbon dioxide, so 25 tonnes gives a quarter of that, 11.0 tonnes.', show: 'q.answer' },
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
            ['ore', '=', 'worth extracting', '·', 'gold native'],
            ['open pit', '·', 'underground', '→', 'crush', '→', 'concentrate'],
            ['cyanide', '→', 'gold', '·', 'mercury, silt', '→', 'harm'],
            ['limestone + clay', '→', 'kiln', '→', { text: 'sets by hydration', on: true }],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. An ore is worth extracting. Gold occurs native, and aluminium and manganese as oxides.', show: ['step', 'recap.0'] },
        { say: 'Ores are mined in open pits or underground, then crushed and concentrated.', show: 'recap.1' },
        { say: 'Gold is dissolved by cyanide, and galamsey’s mercury and silt harm rivers and land.', show: 'recap.2' },
        { say: 'And cement is made from limestone and clay in a rotary kiln, ground with gypsum, and it sets by hydration.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the cement',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the cement', md: 'From rock to building.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['kiln', '+', 'gypsum', '→', { text: 'cement', on: true }]] },
      ],
      lines: [
        { say: 'Now back to cement. Limestone and clay are roasted in a rotary kiln, then ground with a little gypsum.', show: ['end', 'ans.0'] },
        { say: 'Mixed with water, it reacts and hardens, which is why cement sets even under water.' },
      ],
    },
  ],
};

export default video;
