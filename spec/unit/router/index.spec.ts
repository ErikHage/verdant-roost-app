import type { RouteLocationNormalized } from 'vue-router';
import router from '@/router';
import AboutMePage from '@/components/views/AboutMePage.vue';
import HomePage from '@/components/views/HomePage.vue';
import NotFoundPage from '@/components/views/NotFoundPage.vue';
import PersonalProjectsPage from '@/components/views/PersonalProjectsPage.vue';
import ProfessionalExperiencePage from '@/components/views/ProfessionalExperiencePage.vue';
import ReadingLogPage from '@/components/views/ReadingLogPage.vue';
import ReadingSeriesPage from '@/components/views/ReadingSeriesPage.vue';
import ReadingStatsPage from '@/components/views/ReadingStatsPage.vue';
import RedWhiteAndBrewPage from '@/components/views/RedWhiteAndBrewPage.vue';

describe('router', () => {
  it("serves the pages at the domain's root", () => {
    expect(router.resolve('/about-me').href).toBe('/about-me');
  });

  // The old site's paths, so its links and sitemap still work
  it.each([
    ['/', 'home', HomePage],
    ['/about-me', 'about-me', AboutMePage],
    ['/professional-experience', 'professional-experience', ProfessionalExperiencePage],
    ['/personal-projects', 'personal-projects', PersonalProjectsPage],
    ['/red-white-and-brew', 'red-white-and-brew', RedWhiteAndBrewPage],
    ['/reading/log', 'reading-log', ReadingLogPage],
    ['/reading/stats', 'reading-stats', ReadingStatsPage],
    ['/reading/series', 'reading-series', ReadingSeriesPage],
  ])('shows %s as the %s page', (path, name, component) => {
    const route = router.resolve(path);

    expect(route.name).toBe(name);
    expect(route.matched[0]?.components?.default).toBe(component);
  });

  it.each(['/no/such/page', '/reading', '/about-me/hobbies'])(
    'shows the Not Found page at %s',
    (path) => {
      const route = router.resolve(path);

      expect(route.name).toBe('not-found');
      expect(route.matched[0]?.components?.default).toBe(NotFoundPage);
    },
  );

  describe('scrolling', () => {
    const scrollBehavior = router.options.scrollBehavior!;
    const to = (hash: string) =>
      router.resolve({ path: '/about-me', hash }) as RouteLocationNormalized;
    const from = router.resolve('/') as RouteLocationNormalized;

    it('returns to where the page was on back and forward', () => {
      expect(scrollBehavior(to('#hobbies'), from, { left: 0, top: 640 })).toEqual({
        left: 0,
        top: 640,
      });
    });

    it("scrolls to the section a link's hash names, clear of the toolbar", () => {
      expect(scrollBehavior(to('#hobbies'), from, null)).toEqual({ el: '#hobbies', top: 88 });
    });

    it('starts any other page at the top', () => {
      expect(scrollBehavior(to(''), from, null)).toEqual({ top: 0 });
    });
  });
});
