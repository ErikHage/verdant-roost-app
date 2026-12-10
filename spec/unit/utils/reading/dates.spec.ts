import type { IsoDate } from '@/data/reading/books';
import { daysBetween, daysToRead, formatDate, today } from '@/utils/reading/dates';

describe('formatDate', () => {
  it.each([
    ['2011-11-05', 'Nov 5, 2011'],
    ['2026-01-01', 'Jan 1, 2026'],
    ['2025-12-31', 'Dec 31, 2025'],
  ] as [IsoDate, string][])('writes %s as %s', (date, text) => {
    expect(formatDate(date)).toBe(text);
  });

  it.each(['11/5/11', '2011-13-01', '2011-00-10', '2011-11-00', '2011-11-32', '2011-1-5'])(
    'fails on "%s"',
    (date) => {
      expect(() => formatDate(date as IsoDate)).toThrow(
        `"${date}" is not a date: write it as YYYY-MM-DD`,
      );
    },
  );
});

describe('daysBetween', () => {
  it('counts across a month and a year', () => {
    expect(daysBetween('2025-12-30', '2026-01-02')).toBe(3);
  });

  // The test run is in America/New_York, where these days are 23 and 25 hours long
  it('counts a daylight saving change as one day', () => {
    expect(daysBetween('2026-03-07', '2026-03-09')).toBe(2);
    expect(daysBetween('2026-10-31', '2026-11-02')).toBe(2);
  });

  it('counts a leap day', () => {
    expect(daysBetween('2024-02-28', '2024-03-01')).toBe(2);
  });
});

describe('daysToRead', () => {
  it('counts the start day and the finish day', () => {
    expect(daysToRead({ start: '2011-11-05', finish: '2011-11-26' })).toBe(22);
  });

  it('counts a book finished on its start day as 1', () => {
    expect(daysToRead({ start: '2020-05-01', finish: '2020-05-01' })).toBe(1);
  });

  it('has no count for a book being read', () => {
    expect(daysToRead({ start: '2026-12-01' })).toBeUndefined();
  });
});

describe('today', () => {
  it("writes the visitor's local date", () => {
    expect(today(new Date(2026, 0, 5, 23, 30))).toBe('2026-01-05');
  });

  it('defaults to now', () => {
    expect(today()).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
});
