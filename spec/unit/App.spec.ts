import { flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import App from '@/App.vue';
import { routes } from '@/router';
import { mountWithPlugins } from '../helpers/mount';

// The app as main.ts makes it, over the real pages, at the path given
async function mountApp(path = '/') {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push(path);
  const wrapper = mountWithPlugins(App, {
    global: { plugins: [router] },
    attachTo: document.body,
  });
  await flushPromises();
  return { wrapper, router };
}

const drawerLinks = (wrapper: Awaited<ReturnType<typeof mountApp>>['wrapper']) =>
  wrapper.findAll('nav#app-nav .fr-app-navigation-drawer__item');

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('runs in FrAppShell, which reads Feral over Erik Hage', async () => {
    const { wrapper } = await mountApp();
    const shell = wrapper.findComponent({ name: 'FrAppShell' });

    expect(shell.props()).toMatchObject({
      title: 'Feral',
      subtitle: 'Erik Hage',
      storagePrefix: 'verdant-roost',
    });
    expect(wrapper.find('nav#app-nav .fr-app-navigation-drawer__title').text()).toBe('Feral');
    expect(wrapper.find('nav#app-nav .fr-app-navigation-drawer__subtitle').text()).toBe(
      'Erik Hage',
    );
  });

  it("lists the site's pages and apps in the drawer", async () => {
    const { wrapper } = await mountApp();

    expect(drawerLinks(wrapper).map((link) => link.attributes('aria-label'))).toEqual([
      'Home',
      'About Me',
      'Professional Experience',
      'Personal Projects',
      'Red White & Brew',
      'Home Brewing',
      'Video Games',
      'Cooking',
      'Woodworking',
      'Gardening',
      'Raising Chickens',
      'Reading',
      'Voracious Appetite',
      'Vigilant Harvest',
      'Tic-Tac-Toe',
    ]);
  });

  it('opens only the other apps in a new tab', async () => {
    const { wrapper } = await mountApp();
    const inNewTab = drawerLinks(wrapper)
      .filter((link) => link.attributes('target') === '_blank')
      .map((link) => [link.attributes('aria-label'), link.attributes('href')]);

    expect(inNewTab).toEqual([
      ['Voracious Appetite', 'https://theferalrooster.com/apps/voracious-appetite'],
      ['Vigilant Harvest', 'https://theferalrooster.com/apps/vigilant-harvest'],
      ['Tic-Tac-Toe', 'https://theferalrooster.com/apps/tic-tac-toe'],
    ]);
  });

  it.each([
    ['GitHub', 'https://github.com/ErikHage'],
    ['LinkedIn', 'https://www.linkedin.com/in/erik-hage-9553a642/'],
  ])('links to %s from the toolbar, in a new tab', async (label, href) => {
    const { wrapper } = await mountApp();
    const link = wrapper.find(`header a[href="${href}"]`);

    expect(link.attributes('aria-label')).toBe(label);
    expect(link.attributes('target')).toBe('_blank');
    expect(link.attributes('rel')).toBe('noopener noreferrer');
  });

  it('shows the copyright for this year in the footer', async () => {
    const { wrapper } = await mountApp();

    expect(wrapper.find('#app-footer').text()).toBe(
      `© ${new Date().getFullYear()} TheFeralRooster`,
    );
  });

  // Each page: its heading, the window's title, its drawer link and its crumbs
  it.each([
    ['/', 'Personal Website of Erik B. Hage', 'Home', 'home', ['Home']],
    ['/about-me', 'About Me', 'About Me', 'about-me', ['About Me']],
    [
      '/professional-experience',
      'Professional Experience',
      'Professional Experience',
      'professional-experience',
      ['Professional Experience'],
    ],
    [
      '/personal-projects',
      'Personal Projects',
      'Personal Projects',
      'personal-projects',
      ['Personal Projects'],
    ],
    [
      '/red-white-and-brew',
      'Red White & Brew',
      'Red White & Brew',
      'red-white-and-brew',
      ['Red White & Brew'],
    ],
    [
      '/hobbies/raising-chickens',
      'Raising Chickens',
      'Raising Chickens',
      'hobby-raising-chickens',
      ['Hobbies', 'Raising Chickens'],
    ],
    ['/hobbies/reading', 'Reading', 'Reading', 'hobby-reading', ['Hobbies', 'Reading']],
  ])('shows %s', async (path, heading, windowName, linkValue, crumbs) => {
    const { wrapper } = await mountApp(path);

    expect(wrapper.find('main h1').text()).toBe(heading);
    expect(document.title).toBe(`${windowName} - Erik Hage`);
    expect(
      wrapper.findAll('nav#app-nav [aria-current="page"]').map((link) => link.attributes('id')),
    ).toEqual([`nav-${linkValue}`]);
    expect(wrapper.findAll('header .fr-breadcrumbs__item').map((item) => item.text())).toEqual(
      crumbs,
    );
  });

  it('names the window after the page it moves to', async () => {
    const { wrapper, router } = await mountApp('/about-me');

    await router.push('/hobbies/cooking');
    await flushPromises();

    expect(wrapper.find('main h1').text()).toBe('Cooking');
    expect(document.title).toBe('Cooking - Erik Hage');
  });

  // A path under a page's link, such as /about-me/xyz, is Not Found too, since no route has children
  it.each(['/no/such/page', '/about-me/xyz', '/hobbies', '/hobbies/reading/log', '/reading/log'])(
    'shows Not Found at %s, with no drawer link or crumb marked',
    async (path) => {
      const { wrapper } = await mountApp(path);

      expect(wrapper.find('main h1').text()).toBe('Page Not Found');
      expect(document.title).toBe('Page Not Found - Erik Hage');
      expect(wrapper.find('nav#app-nav [aria-current="page"]').exists()).toBe(false);
      expect(wrapper.findAll('header .fr-breadcrumbs__item')).toHaveLength(0);
    },
  );
});
