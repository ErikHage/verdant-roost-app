import { projects, type Project } from '@/data/personal-projects/projects';
import { randomProject } from '@/utils/projects';

const aProject = (name: string, retired = false): Project => ({
  name,
  retired,
  summary: [[`${name}.`]],
  skills: ['TypeScript'],
  links: [{ kind: 'code', url: `https://github.com/ErikHage/${name}` }],
  images: [],
});

describe('randomProject', () => {
  const live = [aProject('a'), aProject('b', true), aProject('c'), aProject('d')];

  it.each([
    [0, 'a'],
    [0.34, 'c'],
    [0.99, 'd'],
  ])('picks by the random number, skipping the retired: %s gives %s', (random, name) => {
    expect(randomProject(live, () => random).name).toBe(name);
  });

  it('never picks a retired project from the real list', () => {
    const picked = new Set(
      Array.from({ length: 100 }, (_, i) => randomProject(projects, () => i / 100).name),
    );

    expect(picked).not.toContain('Recipe Viewer UI');
    expect(picked.size).toBe(projects.filter((project) => !project.retired).length);
  });

  it('picks from the real list with Math.random by default', () => {
    expect(projects).toContain(randomProject());
  });

  it('fails when every project is retired', () => {
    expect(() => randomProject([aProject('b', true)], () => 0)).toThrow(
      'There is no project to show: every project is retired',
    );
  });
});
