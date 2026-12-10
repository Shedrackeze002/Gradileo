import type { Explainer } from '@/video/script.ts';

const video: Explainer = {
  id: 'mx-26-4',
  lessonId: 'mx-26-4',
  title: 'Shares and Stocks',
  style: 'paper',
  thumbnail: 'm',
  summary: 'A dividend is a percent of the nominal value of shares, not of the money invested: 6,000 dollars buys 800 shares at 7.50 dollars, with nominal value 4,000 dollars, so a 12% dividend is 480 dollars. Brokerage is added when buying and taken off when selling. Yield is the yearly income as a percent of the price paid. A 5% stock at 125 pays 5 dollars a year on 100 dollars of stock that costs 125 dollars, a yield of 4%.',
  scenes: [
    {
      layout: 'center',
      main: [
        { kind: 'headline', id: 'hook', kicker: 'Shares and stocks', md: 'A 5% dividend, on a share that costs 2.50 dollars.', question: 'Is that a 5% return?' },
        { kind: 'cards', id: 'x', size: 'md', rows: [['nominal value', '·', 'market price']] },
      ],
      lines: [
        { say: 'A company that needs money to grow can sell small parts of itself, called shares.', show: 'hook' },
        { say: 'Each share has a nominal value, say one dollar, and a market price, what people pay for it today, say two dollars fifty.', show: 'x' },
        { say: 'The company announces a five percent dividend. So does a buyer earn five percent on their money?', show: 'hook.question' },
        { say: 'By the end of this video, you will be able to work out dividends, profits and yields on shares and stocks.' },
      ],
    },
    {
      chapter: 'Shares and dividends',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 1, label: 'shares and dividends' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Share and dividend', md: 'A **share** has a fixed **nominal value** and a **market price**. A **dividend** is part of the profit, stated as a percent of the **nominal value**.' },
        { kind: 'text', id: 'q', md: '\\$6,000 is invested in shares with nominal value \\$5 and market price \\$7.50. The dividend is $12\\%$.', size: 'md' },
        { kind: 'math', id: 'm', size: 'md', lines: ['6000 \\div 7.5 = 800 \\text{ shares}', '800 \\times 5 = 4000', '12\\% \\times 4000 = 480'] },
      ],
      lines: [
        { say: 'A share is one of the equal parts of a company. It has a nominal value, fixed when it is issued, and a market price, which is what it sells for today. A dividend is stated as a percent of the nominal value.', show: ['step', 'def'] },
        { say: 'Six thousand dollars is invested in shares with a nominal value of five dollars and a market price of seven dollars and fifty cents. The dividend is twelve percent.', show: 'q' },
        { say: 'The money buys shares at the market price: six thousand divided by seven point five is eight hundred shares.', show: 'm.0', focus: 'm.0' },
        { say: 'Their nominal value is eight hundred times five, which is four thousand dollars.', show: 'm.1', focus: 'm.1' },
        { say: 'So the dividend is twelve percent of four thousand, which is four hundred and eighty dollars.', show: 'm.2', focus: 'm.2' },
        { say: 'Twelve percent of the money invested would be seven hundred and twenty dollars, which is wrong. The percent applies to the nominal value.' },
      ],
    },
    {
      chapter: 'Brokerage and profit',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 2, label: 'brokerage and profit' },
        { kind: 'text', id: 'q', md: '$500$ shares are bought at \\$4 and sold at \\$5, with $1\\%$ brokerage on each deal.', size: 'md' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['\\text{cost} = 500 \\times 4 \\times 1.01 = 2020', '\\text{received} = 500 \\times 5 \\times 0.99 = 2475', '\\text{profit} = 2475 - 2020 = 455'] },
      ],
      lines: [
        { say: 'A broker charges a fee, called brokerage, on each deal. It is added to the cost when buying, and taken off the money received when selling.', show: ['step', 'q'] },
        { say: 'Buying five hundred shares at four dollars costs two thousand dollars, plus one percent, which is two thousand and twenty dollars.', show: 'm.0', focus: 'm.0' },
        { say: 'Selling them at five dollars brings in two thousand five hundred dollars, minus one percent, which is two thousand four hundred and seventy-five dollars.', show: 'm.1', focus: 'm.1' },
        { say: 'So the profit is four hundred and fifty-five dollars.', show: 'm.2', focus: 'm.2' },
      ],
    },
    {
      chapter: 'Yield',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 3, label: 'yield' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Yield', md: 'The yearly income as a percent of the price paid.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['12\\% \\times 5 = 0.60', '\\dfrac{0.60}{13.50} \\times 100\\% \\approx 4.44\\%'] },
      ],
      lines: [
        { say: 'The yield of a share is its yearly dividend as a percent of its market price. It shows the return an investor really gets.', show: ['step', 'def'] },
        { say: 'A share with a nominal value of five dollars pays a dividend of twelve percent, which is sixty cents.', show: 'm.0', focus: 'm.0' },
        { say: 'If the share costs thirteen dollars and fifty cents, the yield is sixty cents out of thirteen fifty, only about four point four four percent.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Stocks',
      layout: 'center',
      main: [{ kind: 'step', id: 'step', n: 4, label: 'stocks' },
        { kind: 'callout', id: 'def', tone: 'definition', title: 'Stock', md: 'Money lent for a fixed rate of interest, traded in units of \\$100. "$5\\%$ at 125" pays \\$5 a year on \\$100 of stock that costs \\$125.' },
        { kind: 'math', id: 'm', size: 'lg', lines: ['5000 \\div 125 = 40 \\text{ units}, \\quad 40 \\times 5 = 200', '\\dfrac{5}{125} = 4\\%, \\quad \\dfrac{4}{90} \\approx 4.44\\%'] },
      ],
      lines: [
        { say: 'Stock is money lent to a government or a company for a fixed rate of interest, traded in units of a hundred dollars. Five percent stock at a hundred and twenty-five pays five dollars a year on each hundred dollars of stock, which costs a hundred and twenty-five dollars.', show: ['step', 'def'] },
        { say: 'Five thousand dollars buys forty units, so the yearly income is forty times five, two hundred dollars.', show: 'm.0', focus: 'm.0' },
        { say: 'The yield of this stock is five over a hundred and twenty-five, four percent. A four percent stock at ninety yields about four point four four percent, so the stock with the lower rate gives the better return.', show: 'm.1', focus: 'm.1' },
      ],
    },
    {
      chapter: 'Your turn',
      layout: 'center',
      main: [
        {
          kind: 'try',
          id: 'q',
          prompt: 'A shareholder owns $800$ shares with a nominal value of \\$2. The dividend is $9\\%$. Find the dividend.',
          choices: ['\\$144', '\\$72', '\\$1,600', '\\$18'],
          answer: 0,
          working: 'Nominal value: $800 \\times 2 = 1600$. Dividend: $9\\% \\times 1600 = 144$.',
        },
      ],
      lines: [
        { say: 'Your turn. A shareholder owns eight hundred shares with a nominal value of two dollars each, and the dividend is nine percent. Find the dividend. Pause the video and try it.', show: 'q', wait: 6 },
        { say: 'The answer is A. The nominal value of the holding is one thousand six hundred dollars, and nine percent of that is a hundred and forty-four dollars. Choice C is the nominal value itself.', show: 'q.answer' },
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
            ['dividend', '→', { text: '% of nominal value', on: true }],
            ['shares', '=', 'money ÷ market price'],
            ['brokerage', '→', 'added to buying', '·', 'taken from selling'],
            ['yield', '=', 'income ÷ price paid'],
          ],
        },
      ],
      lines: [
        { say: 'So, to recap. A dividend is a percent of the nominal value of the shares, not of the money invested.', show: ['step', 'recap.0'] },
        { say: 'The number of shares is the money invested divided by the market price.', show: 'recap.1' },
        { say: 'Brokerage is added to the cost of buying and taken off the money from selling.', show: 'recap.2' },
        { say: 'And the yield is the yearly income as a percent of the price paid, for a share or for stock.', show: 'recap.3' },
      ],
    },
    {
      chapter: 'Back to the dividend',
      layout: 'center',
      main: [
        { kind: 'headline', id: 'end', kicker: 'Back to the dividend', md: 'Five percent of one dollar is five cents.' },
        { kind: 'cards', id: 'ans', size: 'md', rows: [['5% of 1.00', '=', '0.05', '·', '0.05 ÷ 2.50', '=', { text: '2% yield', on: true }]] },
      ],
      lines: [
        { say: 'Now back to the dividend. Five percent is paid on the nominal value of one dollar, so each share earns five cents.', show: ['end', 'ans.0'] },
        { say: 'But the buyer paid two dollars fifty for it, so the yield is five cents over two fifty, which is two percent.' },
        { say: 'That is why the yield, and not the dividend rate, tells an investor what their money really earns. See you in the next lesson!' },
      ],
    },
  ],
};

export default video;
