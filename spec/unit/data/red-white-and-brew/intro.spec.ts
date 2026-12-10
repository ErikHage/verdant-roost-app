import { existsSync } from 'node:fs';
import path from 'node:path';
import { intro, logo } from '@/data/red-white-and-brew/intro';
import { linksIn, plainText } from '@/utils/rich-text';

// Vitest runs from the project's root
const publicDir = path.resolve('public');

describe('Red White & Brew intro', () => {
  it('is the old paragraph, with the company named as everywhere else', () => {
    expect(plainText(intro)).toEqual([
      'The Red White & Brew Beer Company was founded in 2016 with the goal of providing the ' +
        'citizens of Camden and Gloucester counties with high quality craft beer. We operated ' +
        'as a production microbrewery serving up artisanal craft ales to local beer lovers and ' +
        'connoisseurs until February 2025. The demands of the business got to be too much to ' +
        'manage with full time jobs and families, so we regretfully closed our doors.',
    ]);
  });

  it('holds no links', () => {
    expect(linksIn(intro)).toEqual([]);
  });

  it('points at a logo that exists in public/', () => {
    expect(existsSync(`${publicDir}${logo}`), logo).toBe(true);
  });
});
