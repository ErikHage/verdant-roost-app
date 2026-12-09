import { existsSync } from 'node:fs';
import path from 'node:path';
import type { Employer } from '@/data/professional-experience/employers';
import { gigs } from '@/data/professional-experience/gigs';
import { jobs } from '@/data/professional-experience/jobs';
import { plainText } from '@/utils/rich-text';
import { formatTenure } from '@/utils/tenure';

// Vitest runs from the project's root
const publicDir = path.resolve('public');

const all = [...jobs, ...gigs];

/** Every line of text an employer shows: the summary, then each project's name and summary */
const textOf = (employer: Employer) => [
  ...plainText(employer.summary),
  ...employer.projects.flatMap((p) => [p.name, ...plainText(p.summary)]),
];
const allText = all.flatMap(textOf).join('\n');

const firstStart = (employer: Employer) =>
  employer.roles.map((r) => r.start).reduce((a, b) => (a < b ? a : b));

const employer = (name: string, from = all) => from.find((e) => e.name === name);

describe('jobs and gigs', () => {
  it('lists the 8 jobs with their titles and tenures', () => {
    expect(jobs.map((e) => [e.name, e.roles.map((r) => `${r.title}, ${formatTenure(r)}`)])).toEqual(
      [
        ['LMAX Group', ['Senior Software Developer, June 2023 - Present']],
        ['Automated Mining Operations Software', ['Founding Engineer, May 2022 - April 2023']],
        [
          'Automatic Data Processing / Lifion',
          [
            'Senior Software Engineer, September 2019 - May 2022',
            'Software Engineer, October 2017 - September 2019',
          ],
        ],
        [
          'Credit Suisse',
          [
            'Software Engineer III, January 2015 - October 2017',
            'Software Engineer II, May 2013 - January 2015',
          ],
        ],
        [
          'The College of New Jersey',
          ['Adjunct Professor of Mechanical Engineering, August 2011 - December 2012'],
        ],
        [
          'The College of New Jersey',
          ['Biomedical Engineering Research Assistant, June 2007 - May 2009'],
        ],
        ["Friendly's", ['Line Cook, October 2004 - May 2005']],
        [
          'Berkeley Sweet Shops',
          [
            'Manager, May 2006 - September 2013',
            'Kitchen Supervisor, May 2002 - May 2006',
            'Kitchen Staff, June 1997 - May 2002',
          ],
        ],
      ],
    );
  });

  it('lists the 2 gigs, with Red White & Brew ended in February 2025', () => {
    expect(gigs.map((e) => [e.name, e.roles.map((r) => `${r.title}, ${formatTenure(r)}`)])).toEqual(
      [
        ['Red White & Brew Beer Company', ['Software Engineer, July 2016 - February 2025']],
        ['Cannonball Company', ['Software Engineer, December 2014 - May 2015']],
      ],
    );
  });

  it.each([
    ['jobs', jobs],
    ['gigs', gigs],
  ])('orders the %s by their first start, newest first', (_, list) => {
    const starts = list.map(firstStart);

    expect(starts).toEqual([...starts].sort().reverse());
  });

  it.each(all.map((e) => [e.name, e]))("lists %s's roles newest first", (_, e) => {
    const starts = e.roles.map((r) => r.start);

    expect(starts).toEqual([...starts].sort().reverse());
    expect(e.roles.every((r) => !r.end || r.start < r.end)).toBe(true);
  });

  it('holds only the LMAX role now', () => {
    expect(all.flatMap((e) => e.roles.filter((r) => !r.end).map((r) => r.title))).toEqual([
      'Senior Software Developer',
    ]);
  });

  it('shows logos that exist in public/, from the root', () => {
    for (const e of all) {
      expect(e.logo).toMatch(/^\/images\/logos\//);
      expect(existsSync(`${publicDir}${e.logo}`), e.logo).toBe(true);
    }
  });

  it('counts the projects of each employer', () => {
    expect(all.map((e) => e.projects.length)).toEqual([16, 8, 10, 6, 2, 3, 0, 0, 5, 1]);
  });

  it('gives every project a summary and at least one skill', () => {
    for (const p of all.flatMap((e) => e.projects)) {
      expect(plainText(p.summary).join(''), p.name).not.toBe('');
      expect(p.skills.length, p.name).toBeGreaterThan(0);
    }
  });

  it('uses the agreed Red White & Brew summary', () => {
    expect(plainText(employer('Red White & Brew Beer Company')?.summary ?? [])).toEqual([
      "Designed, developed, hosted, and maintained the company's website as well as software to " +
        'track production, streamline sales, notify users of regulatory requirements, and ' +
        'generate regulatory and tax reports.',
    ]);
  });

  it('writes the Credit Suisse continuous improvement work in the past tense', () => {
    const lines = plainText(
      employer('Credit Suisse')?.projects.find((p) => p.name === 'Equities Continuous Improvement')
        ?.summary ?? [],
    ).join(' ');

    expect(lines).toMatch(/^I worked directly/);
    expect(lines).toContain('This was my day-to-day work');
  });

  it.each([
    'seventy-fiver',
    'reduced reduce',
    'when then uses',
    'risk of to one',
    'an method',
    'mark data feed',
    'group of address ',
    'was record ',
    'crypto currency',
    'Synchronisation',
    'Gitlab',
    'google cloud storage',
    ' api',
    ' url',
    ' vue ',
    'ENG142',
    'ENG222',
    'Javascript',
    '’',
  ])('no longer has "%s"', (typo) => {
    expect(allText).not.toContain(typo);
  });

  it('ends every summary with a period and has no stray spaces', () => {
    const lines = all.flatMap((e) => [
      ...plainText(e.summary),
      ...e.projects.flatMap((p) => plainText(p.summary)),
    ]);

    for (const line of lines) {
      expect(line, line).toMatch(/\.$/);
    }
    for (const line of all.flatMap(textOf)) {
      expect(line, line).toBe(line.trim());
    }
  });
});
