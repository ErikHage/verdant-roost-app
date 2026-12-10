import type { Book, IsoDate } from '@/data/reading/books';
import { daysToRead, formatDate } from '@/utils/reading/dates';

/** One row of a reading table. Start and Finish stay ISO text, so they sort by date */
export interface BookRow {
  /** The book's place in the data, since a reread has the same title */
  id: number;
  title: string;
  installment?: number;
  author: string;
  start: IsoDate;
  finish?: IsoDate;
  days?: number;
}

/** The books as table rows, in the data's order */
export function bookRows(books: readonly Book[]): BookRow[] {
  return books.map((book, id) => ({
    id,
    title: book.title,
    installment: book.installment,
    author: book.author,
    start: book.start,
    finish: book.finish,
    days: daysToRead(book),
  }));
}

/** An optional date as text, or nothing */
export function formatOptionalDate(date: IsoDate | undefined): string {
  return date === undefined ? '' : formatDate(date);
}

/** 'Title: Series #n'. A book with no series is its title, and #0 is kept */
export function describeBook(book: Pick<Book, 'title' | 'series' | 'installment'>): string {
  const series = book.series === undefined ? '' : `: ${book.series}`;
  const installment = book.installment === undefined ? '' : ` #${book.installment}`;
  return `${book.title}${series}${installment}`;
}
