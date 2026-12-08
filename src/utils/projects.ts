import { projects, type Project } from '@/data/personal-projects/projects';

/**
 * One project for the Home page, at random, from those not retired. `random` returns a number
 * in [0, 1), as Math.random does
 */
export function randomProject(from: Project[] = projects, random = Math.random): Project {
  const candidates = from.filter((project) => !project.retired);
  const project = candidates[Math.floor(random() * candidates.length)];

  if (!project) {
    throw new Error('There is no project to show: every project is retired');
  }
  return project;
}
