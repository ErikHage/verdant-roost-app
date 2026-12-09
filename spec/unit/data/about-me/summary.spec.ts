import { summary } from '@/data/about-me/summary';
import { plainText } from '@/utils/rich-text';

describe('About Me summary', () => {
  it('reads as the old site did, in one paragraph', () => {
    expect(plainText(summary)).toEqual([
      "I'm an independent self-starter with expertise in Java, NodeJS, Golang, and Dart who has " +
        'a proven track record of completing high priority projects accurately and efficiently. ' +
        'I am adept at time management and experienced with large scale projects in a global ' +
        "agile team environment. I'm always looking for new ways in which to expand and enhance " +
        'my skill set and to have the opportunity to work on new and challenging projects.',
    ]);
  });
});
