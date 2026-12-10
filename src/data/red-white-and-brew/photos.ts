const images = '/images/red-white-and-brew';

/** A photo of the brewery, with the caption the gallery's dialog shows */
export interface BreweryPhoto {
  src: string;
  caption: string;
}

/** The Red White & Brew page's gallery, in the old carousel's order */
export const photos: BreweryPhoto[] = [
  { src: `${images}/new_tank.jpg`, caption: 'New Tank Day!' },
  { src: `${images}/taproom.jpg`, caption: 'Our Taproom Bar' },
  { src: `${images}/partners.jpg`, caption: 'The Original 4 Partners' },
  { src: `${images}/festival.jpg`, caption: 'Monica and me at a beer festival' },
  { src: `${images}/packaged_goods.jpg`, caption: 'Some of our packaging' },
  { src: `${images}/me_viking.jpg`, caption: 'Ready to defend the brewery with my life!' },
];
