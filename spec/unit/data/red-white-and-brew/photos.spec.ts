import { existsSync } from 'node:fs';
import path from 'node:path';
import { photos } from '@/data/red-white-and-brew/photos';

// Vitest runs from the project's root
const publicDir = path.resolve('public');

describe('Red White & Brew photos', () => {
  it('lists the 6 photos in the old order, with their captions', () => {
    expect(photos.map((photo) => photo.caption)).toEqual([
      'New Tank Day!',
      'Our Taproom Bar',
      'The Original 4 Partners',
      'Monica and me at a beer festival',
      'Some of our packaging',
      'Ready to defend the brewery with my life!',
    ]);
  });

  it('shows only photos that exist in public/', () => {
    for (const photo of photos) {
      expect(existsSync(`${publicDir}${photo.src}`), photo.src).toBe(true);
    }
  });
});
