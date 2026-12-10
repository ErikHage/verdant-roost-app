import type { Book, IsoDate } from '@/data/reading/books';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MILLIS_PER_DAY = 24 * 60 * 60 * 1000;

function parts(date: IsoDate): [number, number, number] {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  const [year, month, day] = match ? match.slice(1).map(Number) : [];

  if (!year || !month || !day || month > 12 || day > 31) {
    throw new Error(`"${date}" is not a date: write it as YYYY-MM-DD`);
  }
  return [year, month, day];
}

/** The day's number, counted in UTC so that no timezone or daylight saving moves it */
function dayNumber(date: IsoDate): number {
  const [year, month, day] = parts(date);
  return Date.UTC(year, month - 1, day) / MILLIS_PER_DAY;
}

/** '2011-11-05' as 'Nov 5, 2011'. Reads the text only, so the result is the same in every timezone */
export function formatDate(date: IsoDate): string {
  const [year, month, day] = parts(date);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

/** The days from one date to another, not counting the first */
export function daysBetween(from: IsoDate, to: IsoDate): number {
  return dayNumber(to) - dayNumber(from);
}

/**
 * The days a book took, counting its start day and its finish day, so a book finished on the
 * day it was started took 1. A book being read has no count
 */
export function daysToRead(book: Pick<Book, 'start' | 'finish'>): number | undefined {
  return book.finish === undefined ? undefined : daysBetween(book.start, book.finish) + 1;
}

/** The visitor's date today, as 'YYYY-MM-DD' */
export function today(now: Date = new Date()): IsoDate {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}` as IsoDate;
}
