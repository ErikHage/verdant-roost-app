import { flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import NotFoundPage from '@/components/views/NotFoundPage.vue';
import { routes } from '@/router';
import { mountWithPlugins } from '../../../helpers/mount';

async function mountPage() {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push('/no/such/page');
  const wrapper = mountWithPlugins(NotFoundPage, { global: { plugins: [router] } });
  await flushPromises();
  return { wrapper, router };
}

describe('NotFoundPage', () => {
  it("says so in the old site's words", async () => {
    const { wrapper } = await mountPage();

    expect(wrapper.get('h1').text()).toBe('Page Not Found');
    expect(wrapper.text()).toContain("Sorry, that page doesn't exist.");
  });

  it('links back to the homepage through the router', async () => {
    const { wrapper, router } = await mountPage();
    const link = wrapper.get('a');

    expect(link.text()).toBe('Back to the homepage');
    expect(link.attributes('href')).toBe('/');

    await link.trigger('click');
    await flushPromises();

    expect(router.currentRoute.value.name).toBe('home');
  });
});
