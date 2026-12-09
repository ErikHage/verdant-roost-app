import { flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import RichText from '@/components/text/RichText.vue';
import type { RichText as RichTextData } from '@/data/rich-text';
import { routes } from '@/router';
import { mountWithPlugins } from '../../../helpers/mount';

async function mountText(text: RichTextData) {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push('/');
  const wrapper = mountWithPlugins(RichText, {
    props: { text },
    global: { plugins: [router] },
  });
  await flushPromises();
  return { wrapper, router };
}

describe('RichText', () => {
  it('renders each paragraph as a p', async () => {
    const { wrapper } = await mountText([['One.'], ['Two, ', 'and more.']]);

    expect(wrapper.findAll('p').map((p) => p.text())).toEqual(['One.', 'Two, and more.']);
  });

  it('opens an outside link in a new tab, with no opener', async () => {
    const { wrapper } = await mountText([
      ['See ', { text: 'the app', url: 'https://theferalrooster.com/apps/vigilant-harvest' }, '.'],
    ]);
    const link = wrapper.get('p a');

    expect(wrapper.get('p').text()).toBe('See the app.');
    expect(link.text()).toBe('the app');
    expect(link.attributes()).toMatchObject({
      href: 'https://theferalrooster.com/apps/vigilant-harvest',
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  });

  it("follows a link to this site's page with the router", async () => {
    const { wrapper, router } = await mountText([
      ['My ', { text: 'hobbies', to: '/about-me#hobbies' }],
    ]);
    const link = wrapper.get('p a');

    expect(link.attributes('href')).toBe('/about-me#hobbies');
    expect(link.attributes('target')).toBeUndefined();

    await link.trigger('click');
    await flushPromises();

    expect(router.currentRoute.value.fullPath).toBe('/about-me#hobbies');
  });

  it('renders a list as list items, each with a chevron and its own links', async () => {
    const { wrapper } = await mountText([
      ['Major projects:'],
      { list: [['One'], ['Two, at ', { text: 'hobbies', to: '/about-me#hobbies' }]] },
    ]);
    const items = wrapper.findAll('[role="list"] > [role="listitem"]');

    expect(wrapper.findAll('p').map((p) => p.text())).toEqual(['Major projects:']);
    expect(items.map((item) => item.text())).toEqual(['One', 'Two, at hobbies']);
    for (const item of items) {
      expect(item.findComponent({ name: 'FrIcon' }).props()).toMatchObject({
        icon: 'mdi-chevron-right',
        color: 'primary',
      });
    }
    expect(items[1]?.get('a').attributes('href')).toBe('/about-me#hobbies');
  });
});
