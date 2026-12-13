import { flushPromises } from '@vue/test-utils';
import ReadingLog from '@/components/reading/ReadingLog.vue';
import ReadingSeries from '@/components/reading/ReadingSeries.vue';
import ReadingStats from '@/components/reading/ReadingStats.vue';
import { mountWithPlugins } from '../../../helpers/mount';

async function mountView(component: unknown) {
  const wrapper = mountWithPlugins(component);
  await flushPromises();
  return wrapper;
}

const rowTexts = (rows: { findAll: (s: string) => { text: () => string }[] }[]) =>
  rows.map((row) => row.findAll('th, td').map((cell) => cell.text()));

describe('ReadingLog', () => {
  it('shows 25 books a page, newest start first, with the dates written out', async () => {
    const wrapper = await mountView(ReadingLog);
    const rows = wrapper.findAll('tbody tr');

    expect(wrapper.findAll('thead th').map((th) => th.text())).toEqual([
      'Title',
      '#',
      'Author',
      'Start',
      'Finish',
      'Days',
    ]);
    expect(rows).toHaveLength(25);
    expect(rowTexts(rows.slice(0, 2))).toEqual([
      ['A Wizard of Earthsea', '1', 'Ursula K. Le Guin', 'Dec 1, 2026', '', ''],
      ['The Fires of December', '', 'Brandon Sanderson', 'Nov 17, 2026', 'Nov 28, 2026', '12'],
    ]);
  });

  it('sets up the table as decided', async () => {
    const wrapper = await mountView(ReadingLog);
    const table = wrapper.findComponent({ name: 'FrDataTable' });

    expect(table.props()).toMatchObject({
      sortBy: { key: 'start', order: 'desc' },
      pageSize: 25,
      emptyText: 'No books match',
      label: 'Reading log',
    });
  });

  it('finds books by author with the search field', async () => {
    const wrapper = await mountView(ReadingLog);

    await wrapper.get('input[type="search"]').setValue('gene wolfe');
    await flushPromises();

    const rows = wrapper.findAll('tbody tr');
    expect(rows).toHaveLength(5);
    expect(rows.every((row) => row.text().includes('Gene Wolfe'))).toBe(true);
  });

  it('says so when no book matches', async () => {
    const wrapper = await mountView(ReadingLog);

    await wrapper.get('input[type="search"]').setValue('no such book');
    await flushPromises();

    expect(wrapper.get('tbody').text()).toBe('No books match');
  });
});

describe('ReadingStats', () => {
  it('shows the four stats, then the books per year, newest first', async () => {
    const wrapper = await mountView(ReadingStats);
    const [stats, years] = wrapper.findAllComponents({ name: 'FrTable' });

    expect(rowTexts(stats!.findAll('tbody tr')).map(([label]) => label)).toEqual([
      'Currently Reading',
      'Books Read',
      'Last Finished',
      'Books Per Year',
    ]);
    expect(stats!.findAll('tbody tr')[2]!.text()).toContain('The Fires of December: Cosmere');
    expect(wrapper.findAll('h2').map((h) => [h.text(), h.attributes('id')])).toEqual([
      ['Books per Year', 'books-per-year'],
    ]);
    expect(rowTexts(years!.findAll('tbody tr')).slice(0, 2)).toEqual([
      ['2026', '18'],
      ['2025', '13'],
    ]);
  });
});

describe('ReadingSeries', () => {
  it('lists the series A–Z, each with its count', async () => {
    const wrapper = await mountView(ReadingSeries);
    const titles = wrapper
      .findAllComponents({ name: 'FrAccordionPanel' })
      .map((panel) => panel.props('title'));

    expect(titles).toHaveLength(77);
    expect(titles.slice(0, 2)).toEqual(['Adversary Cycle (6)', 'Bartimaeus (4)']);
    expect(titles).toContain('The Wheel of Time (29)');
    expect(wrapper.findComponent({ name: 'FrAccordion' }).props('multiple')).toBe(false);
  });

  it('shows a series in the order read, with no Series column', async () => {
    const wrapper = await mountView(ReadingSeries);
    const skyward = wrapper
      .findAllComponents({ name: 'FrAccordionPanel' })
      .find((panel) => panel.props('title') === 'Skyward (8)')!;

    await skyward.get('button').trigger('click');
    await flushPromises();

    expect(skyward.findAll('thead th').map((th) => th.text())).toEqual([
      'Title',
      '#',
      'Author',
      'Start',
      'Finish',
      'Days',
    ]);
    expect(rowTexts(skyward.findAll('tbody tr')).map((row) => row[1])).toEqual([
      '1',
      '2',
      '2.1',
      '2.2',
      '3',
      '0.5',
      '3.1',
      '4',
    ]);
  });
});
