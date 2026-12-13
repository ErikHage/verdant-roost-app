import { readFileSync } from 'node:fs';
import path from 'node:path';
import { routes } from '@/router';

// Vitest runs from the project's root
const sitemap = readFileSync(path.resolve('public/sitemap.xml'), 'utf-8');
const locs = [...sitemap.matchAll(/<loc>https:\/\/theferalrooster\.com(\/[^<]*)<\/loc>/g)].map(
  ([, loc]) => loc,
);

describe('sitemap', () => {
  it('lists every page, and only the pages, in the routes order', () => {
    const pages = routes.filter((route) => route.name !== 'not-found').map((route) => route.path);

    expect(locs).toEqual(pages);
  });
});
