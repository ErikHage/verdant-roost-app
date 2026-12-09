import { flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import ProfessionalExperiencePage from '@/components/views/ProfessionalExperiencePage.vue';
import { routes } from '@/router';
import { mountWithPlugins } from '../../../helpers/mount';

async function mountPage() {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push('/professional-experience');
  const wrapper = mountWithPlugins(ProfessionalExperiencePage, {
    global: { plugins: [router] },
  });
  await flushPromises();
  return wrapper;
}

describe('ProfessionalExperiencePage', () => {
  it('titles the page, then the two sections as h2s with ids', async () => {
    const wrapper = await mountPage();

    expect(wrapper.get('h1').text()).toBe('Professional Experience');
    expect(wrapper.findAll('h2').map((h) => [h.text(), h.attributes('id')])).toEqual([
      ['Full Time Jobs', 'full-time'],
      ['Consulting Gigs / Side Work', 'gigs'],
    ]);
  });

  it('shows a card per job, then a card per gig, each with an h3', async () => {
    const wrapper = await mountPage();

    expect(wrapper.findAll('h3').map((h) => h.text())).toEqual([
      'LMAX Group',
      'Automated Mining Operations Software',
      'Automatic Data Processing / Lifion',
      'Credit Suisse',
      'The College of New Jersey',
      'The College of New Jersey',
      "Friendly's",
      'Berkeley Sweet Shops',
      'Red White & Brew Beer Company',
      'Cannonball Company',
    ]);
  });

  it('puts the gigs after their heading', async () => {
    const wrapper = await mountPage();
    const html = wrapper.html();

    expect(html.indexOf('id="gigs"')).toBeLessThan(html.indexOf('Red White &amp; Brew Beer'));
    expect(html.indexOf('Berkeley Sweet Shops')).toBeLessThan(html.indexOf('id="gigs"'));
  });

  it('offers a way back to the top', async () => {
    const wrapper = await mountPage();

    expect(wrapper.findComponent({ name: 'FrBackToTop' }).exists()).toBe(true);
  });
});
