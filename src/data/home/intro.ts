import type { RichText } from '@/data/rich-text';

/** The Home page's welcome, above the random project's card */
export const intro: RichText = [
  ['Hi, my name is Erik Hage. Welcome to my personal website.'],
  [
    'I like to ',
    { text: 'cook', to: '/hobbies/cooking' },
    ', ',
    { text: 'garden', to: '/hobbies/gardening' },
    ', write code, ',
    { text: 'build stuff', to: '/hobbies/woodworking' },
    ', and ',
    { text: 'play games', to: '/hobbies/video-games' },
    '. Or maybe take a look at some ',
    { text: 'personal projects', to: '/personal-projects' },
    " I'm working on, like this one:",
  ],
];
