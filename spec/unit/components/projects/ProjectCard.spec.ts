import { flushPromises } from '@vue/test-utils';
import ProjectCard from '@/components/projects/ProjectCard.vue';
import { projects, type Project } from '@/data/personal-projects/projects';
import { mountWithPlugins } from '../../../helpers/mount';

const projectNamed = (name: string): Project => {
  const project = projects.find((each) => each.name === name);
  if (!project) throw new Error(`no project called ${name}`);
  return project;
};

async function mountCard(name: string) {
  const wrapper = mountWithPlugins(ProjectCard, {
    props: { project: projectNamed(name) },
    attachTo: document.body,
  });
  await flushPromises();
  return wrapper;
}

describe('ProjectCard', () => {
  it("titles the card with the project's name, as an h2", async () => {
    const wrapper = await mountCard('Vigilant Harvest');

    expect(wrapper.get('h2').text()).toBe('Vigilant Harvest');
  });

  it('marks a retired project', async () => {
    const wrapper = await mountCard('Recipe Viewer UI');

    expect(wrapper.get('h2').text()).toBe('Recipe Viewer UI (retired)');
  });

  it('shows the summary', async () => {
    const wrapper = await mountCard('Vigilant Harvest');

    expect(wrapper.get('p').text()).toBe(
      'An app to track your garden plantings and harvests year by year.',
    );
  });

  it('gives each link an icon button, named for the project, in a new tab', async () => {
    const wrapper = await mountCard('ts-simple-dsl');
    const links = wrapper.findAll('a[target="_blank"]');

    expect(links.map((link) => [link.attributes('aria-label'), link.attributes('href')])).toEqual([
      ['See Code: ts-simple-dsl', 'https://github.com/ErikHage/ts-simple-dsl'],
      ['See on npm: ts-simple-dsl', 'https://www.npmjs.com/package/@feral-auth/ts-simple-dsl'],
    ]);
    expect(links.map((link) => link.attributes('rel'))).toEqual([
      'noopener noreferrer',
      'noopener noreferrer',
    ]);
    expect(links.map((link) => link.find('.mdi-github, .mdi-npm').exists())).toEqual([true, true]);
  });

  it('shows each button its tooltip', async () => {
    const wrapper = await mountCard('Tic-Tac-Toe');
    const tooltips = wrapper.findAllComponents({ name: 'FrTooltip' });

    expect(tooltips.map((tooltip) => tooltip.props('text'))).toEqual(['Open App', 'See Code']);
  });

  it('shows each skill as a chip in its group colour', async () => {
    const wrapper = await mountCard('ts-simple-dsl');
    const chips = wrapper.findAllComponents({ name: 'FrChip' });

    expect(chips.map((chip) => [chip.props('label'), chip.props('color')])).toEqual([
      ['TypeScript', 'red'],
      ['Vitest', 'blue'],
      ['npm', 'cyan'],
    ]);
    expect(chips.every((chip) => chip.props('size') === 'tag')).toBe(true);
  });

  it('puts the photos in a closed "Photos (n)" panel', async () => {
    const wrapper = await mountCard('Tic-Tac-Toe');
    const gallery = wrapper.findComponent({ name: 'FrImageGallery' });

    expect(wrapper.text()).toContain('Photos (4)');
    expect(wrapper.get('.fr-accordion-panel button').attributes('aria-expanded')).toBe('false');
    expect(gallery.exists()).toBe(false);

    await wrapper.get('.fr-accordion-panel button').trigger('click');
    await flushPromises();

    const opened = wrapper.findComponent({ name: 'FrImageGallery' });
    expect(opened.props('label')).toBe('Tic-Tac-Toe');
    expect(opened.props('images')).toHaveLength(4);
  });

  it('has no photos panel for a project with no photos', async () => {
    const wrapper = await mountCard('Java Utility');

    expect(wrapper.text()).not.toContain('Photos');
    expect(wrapper.findComponent({ name: 'FrAccordion' }).exists()).toBe(false);
  });
});
