import { flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import HomePage from '@/components/views/HomePage.vue';
import { projects } from '@/data/personal-projects/projects';
import { routes } from '@/router';
import { mountWithPlugins } from '../../../helpers/mount';

async function mountHome() {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push('/');
  const wrapper = mountWithPlugins(HomePage, { global: { plugins: [router] } });
  await flushPromises();
  return wrapper;
}

describe('HomePage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('shows the heading, the photo beside the welcome', async () => {
    const wrapper = await mountHome();
    const sidebar = wrapper.findComponent({ name: 'FrSidebar' });
    const image = sidebar.findComponent({ name: 'FrImage' });

    expect(wrapper.get('h1').text()).toBe('Personal Website of Erik B. Hage');
    expect(sidebar.props()).toMatchObject({ asideWidth: 300, side: 'start' });
    expect(sidebar.get('.fr-sidebar__aside').findComponent({ name: 'FrImage' }).exists()).toBe(
      true,
    );
    expect(image.props()).toMatchObject({
      src: '/images/erik.jpg',
      alt: 'Photo of Erik',
      width: '300',
    });
    expect(wrapper.findAll('p')[0]?.text()).toBe(
      'Hi, my name is Erik Hage. Welcome to my personal website.',
    );
    expect(wrapper.findAll('p a').map((link) => [link.text(), link.attributes('href')])).toEqual(
      expect.arrayContaining([
        ['hobbies', '/about-me#hobbies'],
        ['personal projects', '/personal-projects'],
      ]),
    );
  });

  it('shows the project the random number picks', async () => {
    vi.spyOn(Math, 'random').mockReturnValue(0);
    const wrapper = await mountHome();

    expect(wrapper.get('h2').text()).toBe(projects.find((project) => !project.retired)?.name);
  });

  it('picks again each time the page mounts', async () => {
    vi.spyOn(Math, 'random').mockReturnValueOnce(0).mockReturnValueOnce(0.99);

    const first = (await mountHome()).get('h2').text();
    const second = (await mountHome()).get('h2').text();

    expect(first).toBe('Feral Authentication');
    expect(second).toBe('Voracious Appetite');
  });
});
