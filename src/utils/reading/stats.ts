import type { Book, IsoDate } from '@/data/reading/books';
import { describeBook } from '@/utils/reading/books';
import { daysBetween } from '@/utils/reading/dates';

const DAYS_PER_YEAR = 365;

export interface ReadingStat {
  label: string;
  value: string;
}

export interface YearCount {
  year: number;
  count: number;
}

type FinishedBook = Book & { finish: IsoDate };

function finished(books: readonly Book[]): FinishedBook[] {
  return books.filter((book): book is FinishedBook => book.finish !== undefined);
}

/** The book with the latest finish date, not the last in the data. ISO dates compare as text */
function lastFinished(books: readonly Book[]): Book | undefined {
  return finished(books).reduce<FinishedBook | undefined>(
    (latest, book) => (latest === undefined || book.finish > latest.finish ? book : latest),
    undefined,
  );
}

/**
 * Books finished per year, from the first start to today. The current year counts as the part
 * of it that has passed
 */
export function averagePerYear(books: readonly Book[], today: IsoDate): number {
  const first = books.map((book) => book.start).sort()[0];

  if (first === undefined) {
    return 0;
  }
  const years = Math.max(daysBetween(first, today), 1) / DAYS_PER_YEAR;
  return finished(books).length / years;
}

/** The four rows of the stats table */
export function readingStats(books: readonly Book[], today: IsoDate): ReadingStat[] {
  const current = books.filter((book) => book.finish === undefined);
  const last = lastFinished(books);

  return [
    {
      label: 'Currently Reading',
      value: current.length === 0 ? 'None' : current.map(describeBook).join(', '),
    },
    { label: 'Books Read', value: String(finished(books).length) },
    { label: 'Last Finished', value: last === undefined ? 'None' : describeBook(last) },
    { label: 'Books Per Year', value: averagePerYear(books, today).toFixed(2) },
  ];
}

/** Books finished in each year, the newest year first */
export function booksPerYear(books: readonly Book[]): YearCount[] {
  const counts = new Map<number, number>();

  for (const book of finished(books)) {
    const year = Number(book.finish.slice(0, 4));
    counts.set(year, (counts.get(year) ?? 0) + 1);
  }
  return [...counts].map(([year, count]) => ({ year, count })).sort((a, b) => b.year - a.year);
}
