import type { Book } from '@/data/reading/books';

export interface Series {
  name: string;
  /** Oldest start first, so rereads show in the order read */
  books: Book[];
}

/** The books in a series, grouped by series name, A–Z with case ignored. A leading "The" counts */
export function seriesOf(books: readonly Book[]): Series[] {
  const groups = new Map<string, Book[]>();

  for (const book of books) {
    if (book.series !== undefined) {
      groups.set(book.series, [...(groups.get(book.series) ?? []), book]);
    }
  }
  return [...groups]
    .map(([name, group]) => ({
      name,
      books: [...group].sort((a, b) => a.start.localeCompare(b.start)),
    }))
    .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
}
