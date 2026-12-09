import type { YearMonth } from '@/data/professional-experience/employers';
import { formatMonth, formatTenure } from '@/utils/tenure';

describe('formatMonth', () => {
  it.each([
    ['2023-06', 'June 2023'],
    ['1997-01', 'January 1997'],
    ['2025-12', 'December 2025'],
  ] as [YearMonth, string][])('writes %s as %s', (month, text) => {
    expect(formatMonth(month)).toBe(text);
  });

  it('fails on a month that is not 01 to 12', () => {
    expect(() => formatMonth('2023-13' as YearMonth)).toThrow(
      '"2023-13" is not a month: write it as YYYY-MM',
    );
  });
});

describe('formatTenure', () => {
  it('writes the start and the end', () => {
    expect(formatTenure({ start: '2022-05', end: '2023-04' })).toBe('May 2022 - April 2023');
  });

  it('writes Present for a role with no end', () => {
    expect(formatTenure({ start: '2023-06' })).toBe('June 2023 - Present');
  });
});
