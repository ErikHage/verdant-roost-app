import type { RichText } from '@/data/rich-text';

export interface HobbyImage {
  src: string;
  caption: string;
}

export interface Hobby {
  /** Its page's path is /hobbies/<slug>, and its route's name hobby-<slug> */
  slug: string;
  name: string;
  /** Its menu link's mdi icon */
  icon: string;
  /** The description, then a paragraph for each link */
  description: RichText;
  images: HobbyImage[];
}

const images = '/images/hobbies';

/** The hobbies, each with a page of its own, in the menu's order: the old site's */
export const hobbies: Hobby[] = [
  {
    slug: 'home-brewing',
    name: 'Home Brewing',
    icon: 'mdi-beer',
    description: [
      [
        'I got into brewing my own beer after I graduated from grad school and had a bunch of ' +
          'extra time on my hands. This hobby eventually led to me joining up with my business ' +
          'partners and opening the ',
        { text: 'Red White & Brew Beer Company', to: '/red-white-and-brew' },
        '!',
      ],
    ],
    images: [
      { src: `${images}/home-brewing/brewing.jpg`, caption: 'Brewing the beer' },
      { src: `${images}/home-brewing/fermenting.jpg`, caption: 'Fermenting a hard cider' },
      {
        src: `${images}/home-brewing/transfer.jpg`,
        caption: 'Transferring IPA onto hops to dry-hop',
      },
      {
        src: `${images}/home-brewing/bottles.jpg`,
        caption: 'Freshly bottled beer, ready to condition',
      },
      {
        src: `${images}/home-brewing/holding_beer.jpg`,
        caption: 'Drinking the finished product, a red ale',
      },
    ],
  },
  {
    slug: 'video-games',
    name: 'Video Games',
    icon: 'mdi-gamepad-variant',
    description: [
      [
        "I've played video games ever since I got my first Nintendo system as a young boy. At " +
          'times I was a bit obsessed, like playing World of Warcraft all through the night, ' +
          "but I've been good lately with my time management.",
      ],
      [
        {
          text: 'My Steam account',
          url: 'https://steamcommunity.com/profiles/76561198002643366/',
        },
      ],
      [{ text: 'Path of Exile is one of my favorite games', url: 'https://www.pathofexile.com/' }],
    ],
    images: [],
  },
  {
    slug: 'cooking',
    name: 'Cooking',
    icon: 'mdi-chef-hat',
    description: [
      [
        "I love cooking new dishes for my friends and family. If I'm watching network TV it's " +
          'usually Food Network.',
      ],
    ],
    images: [
      { src: `${images}/cooking/apple_strudel.jpg`, caption: 'Apple Strudel' },
      { src: `${images}/cooking/cookies.jpg`, caption: 'Chocolate Chip Cookies' },
      { src: `${images}/cooking/fried_rice.jpg`, caption: 'Chicken Fried Rice' },
      { src: `${images}/cooking/pad_thai.jpg`, caption: 'Pad Thai' },
      { src: `${images}/cooking/peaches.jpg`, caption: 'Grilled Peaches' },
      { src: `${images}/cooking/pie.jpg`, caption: 'Lemon Meringue Pie' },
      { src: `${images}/cooking/turkey.jpg`, caption: 'Good Eats Turkey' },
    ],
  },
  {
    slug: 'woodworking',
    name: 'Woodworking',
    icon: 'mdi-hand-saw',
    description: [['I love building things from scratch.']],
    images: [
      { src: `${images}/wood-working/bar.jpg`, caption: 'A modular L-shaped bar' },
      { src: `${images}/wood-working/cabinet.jpg`, caption: 'A cabinet that matches the bar' },
      { src: `${images}/wood-working/coop.jpg`, caption: 'A chicken coop' },
    ],
  },
  {
    slug: 'gardening',
    name: 'Gardening',
    icon: 'mdi-shovel',
    description: [
      [
        "I'm a big fan of self-sufficiency, and growing my own fruits and veggies gives me a " +
          'feeling of accomplishment. I had a large garden when I was younger, but had to give ' +
          "that up while living in apartments. Now that I own my own home, I've built a new " +
          'garden, and I track what I plant and harvest with ',
        { text: 'Vigilant Harvest', url: 'https://theferalrooster.com/apps/vigilant-harvest' },
        ', an app I wrote for it.',
      ],
    ],
    images: [
      { src: `${images}/gardening/old-garden.jpg`, caption: "Old Garden at Parents' House" },
      {
        src: `${images}/gardening/new-garden-beds.jpg`,
        caption: 'New House Garden Beds Year 1',
      },
      { src: `${images}/gardening/planting.jpg`, caption: 'First Day of Planting' },
    ],
  },
  {
    slug: 'raising-chickens',
    name: 'Raising Chickens',
    icon: 'mdi-egg-outline',
    description: [
      [
        'Got my first four hens at 16 weeks old. Then the following year I got 10 baby chicks ' +
          'and raised them to adulthood. Once they were full grown I merged the flocks into one.',
      ],
    ],
    images: [
      { src: `${images}/chickens/chickens_1.jpg`, caption: 'The merged flock' },
      { src: `${images}/chickens/chickens_2.jpg`, caption: 'My original 4 hens' },
      { src: `${images}/chickens/chicks_1.jpg`, caption: '2 week old chicks!' },
      { src: `${images}/chickens/chicks_2.jpg`, caption: 'Chicks a few more weeks old' },
      { src: `${images}/chickens/chicks_3.jpg`, caption: 'Chicks first time outside!' },
    ],
  },
  {
    slug: 'reading',
    name: 'Reading',
    icon: 'mdi-book-open-variant',
    description: [
      [
        "I've been an avid reader since I was young. I started out with my father's Star Wars " +
          'extended universe books (now no longer canon, thanks Disney). My favorite genres are ' +
          'science fiction and fantasy. These days I use audiobooks most of the time, so I can ' +
          'listen while driving/commuting.',
      ],
    ],
    images: [],
  },
];
