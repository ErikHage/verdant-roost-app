import { flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import { hobbies } from '@/data/hobbies/hobbies';
import { routes } from '@/router';
import { mountWithPlugins } from '../../../helpers/mount';

async function mountHobby(slug: string) {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push(`/hobbies/${slug}`);
  const route = router.currentRoute.value.matched[0]!;
  const wrapper = mountWithPlugins(route.components!.default, {
    props: route.props.default as Record<string, unknown>,
    global: { plugins: [router] },
  });
  await flushPromises();
  return wrapper;
}

describe('HobbyPage', () => {
  it("titles the page with the hobby's name, then its description", async () => {
    const wrapper = await mountHobby('gardening');

    expect(wrapper.get('h1').text()).toBe('Gardening');
    expect(wrapper.get('p').text()).toMatch(/^I'm a big fan of self-sufficiency/);
  });

  it('shows the photos open, as a gallery named for the hobby', async () => {
    const wrapper = await mountHobby('cooking');
    const gallery = wrapper.getComponent({ name: 'FrImageGallery' });

    expect(gallery.props()).toMatchObject({
      images: hobbies.find((hobby) => hobby.slug === 'cooking')!.images,
      label: 'Cooking',
    });
    expect(wrapper.findComponent({ name: 'FrAccordion' }).exists()).toBe(false);
  });

  it('shows no gallery for a hobby with no photos', async () => {
    const wrapper = await mountHobby('video-games');

    expect(wrapper.findComponent({ name: 'FrImageGallery' }).exists()).toBe(false);
    expect(wrapper.findAll('a').map((a) => a.text())).toEqual([
      'My Steam account',
      'Path of Exile is one of my favorite games',
    ]);
  });

  it('offers a way back to the top', async () => {
    const wrapper = await mountHobby('woodworking');

    expect(wrapper.findComponent({ name: 'FrBackToTop' }).exists()).toBe(true);
  });
});

describe('ReadingPage', () => {
  it('titles the page Reading, with the paragraph above the tabs', async () => {
    const wrapper = await mountHobby('reading');
    const tabs = wrapper.getComponent({ name: 'FrTabs' });

    expect(wrapper.get('h1').text()).toBe('Reading');
    expect(wrapper.get('p').text()).toMatch(/^I've been an avid reader since I was young/);
    expect(wrapper.get('p').element.compareDocumentPosition(tabs.element)).toBe(
      Node.DOCUMENT_POSITION_FOLLOWING,
    );
    expect(wrapper.findAll('[role="tab"]').map((tab) => tab.text())).toEqual([
      'Log',
      'Stats',
      'Series',
    ]);
    expect(tabs.props()).toMatchObject({ label: 'Reading', size: 'small' });
  });

  it('opens on the log', async () => {
    const wrapper = await mountHobby('reading');

    expect(wrapper.findComponent({ name: 'ReadingLog' }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'ReadingStats' }).exists()).toBe(false);
    expect(wrapper.findComponent({ name: 'ReadingSeries' }).exists()).toBe(false);
  });

  it.each([
    ['Stats', 'ReadingStats'],
    ['Series', 'ReadingSeries'],
  ])('shows the %s tab when picked, and keeps the path', async (label, component) => {
    const wrapper = await mountHobby('reading');
    const tab = wrapper.findAll('[role="tab"]').find((each) => each.text() === label)!;

    await tab.trigger('click');
    await flushPromises();

    expect(wrapper.findComponent({ name: component }).exists()).toBe(true);
    expect(wrapper.findComponent({ name: 'ReadingLog' }).exists()).toBe(false);
  });
});
