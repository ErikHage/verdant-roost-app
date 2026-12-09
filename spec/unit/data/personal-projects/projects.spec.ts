import { existsSync } from 'node:fs';
import path from 'node:path';
import { projects } from '@/data/personal-projects/projects';
import { plainText } from '@/utils/rich-text';

// Vitest runs from the project's root
const publicDir = path.resolve('public');

const names = projects.map((project) => project.name);

describe('personal projects', () => {
  it('lists the 9 projects, alphabetical by name with case ignored', () => {
    expect(names).toEqual([
      'Feral Authentication',
      'Java Rules Engine',
      'Java Utility',
      'Personal (This) Website',
      'Recipe Viewer UI',
      'Tic-Tac-Toe',
      'ts-simple-dsl',
      'Vigilant Harvest',
      'Voracious Appetite',
    ]);
    expect(names).toEqual(
      [...names].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })),
    );
  });

  it('retires only the Recipe Viewer UI, which says what replaced it', () => {
    const retired = projects.filter((project) => project.retired);

    expect(retired.map((project) => project.name)).toEqual(['Recipe Viewer UI']);
    expect(plainText(retired[0]?.summary ?? []).join(' ')).toContain(
      'Voracious Appetite replaced it.',
    );
  });

  it.each(projects.map((project) => [project.name, project] as const))(
    'gives %s a summary, skills and at least one https link',
    (_name, project) => {
      expect(project.summary.length).toBeGreaterThan(0);
      expect(project.skills.length).toBeGreaterThan(0);
      expect(new Set(project.skills).size).toBe(project.skills.length);
      expect(project.links.length).toBeGreaterThan(0);
      for (const link of project.links) {
        expect(link.url).toMatch(/^https:\/\//);
      }
    },
  );

  it('opens each app before its code, as the old site did', () => {
    for (const project of projects) {
      const kinds = project.links.map((link) => link.kind);
      if (kinds.includes('app')) {
        expect(kinds[0]).toBe('app');
      }
    }
  });

  it('shows only images that exist in public/', () => {
    const images = projects.flatMap((project) => project.images);

    expect(images).toHaveLength(5);
    for (const image of images) {
      expect(existsSync(`${publicDir}${image.src}`), image.src).toBe(true);
      expect(image.caption).not.toBe('');
    }
  });

  it('links the Vigilant Harvest app and ts-simple-dsl on npm', () => {
    const linksOf = (name: string) =>
      projects.find((project) => project.name === name)?.links.map((link) => link.kind);

    expect(linksOf('Vigilant Harvest')).toEqual(['app', 'code']);
    expect(linksOf('ts-simple-dsl')).toEqual(['code', 'npm']);
  });
});
