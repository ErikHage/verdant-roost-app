import { groupHues, hueFor, skillGroups, type Skill } from '@/data/skills';

describe('skills', () => {
  it.each<[Skill, string]>([
    ['TypeScript', 'red'],
    ['HTML', 'amber'],
    ['Vitest', 'blue'],
    ['MySQL', 'green'],
    ['npm', 'cyan'],
    ['Statics', 'grey'],
  ])("colours %s's chip %s", (skill, hue) => {
    expect(hueFor(skill)).toBe(hue);
  });

  it('gives each group its own hue', () => {
    const hues = Object.values(groupHues);

    expect(new Set(hues).size).toBe(hues.length);
  });

  it("knows the old site's 47 skills and the 3 added since", () => {
    expect(Object.keys(skillGroups)).toHaveLength(50);
    expect(skillGroups).toMatchObject({
      Vitest: 'framework',
      Playwright: 'framework',
      npm: 'infrastructure',
    });
  });

  it('spells TypeScript and JavaScript as their makers do', () => {
    expect(Object.keys(skillGroups)).toEqual(expect.arrayContaining(['TypeScript', 'JavaScript']));
    expect(Object.keys(skillGroups)).not.toEqual(expect.arrayContaining(['Typescript']));
    expect(Object.keys(skillGroups)).not.toEqual(expect.arrayContaining(['Javascript']));
  });
});
