import { books } from '@/data/reading/books';
import { formatDate } from '@/utils/reading/dates';
import { booksPerYear, readingStats } from '@/utils/reading/stats';

describe('reading log', () => {
  it('holds the 332 books of the old site, from the first in November 2011', () => {
    expect(books).toHaveLength(332);
    expect(books[0]).toMatchObject({ title: 'Storm of Swords', start: '2011-11-05' });
  });

  it('writes every date as a real YYYY-MM-DD date', () => {
    for (const book of books) {
      for (const date of [book.start, book.finish]) {
        if (date !== undefined) {
          expect(() => formatDate(date), `${book.title}: ${date}`).not.toThrow();
        }
      }
    }
  });

  it('finishes no book before it was started', () => {
    for (const book of books) {
      if (book.finish !== undefined) {
        expect(book.finish >= book.start, book.title).toBe(true);
      }
    }
  });

  it('has one book being read now', () => {
    expect(books.filter((book) => book.finish === undefined).map((book) => book.title)).toEqual([
      'A Wizard of Earthsea',
    ]);
  });

  it('has no spaces around its text', () => {
    for (const book of books) {
      for (const text of [book.title, book.author, book.series ?? '']) {
        expect(text, book.title).toBe(text.trim());
      }
    }
  });

  it('gives a number only to a book in a series', () => {
    for (const book of books) {
      if (book.installment !== undefined) {
        expect(book.series, book.title).toBeDefined();
      }
    }
  });

  it('spells the names that were wrong on the old site', () => {
    const series = new Set(books.map((book) => book.series));
    const authors = new Set(books.map((book) => book.author));

    expect(series).toContain('Belgariad');
    expect(series).toContain('Riyria Revelations');
    expect(series).not.toContain('Belgaraid');
    expect(series).not.toContain('Ryiria Revelations');
    expect(books.map((book) => book.title)).toContain('Refugee');
    expect(authors).toContain('Gene Wolfe');
    expect(authors).toContain('Philip José Farmer');
    expect(authors).not.toContain('Gene Wolf');
    expect(authors).not.toContain('Phillip Jose Farmer');
  });
});

describe('reading log stats', () => {
  it("gives the old site's count per year, newest first", () => {
    expect(booksPerYear(books).map(({ year, count }) => `${year}:${count}`)).toEqual(
      '2026:18 2025:13 2024:15 2023:26 2022:20 2021:21 2020:11 2019:19 2018:35 2017:27 2016:21 2015:25 2014:28 2013:26 2012:21 2011:5'.split(
        ' ',
      ),
    );
  });

  it('gives the latest finish as Last Finished, and 331 books read', () => {
    expect(readingStats(books, '2026-12-09').slice(0, 3)).toEqual([
      { label: 'Currently Reading', value: 'A Wizard of Earthsea: The Earthsea Cycle #1' },
      { label: 'Books Read', value: '331' },
      { label: 'Last Finished', value: 'The Fires of December: Cosmere' },
    ]);
  });
});
