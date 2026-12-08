import { intro } from '@/data/home/intro';
import { routes } from '@/router';

const links = intro.flat().filter((segment) => typeof segment !== 'string');

describe('Home intro', () => {
  it('reads as the old site did, in two paragraphs', () => {
    const text = intro.map((paragraph) =>
      paragraph.map((segment) => (typeof segment === 'string' ? segment : segment.text)).join(''),
    );

    expect(text).toEqual([
      'Hi, my name is Erik Hage. Welcome to my personal website.',
      'Check out some of my hobbies. I like to cook, garden, write code, build stuff, and play ' +
        "games. Or maybe take a look at some personal projects I'm working on, like this one:",
    ]);
  });

  it("links to the hobbies and the projects through the router, at this site's pages", () => {
    expect(links).toEqual([
      { text: 'hobbies', to: '/about-me#hobbies' },
      { text: 'personal projects', to: '/personal-projects' },
    ]);
    const paths = routes.map((route) => route.path);
    for (const link of links) {
      expect(paths).toContain('to' in link ? link.to.split('#')[0] : undefined);
    }
  });
});
