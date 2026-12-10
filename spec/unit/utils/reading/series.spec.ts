import type { Book } from '@/data/reading/books';
import { seriesOf } from '@/utils/reading/series';

const book = (title: string, series: string | undefined, start: Book['start']): Book => ({
  title,
  author: 'A',
  series,
  start,
});

describe('seriesOf', () => {
  it('groups the books by series, A–Z with case ignored and "The" counted', () => {
    const series = seriesOf([
      book('a', 'The Witcher', '2020-01-01'),
      book('b', 'skyward', '2020-01-02'),
      book('c', 'Dune', '2020-01-03'),
      book('d', 'The Witcher', '2020-01-04'),
    ]);

    expect(series.map((s) => [s.name, s.books.map((b) => b.title)])).toEqual([
      ['Dune', ['c']],
      ['skyward', ['b']],
      ['The Witcher', ['a', 'd']],
    ]);
  });

  it('orders the books of a series by start date, not by the data', () => {
    const [series] = seriesOf([
      book('second', 'Skyward', '2022-05-01'),
      book('first', 'Skyward', '2021-01-01'),
    ]);

    expect(series?.books.map((b) => b.title)).toEqual(['first', 'second']);
  });

  it('leaves out a book with no series', () => {
    expect(seriesOf([book('alone', undefined, '2020-01-01')])).toEqual([]);
  });
});
