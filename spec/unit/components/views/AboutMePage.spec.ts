import { flushPromises } from '@vue/test-utils';
import { createMemoryHistory, createRouter } from 'vue-router';
import AboutMePage from '@/components/views/AboutMePage.vue';
import { routes } from '@/router';
import { mountWithPlugins } from '../../../helpers/mount';

async function mountAboutMe() {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push('/about-me');
  const wrapper = mountWithPlugins(AboutMePage, { global: { plugins: [router] } });
  await flushPromises();
  return wrapper;
}

const cardNamed = async (title: string) => {
  const wrapper = await mountAboutMe();
  const card = wrapper
    .findAllComponents({ name: 'FrCard' })
    .find((each) => each.find('h3').exists() && each.get('h3').text() === title);
  if (!card) throw new Error(`no card titled ${title}`);
  return card;
};

describe('AboutMePage', () => {
  it('titles the page, then the summary and three sections as h2s', async () => {
    const wrapper = await mountAboutMe();

    expect(wrapper.get('h1').text()).toBe('About Me');
    expect(wrapper.findAll('h2').map((h) => [h.text(), h.attributes('id')])).toEqual([
      ['Summary', undefined],
      ['Education', 'education'],
      ['Achievements', 'achievements'],
      ['Hobbies', 'hobbies'],
    ]);
  });

  it('gives each school, achievement and hobby an h3, in order', async () => {
    const wrapper = await mountAboutMe();
    const h3s = wrapper.findAll('h3').map((h) => h.text());

    expect(h3s).toHaveLength(16);
    expect(h3s.slice(0, 3)).toEqual([
      'FDM Academy',
      'Boston University',
      'The College of New Jersey',
    ]);
    expect(h3s[3]).toBe('Engineer-in-Training Certification');
    expect(h3s.slice(9)).toEqual([
      'Home Brewing',
      'Video Games',
      'Cooking',
      'Woodworking',
      'Gardening',
      'Raising Chickens',
      'Reading',
    ]);
  });

  it("shows a school's degree, date, logo and accolades", async () => {
    const card = await cardNamed('The College of New Jersey');

    expect(card.props()).toMatchObject({
      subtitle: 'Bachelor of Science in Biomedical Engineering',
      wrapTitle: true,
    });
    expect(card.text()).toContain('May 2009');
    expect(card.text()).toContain('Cum Laude, Dean’s List');
    expect(card.findComponent({ name: 'FrSidebar' }).props('asideWidth')).toBe(80);
    expect(card.get('.fr-sidebar__aside').findComponent({ name: 'FrImage' }).props()).toMatchObject(
      {
        src: '/images/logos/tcnj_logo.jpg',
        alt: 'The College of New Jersey logo',
        width: '80',
      },
    );
    expect(card.findAll('[role="listitem"]')).toHaveLength(5);
  });

  it('shows no accolades line for a school with none', async () => {
    const card = await cardNamed('FDM Academy');

    expect(card.find('.font-italic').exists()).toBe(false);
  });

  it("puts an achievement's name in its body, where a long name wraps", async () => {
    const card = await cardNamed(
      'First place, IEEE Gold: Region 1 student paper and presentation competition (2009)',
    );

    expect(card.props('title')).toBeUndefined();
    expect(card.findAll('p')).toHaveLength(0);
  });

  it('links a paper to its abstract in a new tab', async () => {
    const card = await cardNamed('Exercise modulation of cardiorespiratory variability in humans');
    const link = card.get('a');

    expect(link.text()).toBe('Link to Abstract');
    expect(link.attributes()).toMatchObject({
      href: 'https://pubmed.ncbi.nlm.nih.gov/20452468/',
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  });

  it("puts a hobby's photos in a closed panel, and none for a hobby with no photos", async () => {
    const cooking = await cardNamed('Cooking');
    const reading = await cardNamed('Reading');

    expect(cooking.text()).toContain('Photos (7)');
    expect(cooking.findComponent({ name: 'PhotosPanel' }).props('label')).toBe('Cooking');
    expect(reading.findComponent({ name: 'FrAccordion' }).exists()).toBe(false);
  });

  it('links the reading pages through the router', async () => {
    const card = await cardNamed('Reading');

    expect(card.findAll('a').map((a) => [a.text(), a.attributes('href')])).toEqual([
      ['My reading log', '/reading/log'],
      ['My reading stats', '/reading/stats'],
      ['My series log', '/reading/series'],
    ]);
  });

  it('offers a way back to the top', async () => {
    const wrapper = await mountAboutMe();

    expect(wrapper.findComponent({ name: 'FrBackToTop' }).exists()).toBe(true);
  });
});
