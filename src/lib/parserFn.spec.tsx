import { parse } from './parserFn.tsx';

describe('parse', () => {
  it('passes examples', () => {
    const result = parse('1 + 2 = 3');
    expect(result.error).toBeNull();
    expect(result.output).toBe(true);
  });

  it('passes examples', () => {
    const result = parse('2 * 3 + 4 = 10');
    expect(result.error).toBeNull();
    expect(result.output).toBe(true);
  });

  it('passes examples', () => {
    const result = parse('2 * (3 + 4) = 10 ');
    expect(result.error).toBeNull();
    expect(result.output).toBe(false);
  });
  it('passes examples', () => {
    const result = parse('6 = 10 / 2 + 1');
    expect(result.error).toBeNull();
    expect(result.output).toBe(true);
  });
  it('passes examples', () => {
    const result = parse('12 + 3 != 4 / 2 + 5');
    expect(result.error).toBeNull();
    expect(result.output).toBe(true);
  });
  it('passes examples', () => {
    const result = parse('2 + 3 * 2 = 10');
    expect(result.error).toBeNull();
    expect(result.output).toBe(false);
  });
  it('passes examples', () => {
    const result = parse('2 * 3 + 4 != 10');
    expect(result.error).toBeNull();
    expect(result.output).toBe(false);
  });

  it('passes examples', () => {
    const result = parse('1 + (2 = 3');

    expect(result.output).toBeNull();
    expect(result.ast).toBeNull();
    expect(result.error).not.toBeNull();
  });

  it('evaluates comparisons', () => {
    expect(parse('2 = 2').output).toBe(true);
    expect(parse('3 != 4').output).toBe(true);
    expect(parse('5 = 4').output).toBe(false);
  });

  it('evaluates addition', () => {
    const result = parse('2 + 3');

    expect(result.error).toBeNull();
    expect(result.output).toBe(5);
    expect(result.ast).toEqual({
      type: 'binary',
      op: '+',
      left: { type: 'num', value: 2 },
      right: { type: 'num', value: 3 },
    });
  });

  it('evaluates subtraction and division', () => {
    expect(parse('10 - 4').output).toBe(6);
    expect(parse('8 / 2').output).toBe(4);
  });

  it('handles parentheses', () => {
    expect(parse('(2 + 3) * 4').output).toBe(20);
  });

  it('trims surrounding whitespace', () => {
    expect(parse('  1 + 1  ').output).toBe(2);
  });

  it('returns an error for empty input', () => {
    const result = parse('');

    expect(result.output).toBeNull();
    expect(result.ast).toBeNull();
    expect(result.error?.message).toBe('Could not parse equation');
  });

  it('returns an error for invalid syntax', () => {
    const result = parse('2 + * 3');

    expect(result.output).toBeNull();
    expect(result.ast).toBeNull();
    expect(result.error).not.toBeNull();
  });
});
