import { flushPromises } from '@vue/test-utils';
import EmployerCard from '@/components/experience/EmployerCard.vue';
import type { Employer } from '@/data/professional-experience/employers';
import { gigs } from '@/data/professional-experience/gigs';
import { jobs } from '@/data/professional-experience/jobs';
import { mountWithPlugins } from '../../../helpers/mount';

const employerNamed = (name: string): Employer => {
  const employer = [...jobs, ...gigs].find((each) => each.name === name);
  if (!employer) throw new Error(`no employer called ${name}`);
  return employer;
};

async function mountCard(name: string) {
  const wrapper = mountWithPlugins(EmployerCard, {
    props: { employer: employerNamed(name) },
    attachTo: document.body,
  });
  await flushPromises();
  return wrapper;
}

describe('EmployerCard', () => {
  it('names the employer in the card title, an h3 that wraps a long name', async () => {
    const wrapper = await mountCard('Automatic Data Processing / Lifion');

    expect(wrapper.get('h3').text()).toBe('Automatic Data Processing / Lifion');
    expect(wrapper.getComponent({ name: 'FrCard' }).props()).toMatchObject({
      title: 'Automatic Data Processing / Lifion',
      headingLevel: 3,
      wrapTitle: true,
    });
  });

  it('shows the logo whole, 80 pixels wide, beside the text', async () => {
    const wrapper = await mountCard('Credit Suisse');

    expect(wrapper.findComponent({ name: 'FrSidebar' }).props('asideWidth')).toBe(80);
    expect(
      wrapper.get('.fr-sidebar__aside').findComponent({ name: 'FrImage' }).props(),
    ).toMatchObject({
      src: '/images/logos/credit_suisse_logo.png',
      alt: 'Credit Suisse logo',
      width: '80',
    });
  });

  it('shows a row per job title, with its tenure at the end', async () => {
    const wrapper = await mountCard('Berkeley Sweet Shops');
    const rows = wrapper.findAllComponents({ name: 'FrInline' });

    expect(rows.map((row) => row.props('justify'))).toEqual([
      'space-between',
      'space-between',
      'space-between',
    ]);
    expect(
      rows.map((row) => row.findAllComponents({ name: 'FrText' }).map((text) => text.text())),
    ).toEqual([
      ['Manager', 'May 2006 - September 2013'],
      ['Kitchen Supervisor', 'May 2002 - May 2006'],
      ['Kitchen Staff', 'June 1997 - May 2002'],
    ]);
  });

  it('shows Present for the role held now', async () => {
    const wrapper = await mountCard('LMAX Group');

    expect(wrapper.text()).toContain('June 2023 - Present');
  });

  it('shows the summary', async () => {
    const wrapper = await mountCard('Cannonball Company');

    expect(wrapper.get('.fr-sidebar__main').findComponent({ name: 'RichText' }).text()).toBe(
      'Developed a desktop application for a hunting outfitter in North Dakota.',
    );
  });

  it('lists the projects in closed panels, one open at a time', async () => {
    const wrapper = await mountCard('Credit Suisse');
    const accordion = wrapper.getComponent({ name: 'FrAccordion' });
    const titles = wrapper.findAll('.fr-accordion-panel button');

    expect(accordion.props('multiple')).toBe(false);
    expect(titles.map((title) => title.text())).toEqual([
      'Regression Testing Tools for Legacy Systems',
      'Derivatives Persistence Service Decoupling',
      'Commodities Migration',
      'Equities Continuous Improvement',
      'Implementation of Switch Ticketing Flow for Listed Trades',
      'Exception Management for Asynchronous Enrichment Service',
    ]);
    expect(titles.map((title) => title.attributes('aria-expanded'))).not.toContain('true');
  });

  it('opens a project to its summary and skill chips, the same for a job and a gig', async () => {
    for (const [name, summary, skills] of [
      ['Credit Suisse', 'Our persistence service', [['Java', 'red']]],
      [
        'Cannonball Company',
        'App tracks bird harvests',
        [
          ['C#', 'red'],
          ['SQLite', 'green'],
        ],
      ],
    ] as const) {
      const wrapper = await mountCard(name);
      const panel = wrapper.findAll('.fr-accordion-panel button')[name === 'Credit Suisse' ? 1 : 0];

      await panel?.trigger('click');
      await flushPromises();

      const opened = wrapper
        .findAll('.fr-accordion-panel')
        .find((each) => each.get('button').attributes('aria-expanded') === 'true')!;
      expect(opened.get('p').text()).toMatch(new RegExp(`^${summary}`));
      expect(
        wrapper
          .findAllComponents({ name: 'FrChip' })
          .map((chip) => [chip.props('label'), chip.props('color')]),
      ).toEqual(skills);
    }
  });

  it('has no accordion for an employer with no projects', async () => {
    const wrapper = await mountCard("Friendly's");

    expect(wrapper.findComponent({ name: 'FrAccordion' }).exists()).toBe(false);
  });
});
