import { activeViewFor, crumbsFor, sections } from '@/utils/navigation';

describe('navigation', () => {
  describe('sections', () => {
    it('lists the pages, then Hobbies, then Apps', () => {
      expect(sections.map((section) => section.label)).toEqual([undefined, 'Hobbies', 'Apps']);
      expect(sections.map((section) => section.items.map((item) => item.title))).toEqual([
        ['Home', 'About Me', 'Professional Experience', 'Personal Projects', 'Red White & Brew'],
        [
          'Home Brewing',
          'Video Games',
          'Cooking',
          'Woodworking',
          'Gardening',
          'Raising Chickens',
          'Reading',
        ],
        ['Voracious Appetite', 'Vigilant Harvest', 'Tic-Tac-Toe'],
      ]);
    });

    it("links each hobby to its page, named for its route, with the hobby's icon", () => {
      expect(sections[1]!.items[0]).toEqual({
        value: 'hobby-home-brewing',
        title: 'Home Brewing',
        icon: 'mdi-beer',
        to: '/hobbies/home-brewing',
      });
    });

    it("links the Apps to the other apps on the site, and the rest to this app's pages", () => {
      const [pages, hobbies, apps] = sections;

      for (const item of [...pages!.items, ...hobbies!.items]) {
        expect(item.to).toMatch(/^\//);
        expect(item.href).toBeUndefined();
      }
      for (const item of apps!.items) {
        expect(item.href).toMatch(/^https:\/\/theferalrooster\.com\/apps\//);
        expect(item.to).toBeUndefined();
      }
    });
  });

  describe('activeViewFor', () => {
    it.each([
      ['/', 'home'],
      ['/about-me', 'about-me'],
      ['/professional-experience', 'professional-experience'],
      ['/personal-projects', 'personal-projects'],
      ['/red-white-and-brew', 'red-white-and-brew'],
      ['/hobbies/home-brewing', 'hobby-home-brewing'],
      ['/hobbies/reading', 'hobby-reading'],
    ])('marks the link at %s', (path, value) => {
      expect(activeViewFor(path)).toBe(value);
    });

    it('marks the link a path is under', () => {
      expect(activeViewFor('/about-me/hobbies')).toBe('about-me');
      expect(activeViewFor('/hobbies/reading/log')).toBe('hobby-reading');
    });

    it.each([
      '/no/such/page',
      '/hobbies',
      '/reading/log',
      '/about-meet',
      '//about-me',
      '/apps/voracious-appetite',
    ])('marks no link at %s', (path) => {
      expect(activeViewFor(path)).toBe('');
    });
  });

  describe('crumbsFor', () => {
    it('gives a page in the unlabelled section its own crumb alone', () => {
      expect(crumbsFor('/about-me', false)).toEqual([{ title: 'About Me' }]);
      expect(crumbsFor('/', false)).toEqual([{ title: 'Home' }]);
    });

    it("puts the section's label, with no link, before a hobby's page", () => {
      expect(crumbsFor('/hobbies/reading', false)).toEqual([
        { title: 'Hobbies' },
        { title: 'Reading' },
      ]);
    });

    it('links the page crumb from a path under the page', () => {
      expect(crumbsFor('/hobbies/reading/log', false)).toEqual([
        { title: 'Hobbies' },
        { title: 'Reading', to: '/hobbies/reading' },
      ]);
    });

    it('gives the last crumb alone on a small screen', () => {
      expect(crumbsFor('/hobbies/cooking', true)).toEqual([{ title: 'Cooking' }]);
    });

    it('gives no crumbs for a path under no page', () => {
      expect(crumbsFor('/no/such/page', false)).toEqual([]);
    });
  });
});
