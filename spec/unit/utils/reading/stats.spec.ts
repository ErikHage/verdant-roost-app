import type { Book } from '@/data/reading/books';
import { averagePerYear, booksPerYear, readingStats } from '@/utils/reading/stats';

const log: Book[] = [
  { title: 'One', author: 'A', start: '2020-01-01', finish: '2020-02-01' },
  {
    title: 'Two',
    series: 'S',
    installment: 0,
    author: 'A',
    start: '2020-12-20',
    finish: '2021-01-10',
  },
  // Four is the last finished book in the data, but Three finished later
  {
    title: 'Three',
    series: 'S',
    installment: 2,
    author: 'A',
    start: '2021-05-01',
    finish: '2021-09-01',
  },
  { title: 'Four', author: 'A', start: '2021-03-01', finish: '2021-04-01' },
  { title: 'Five', series: 'T', installment: 1, author: 'B', start: '2021-10-01' },
];

describe('readingStats', () => {
  it('gives the four stats, in the old order', () => {
    expect(readingStats(log, '2022-01-01')).toEqual([
      { label: 'Currently Reading', value: 'Five: T #1' },
      { label: 'Books Read', value: '4' },
      { label: 'Last Finished', value: 'Three: S #2' },
      { label: 'Books Per Year', value: '2.00' },
    ]);
  });

  it('counts a reread again', () => {
    const reread = [...log, { ...log[0]!, start: '2021-10-02', finish: '2021-10-03' } as Book];

    expect(readingStats(reread, '2022-01-01')[1]).toEqual({ label: 'Books Read', value: '5' });
  });

  it('joins two books being read', () => {
    const two = [...log, { title: 'Six', author: 'C', start: '2021-11-01' } as Book];

    expect(readingStats(two, '2022-01-01')[0]?.value).toBe('Five: T #1, Six');
  });

  it('says None when no book is being read', () => {
    expect(readingStats(log.slice(0, 4), '2022-01-01')[0]?.value).toBe('None');
  });

  it('says None when no book is finished', () => {
    expect(readingStats(log.slice(4), '2022-01-01')[2]?.value).toBe('None');
  });
});

describe('averagePerYear', () => {
  it('divides the books finished by the years since the first start', () => {
    // 731 days, from 2020-01-01 to 2022-01-01, are 2.0027 years of 365 days
    expect(averagePerYear(log, '2022-01-01')).toBeCloseTo(4 / (731 / 365));
  });

  it('is 0 with no books', () => {
    expect(averagePerYear([], '2022-01-01')).toBe(0);
  });

  it('does not divide by 0 on the first day', () => {
    expect(averagePerYear(log, '2020-01-01')).toBe(4 * 365);
  });
});

describe('booksPerYear', () => {
  it('counts the books finished in each year, newest year first', () => {
    expect(booksPerYear([log[0]!, log[2]!, log[1]!, log[3]!, log[4]!])).toEqual([
      { year: 2021, count: 3 },
      { year: 2020, count: 1 },
    ]);
  });
});
