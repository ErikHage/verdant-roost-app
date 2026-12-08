import { flushPromises } from '@vue/test-utils';
import PersonalProjectsPage from '@/components/views/PersonalProjectsPage.vue';
import { projects } from '@/data/personal-projects/projects';
import { mountWithPlugins } from '../../../helpers/mount';

describe('PersonalProjectsPage', () => {
  it('shows one card per project, in order, two to a row at most', async () => {
    const wrapper = mountWithPlugins(PersonalProjectsPage);
    await flushPromises();

    expect(wrapper.get('h1').text()).toBe('Personal Projects');
    expect(wrapper.findAll('h2').map((h2) => h2.text())).toEqual(
      projects.map((project) => (project.retired ? `${project.name} (retired)` : project.name)),
    );
    expect(wrapper.findComponent({ name: 'FrGrid' }).props('maxColumns')).toBe(2);
  });
});
