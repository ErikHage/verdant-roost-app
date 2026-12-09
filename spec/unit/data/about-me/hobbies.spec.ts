import { existsSync } from 'node:fs';
import path from 'node:path';
import { hobbies } from '@/data/about-me/hobbies';
import { routes } from '@/router';
import { linksIn, plainText } from '@/utils/rich-text';

// Vitest runs from the project's root
const publicDir = path.resolve('public');

const hobby = (name: string) => hobbies.find((h) => h.name === name);
const textOf = (name: string) => plainText(hobby(name)?.description ?? []).join(' ');
const linksOf = (name: string) => linksIn(hobby(name)?.description ?? []);

describe('hobbies', () => {
  it('lists the 7 hobbies, in the old order', () => {
    expect(hobbies.map((h) => h.name)).toEqual([
      'Home Brewing',
      'Video Games',
      'Cooking',
      'Woodworking',
      'Gardening',
      'Raising Chickens',
      'Reading',
    ]);
  });

  it('shows only photos that exist in public/, each with a caption', () => {
    const images = hobbies.flatMap((h) => h.images);

    expect(images).toHaveLength(23);
    for (const image of images) {
      expect(existsSync(`${publicDir}${image.src}`), image.src).toBe(true);
      expect(image.caption).not.toBe('');
    }
  });

  it('fixes the old typos', () => {
    expect(textOf('Video Games')).toContain("I've played video games ever since");
    expect(textOf('Reading')).toContain("I've been an avid reader");
  });

  it('says the garden is tracked with Vigilant Harvest, linked in a new tab', () => {
    expect(textOf('Gardening')).toMatch(
      /Now that I own my own home, I've built a new garden, and I track what I plant and harvest with Vigilant Harvest, an app I wrote for it\.$/,
    );
    expect(linksOf('Gardening')).toEqual([
      { text: 'Vigilant Harvest', url: 'https://theferalrooster.com/apps/vigilant-harvest' },
    ]);
  });

  it('links Home Brewing to the Red White & Brew page', () => {
    expect(linksOf('Home Brewing')).toEqual([
      { text: 'Red White & Brew Beer Company', to: '/red-white-and-brew' },
    ]);
  });

  it('links the reading pages in the drawer order', () => {
    expect(linksOf('Reading')).toEqual([
      { text: 'My reading log', to: '/reading/log' },
      { text: 'My reading stats', to: '/reading/stats' },
      { text: 'My series log', to: '/reading/series' },
    ]);
  });

  it('links only to pages that exist, and to other sites over https', () => {
    const paths = routes.map((route) => route.path);
    for (const link of hobbies.flatMap((h) => linksIn(h.description))) {
      if ('to' in link) {
        expect(paths).toContain(link.to);
      } else {
        expect(link.url).toMatch(/^https:\/\//);
      }
    }
  });
});
