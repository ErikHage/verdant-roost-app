import { bookRows, describeBook, formatOptionalDate } from '@/utils/reading/books';

describe('bookRows', () => {
  it('numbers the rows in order and adds the days', () => {
    expect(
      bookRows([
        {
          title: 'Imperium',
          series: 'Cicero',
          installment: 1,
          author: 'Robert Harris',
          start: '2011-11-26',
          finish: '2011-12-07',
        },
        { title: 'A Wizard of Earthsea', author: 'Ursula K. Le Guin', start: '2026-12-01' },
      ]),
    ).toEqual([
      {
        id: 0,
        title: 'Imperium',
        installment: 1,
        author: 'Robert Harris',
        start: '2011-11-26',
        finish: '2011-12-07',
        days: 12,
      },
      {
        id: 1,
        title: 'A Wizard of Earthsea',
        installment: undefined,
        author: 'Ursula K. Le Guin',
        start: '2026-12-01',
        finish: undefined,
        days: undefined,
      },
    ]);
  });
});

describe('formatOptionalDate', () => {
  it('writes a date, or nothing', () => {
    expect(formatOptionalDate('2011-11-26')).toBe('Nov 26, 2011');
    expect(formatOptionalDate(undefined)).toBe('');
  });
});

describe('describeBook', () => {
  it.each([
    [{ title: 'Imperium', series: 'Cicero', installment: 1 }, 'Imperium: Cicero #1'],
    [
      { title: 'New Spring', series: 'The Wheel of Time', installment: 0 },
      'New Spring: The Wheel of Time #0',
    ],
    [
      { title: 'Edgedancer', series: 'The Stormlight Archive', installment: 2.5 },
      'Edgedancer: The Stormlight Archive #2.5',
    ],
    [{ title: 'The Emperor’s Soul', series: 'Elantris' }, 'The Emperor’s Soul: Elantris'],
    [{ title: 'Dracula' }, 'Dracula'],
  ])('writes %o as "%s"', (book, text) => {
    expect(describeBook(book)).toBe(text);
  });
});
