import type { RouteLocationNormalized } from 'vue-router';
import router from '@/router';
import HobbyPage from '@/components/hobbies/HobbyPage.vue';
import ReadingPage from '@/components/hobbies/ReadingPage.vue';
import AboutMePage from '@/components/views/AboutMePage.vue';
import HomePage from '@/components/views/HomePage.vue';
import NotFoundPage from '@/components/views/NotFoundPage.vue';
import PersonalProjectsPage from '@/components/views/PersonalProjectsPage.vue';
import ProfessionalExperiencePage from '@/components/views/ProfessionalExperiencePage.vue';
import RedWhiteAndBrewPage from '@/components/views/RedWhiteAndBrewPage.vue';
import { hobbies } from '@/data/hobbies/hobbies';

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
  ])('shows %s as the %s page', (path, name, component) => {
    const route = router.resolve(path);

    expect(route.name).toBe(name);
    expect(route.matched[0]?.components?.default).toBe(component);
  });

  it.each([
    ['/hobbies/home-brewing', 'hobby-home-brewing', HobbyPage],
    ['/hobbies/raising-chickens', 'hobby-raising-chickens', HobbyPage],
    ['/hobbies/reading', 'hobby-reading', ReadingPage],
  ])('shows %s as the %s page, given its hobby', (path, name, component) => {
    const route = router.resolve(path);

    expect(route.name).toBe(name);
    expect(route.matched[0]?.components?.default).toBe(component);
    expect(route.matched[0]?.props.default).toEqual({
      hobby: hobbies.find((hobby) => `/hobbies/${hobby.slug}` === path),
    });
  });

  it('gives every hobby a page', () => {
    for (const hobby of hobbies) {
      expect(router.resolve(`/hobbies/${hobby.slug}`).name).toBe(`hobby-${hobby.slug}`);
    }
  });

  // The old reading pages are tabs of Reading's page now, which has no path for a tab
  it.each([
    '/no/such/page',
    '/about-me/hobbies',
    '/hobbies',
    '/hobbies/knitting',
    '/hobbies/reading/log',
    '/reading/log',
    '/reading/stats',
    '/reading/series',
  ])('shows the Not Found page at %s', (path) => {
    const route = router.resolve(path);

    expect(route.name).toBe('not-found');
    expect(route.matched[0]?.components?.default).toBe(NotFoundPage);
  });

  describe('scrolling', () => {
    const scrollBehavior = router.options.scrollBehavior!;
    const to = (hash: string) =>
      router.resolve({ path: '/about-me', hash }) as RouteLocationNormalized;
    const from = router.resolve('/') as RouteLocationNormalized;

    it('returns to where the page was on back and forward', () => {
      expect(scrollBehavior(to('#education'), from, { left: 0, top: 640 })).toEqual({
        left: 0,
        top: 640,
      });
    });

    it("scrolls to the section a link's hash names, clear of the toolbar", () => {
      expect(scrollBehavior(to('#education'), from, null)).toEqual({ el: '#education', top: 88 });
    });

    it('starts any other page at the top', () => {
      expect(scrollBehavior(to(''), from, null)).toEqual({ top: 0 });
    });
  });
});
