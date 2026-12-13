import { intro } from '@/data/home/intro';
import { routes } from '@/router';
import { linksIn, plainText } from '@/utils/rich-text';

const links = linksIn(intro);

describe('Home intro', () => {
  it('reads in two paragraphs', () => {
    expect(plainText(intro)).toEqual([
      'Hi, my name is Erik Hage. Welcome to my personal website.',
      'I like to cook, garden, write code, build stuff, and play games. Or maybe take a look at ' +
        "some personal projects I'm working on, like this one:",
    ]);
  });

  it("links four hobbies' pages and the projects through the router, at this site's pages", () => {
    expect(links).toEqual([
      { text: 'cook', to: '/hobbies/cooking' },
      { text: 'garden', to: '/hobbies/gardening' },
      { text: 'build stuff', to: '/hobbies/woodworking' },
      { text: 'play games', to: '/hobbies/video-games' },
      { text: 'personal projects', to: '/personal-projects' },
    ]);
    const paths = routes.map((route) => route.path);
    for (const link of links) {
      expect(paths).toContain('to' in link ? link.to : undefined);
    }
  });
});
