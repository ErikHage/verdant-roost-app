import { existsSync } from 'node:fs';
import path from 'node:path';
import { education } from '@/data/about-me/education';
import { isList, plainText } from '@/utils/rich-text';

// Vitest runs from the project's root
const publicDir = path.resolve('public');

const school = (name: string) => education.find((s) => s.name === name);

describe('education', () => {
  it('lists the 3 schools, most recent first', () => {
    expect(education.map((s) => [s.name, s.completed])).toEqual([
      ['FDM Academy', 'May 2013'],
      ['Boston University', 'January 2011'],
      ['The College of New Jersey', 'May 2009'],
    ]);
  });

  it('shows logos that exist in public/, from the root', () => {
    for (const s of education) {
      expect(s.logo).toMatch(/^\/images\/logos\//);
      expect(existsSync(`${publicDir}${s.logo}`), s.logo).toBe(true);
    }
  });

  it('gives only TCNJ accolades', () => {
    expect(education.filter((s) => s.accolades).map((s) => s.accolades)).toEqual([
      'Cum Laude, Dean’s List',
    ]);
  });

  it('lists the major projects as bullets, after a "Major projects:" line', () => {
    for (const name of ['Boston University', 'The College of New Jersey']) {
      const description = school(name)?.description ?? [];
      expect(plainText(description.slice(1, 2))).toEqual(['Major projects:']);
      expect(isList(description[2] ?? [])).toBe(true);
    }
  });

  it("names TCNJ's stress calculation once, and spells MATLAB one way", () => {
    const lines = plainText(school('The College of New Jersey')?.description ?? []);

    expect(lines.filter((line) => line.includes('principal stresses'))).toEqual([
      'Wrote MATLAB program to calculate principal stresses at any given height for a concrete ' +
        'tower',
    ]);
    expect(lines).toHaveLength(7);
    expect(education.flatMap((s) => plainText(s.description)).join(' ')).not.toMatch(/MatLab/);
  });

  it('writes the product and language names as their makers do', () => {
    const all = education.flatMap((s) => plainText(s.description)).join(' ');

    expect(all).toContain('using Mathcad');
    expect(all).toContain('shell scripting, SQL, and Java development');
  });
});
