import type { RichText } from '@/data/rich-text';
import { isList, linksIn, plainText } from '@/utils/rich-text';

const text: RichText = [
  ['See ', { text: 'the app', url: 'https://theferalrooster.com/apps/vigilant-harvest' }, '.'],
  { list: [['One'], ['Two, at ', { text: 'hobbies', to: '/about-me#hobbies' }]] },
];

describe('rich text helpers', () => {
  it('tells a list from a paragraph', () => {
    expect(text.map(isList)).toEqual([false, true]);
  });

  it('reads one line per paragraph and one per list item, with link text in place', () => {
    expect(plainText(text)).toEqual(['See the app.', 'One', 'Two, at hobbies']);
  });

  it('finds the links in paragraphs and in lists, in order', () => {
    expect(linksIn(text)).toEqual([
      { text: 'the app', url: 'https://theferalrooster.com/apps/vigilant-harvest' },
      { text: 'hobbies', to: '/about-me#hobbies' },
    ]);
  });
});
