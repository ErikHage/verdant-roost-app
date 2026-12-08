import { activeViewFor, crumbsFor, sections } from '@/utils/navigation';

describe('navigation', () => {
  describe('sections', () => {
    it('lists the pages, then Reading, then Apps', () => {
      expect(sections.map((section) => section.label)).toEqual([undefined, 'Reading', 'Apps']);
      expect(sections.map((section) => section.items.map((item) => item.title))).toEqual([
        ['Home', 'About Me', 'Professional Experience', 'Personal Projects', 'Red White & Brew'],
        ['Log', 'Stats', 'Series'],
        ['Voracious Appetite', 'Vigilant Harvest', 'Tic-Tac-Toe'],
      ]);
    });

    it("links the Apps to the other apps on the site, and the rest to this app's pages", () => {
      const [pages, reading, apps] = sections;

      for (const item of [...pages!.items, ...reading!.items]) {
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
      ['/reading/log', 'reading-log'],
      ['/reading/stats', 'reading-stats'],
      ['/reading/series', 'reading-series'],
    ])('marks the link at %s', (path, value) => {
      expect(activeViewFor(path)).toBe(value);
    });

    it('marks the link a path is under', () => {
      expect(activeViewFor('/about-me/hobbies')).toBe('about-me');
      expect(activeViewFor('/reading/log/2026')).toBe('reading-log');
    });

    it.each(['/no/such/page', '/reading', '/about-meet', '//about-me', '/apps/voracious-appetite'])(
      'marks no link at %s',
      (path) => {
        expect(activeViewFor(path)).toBe('');
      },
    );
  });

  describe('crumbsFor', () => {
    it('gives a page in the unlabelled section its own crumb alone', () => {
      expect(crumbsFor('/about-me', false)).toEqual([{ title: 'About Me' }]);
      expect(crumbsFor('/', false)).toEqual([{ title: 'Home' }]);
    });

    it("puts the section's label, with no link, before a Reading page", () => {
      expect(crumbsFor('/reading/stats', false)).toEqual([
        { title: 'Reading' },
        { title: 'Stats' },
      ]);
    });

    it('links the page crumb from a path under the page', () => {
      expect(crumbsFor('/reading/log/2026', false)).toEqual([
        { title: 'Reading' },
        { title: 'Log', to: '/reading/log' },
      ]);
    });

    it('gives the last crumb alone on a small screen', () => {
      expect(crumbsFor('/reading/series', true)).toEqual([{ title: 'Series' }]);
    });

    it('gives no crumbs for a path under no page', () => {
      expect(crumbsFor('/no/such/page', false)).toEqual([]);
    });
  });
});
