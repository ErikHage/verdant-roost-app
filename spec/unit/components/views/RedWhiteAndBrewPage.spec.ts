import { flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import RedWhiteAndBrewPage from '@/components/views/RedWhiteAndBrewPage.vue';
import { photos } from '@/data/red-white-and-brew/photos';
import { routes } from '@/router';
import { mountWithPlugins } from '../../../helpers/mount';

async function mountPage() {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push('/red-white-and-brew');
  const wrapper = mountWithPlugins(RedWhiteAndBrewPage, { global: { plugins: [router] } });
  await flushPromises();
  return wrapper;
}

describe('RedWhiteAndBrewPage', () => {
  it('titles the page as the drawer does', async () => {
    const wrapper = await mountPage();

    expect(wrapper.get('h1').text()).toBe('Red White & Brew');
  });

  it('shows the logo beside the intro, in a card', async () => {
    const wrapper = await mountPage();
    const card = wrapper.findComponent({ name: 'FrCard' });
    const sidebar = card.findComponent({ name: 'FrSidebar' });
    const image = sidebar.get('.fr-sidebar__aside').findComponent({ name: 'FrImage' });

    expect(sidebar.props()).toMatchObject({ asideWidth: 160, side: 'start' });
    expect(image.props()).toMatchObject({
      src: '/images/logos/rwab_logo.jpeg',
      alt: 'Red White & Brew Beer Company logo',
      width: '160',
    });
    expect(card.get('p').text()).toMatch(/^The Red White & Brew Beer Company was founded in 2016/);
  });

  it('shows the photos open on the page, under their heading', async () => {
    const wrapper = await mountPage();
    const gallery = wrapper.findComponent({ name: 'FrImageGallery' });

    expect(wrapper.findAll('h2').map((h) => [h.text(), h.attributes('id')])).toEqual([
      ['Photos', 'photos'],
    ]);
    expect(gallery.props()).toMatchObject({ images: photos, label: 'Red White & Brew' });
    expect(wrapper.findComponent({ name: 'FrAccordion' }).exists()).toBe(false);
  });
});
