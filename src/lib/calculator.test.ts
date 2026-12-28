import { describe, expect, it } from 'vitest';
import { calculate, calculateLine, formatAs, formatResult, type CalcContext } from './calculator.ts';

const show = (src: string, ctx: CalcContext = {}) => formatResult(calculate(src, ctx));

describe('calculator', () => {
  it('follows the order of operations', () => {
    expect(show('2+3×4')).toBe('14');
    expect(show('(2+3)×4')).toBe('20');
    expect(show('−2²')).toBe('-4');
    expect(show('2^3^2')).toBe('512');
    expect(show('2^−1')).toBe('0.5');
    expect(show('0.1+0.2')).toBe('0.3');
    expect(show('0.1+0.2−0.3')).toBe('0');
    expect(show('(−8)^(1÷3)')).toBe('-2');
  });

  it('solves the triangle questions in degrees', () => {
    expect(show('tan(35)×40')).toBe('28.00830153');
    expect(show('tan⁻¹(28÷40)')).toBe('34.9920202');
    expect(show('sin(30')).toBe('0.5');
    expect(show('cos⁻¹(0.5)')).toBe('60');
    expect(show('sin(180)')).toBe('0');
    expect(show('50÷sin(40)')).toBe('77.78619134');
  });

  it('switches between degrees, radians and gradians', () => {
    expect(show('sin(π÷2)', { mode: 'rad' })).toBe('1');
    expect(show('sin⁻¹(1)', { mode: 'rad' })).toBe('1.570796327');
    expect(show('sin(100)', { mode: 'grad' })).toBe('1');
  });

  it('has powers, roots, logarithms and hyperbolic functions', () => {
    expect(show('4³')).toBe('64');
    expect(show('∛(27)')).toBe('3');
    expect(show('root(4,81)')).toBe('3');
    expect(show('8⁻¹')).toBe('0.125');
    expect(show('10^(3)')).toBe('1000');
    expect(show('log(1000)+ln(e)')).toBe('4');
    expect(show('logb(2,32)')).toBe('5');
    expect(show('abs(3−10)')).toBe('7');
    expect(show('sinh⁻¹(sinh(2))')).toBe('2');
  });

  it('multiplies when the sign is left out', () => {
    expect(show('2π')).toBe('6.283185307');
    expect(show('3(4+1)')).toBe('15');
    expect(show('2√9')).toBe('6');
    expect(show('5sin(30)')).toBe('2.5');
  });

  it('counts arrangements and summarises lists', () => {
    expect(show('5!')).toBe('120');
    expect(show('10nCr3')).toBe('120');
    expect(show('10nPr3')).toBe('720');
    expect(show('mean(2,4,9)')).toBe('5');
    expect(show('Σ(1,2,3,4)')).toBe('10');
    expect(show('sx(2,4,4,4,5,5,7,9)')).toBe('2.138089935');
    expect(show('σx(2,4,4,4,5,5,7,9)')).toBe('2');
  });

  it('uses the last answer, the memory, percentages and typed powers of ten', () => {
    expect(show('Ans×2', { ans: 21 })).toBe('42');
    expect(show('M+1', { memory: 9 })).toBe('10');
    expect(show('15%×200')).toBe('30');
    expect(show('6.02E23×2')).toBe('1.204×10^24');
    expect(show('1.6E−19')).toBe('1.6×10^-19');
  });

  it('draws random numbers', () => {
    expect(calculate('Ran#', { random: () => 0.5 })).toBe(0.5);
    expect(calculate('RanInt(1,6)', { random: () => 0.999 })).toBe(6);
  });

  it('reads degrees, minutes and seconds', () => {
    expect(show('30°15′36″')).toBe('30.26');
    expect(show('sin(30°)', { mode: 'rad' })).toBe('0.5');
  });

  it('changes between polar and rectangular form', () => {
    expect(calculateLine('Pol(3,4)').pair).toBe('r = 5, θ = 53.13010235');
    expect(calculateLine('Rec(10,60)').pair).toBe('x = 5, y = 8.660254038');
    expect(() => calculate('1+Pol(3,4)')).toThrow();
  });

  it('applies ², ³ and x⁻¹ one after another', () => {
    expect(show('8⁻¹²')).toBe('0.015625');
    expect(show('2³²')).toBe('64');
    expect(show('AnsE3', { ans: 6 })).toBe('6000');
  });

  it('keeps very small numbers that are real', () => {
    expect(calculateLine('Rec(1.6E−19,0)').pair).toBe('x = 1.6×10^-19, y = 0');
    expect(show('sin(1E−13)', { mode: 'rad' })).toBe('1×10^-13');
  });

  it('writes answers as fractions, powers of ten and angles', () => {
    expect(formatAs(0.375, 'frac')).toBe('3/8');
    expect(formatAs(-2 / 3, 'frac')).toBe('-2/3');
    expect(formatAs(Math.PI, 'frac')).toBe('3.141592654');
    expect(formatAs(12345, 'sci')).toBe('1.2345×10^4');
    expect(formatAs(12345, 'eng')).toBe('12.345×10^3');
    expect(formatAs(0.00047, 'eng')).toBe('470×10^-6');
    expect(formatAs(30.26, 'dms')).toBe('30°15′36″');
    expect(formatResult(1e-8)).toBe('1×10^-8');
  });

  it('refuses what has no answer', () => {
    for (const bad of ['1÷0', '1÷(1÷0)', 'tan⁻¹(1÷0)', '√(−4)^0', '1E999', 'tan(90)', '√(−4)', 'log(0)', 'sin⁻¹(2)', '2+', '2)', 'abc', '', 'sin(1,2)', '2 3']) expect(() => calculate(bad)).toThrow();
  });
});
