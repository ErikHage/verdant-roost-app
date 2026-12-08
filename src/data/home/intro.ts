import type { RichText } from '@/data/rich-text';

/** The Home page's welcome, above the random project's card */
export const intro: RichText = [
  ['Hi, my name is Erik Hage. Welcome to my personal website.'],
  [
    'Check out some of my ',
    { text: 'hobbies', to: '/about-me#hobbies' },
    '. I like to cook, garden, write code, build stuff, and play games. Or maybe take a look at ' +
      'some ',
    { text: 'personal projects', to: '/personal-projects' },
    " I'm working on, like this one:",
  ],
];
