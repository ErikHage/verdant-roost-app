import type { RichText } from '@/data/rich-text';
import type { Skill } from '@/data/skills';

/** What a project link opens. ProjectCard gives each kind its icon and label */
export type ProjectLinkKind = 'app' | 'code' | 'npm';

export interface ProjectLink {
  kind: ProjectLinkKind;
  url: string;
}

export interface ProjectImage {
  src: string;
  caption: string;
}

export interface Project {
  name: string;
  /** Kept for the record, marked "(retired)", and never picked for the Home page */
  retired?: boolean;
  summary: RichText;
  skills: Skill[];
  /** In the order their buttons show */
  links: ProjectLink[];
  images: ProjectImage[];
}

const screenshots = '/images/project-screenshots';

/** The Personal Projects page's cards, alphabetical by name, case ignored */
export const projects: Project[] = [
  {
    name: 'Feral Authentication',
    summary: [
      [
        'The frontend for a service handling authentication and authorization. Allows users to ' +
          'login and create sessions for other applications they have access to.',
      ],
    ],
    skills: [
      'JavaScript',
      'VueJS',
      'Vuetify',
      'Pinia',
      'Vitest',
      'Playwright',
      'HTML',
      'CSS',
      'Docker',
      'Nginx',
    ],
    links: [{ kind: 'code', url: 'https://github.com/ErikHage/feral-authentication' }],
    images: [],
  },
  {
    name: 'Java Rules Engine',
    summary: [
      [
        'A collection of classes that can be used to create chained sets of rules with ' +
          'conditional routing and the ability to return results.',
      ],
    ],
    skills: ['Java', 'JUnit', 'Maven'],
    links: [{ kind: 'code', url: 'https://github.com/ErikHage/java-rules-engine' }],
    images: [],
  },
  {
    name: 'Java Utility',
    summary: [['A few Java utilities written as practice or to fill a need in another project.']],
    skills: ['Java', 'JUnit', 'Maven'],
    links: [{ kind: 'code', url: 'https://github.com/ErikHage/java-utility' }],
    images: [],
  },
  {
    name: 'Personal (This) Website',
    summary: [
      [
        'My personal website, a Vue and TypeScript single-page app built from my own component ' +
          'library, served by Nginx in Docker.',
      ],
    ],
    skills: ['TypeScript', 'VueJS', 'Vuetify', 'Vitest', 'Docker', 'Nginx'],
    links: [{ kind: 'code', url: 'https://github.com/ErikHage/verdant-roost-app' }],
    images: [],
  },
  {
    name: 'Recipe Viewer UI',
    retired: true,
    summary: [
      [
        'A web app built using React and Redux to display recipes. Recipes are stored as JSON ' +
          'files in a GitHub repository, and cached by a backend service with APIs for use by ' +
          'the frontend. Voracious Appetite replaced it.',
      ],
    ],
    skills: ['React', 'Redux', 'HTML', 'CSS', 'NodeJS', 'Docker', 'Nginx'],
    links: [{ kind: 'code', url: 'https://github.com/ErikHage/recipe-ui' }],
    images: [{ src: `${screenshots}/recipe-ui/index.png`, caption: 'Screenshot' }],
  },
  {
    name: 'Tic-Tac-Toe',
    summary: [['A web app built using VueJS to play tic-tac-toe.']],
    skills: ['JavaScript', 'VueJS', 'Vuetify', 'HTML', 'CSS', 'Docker', 'Nginx'],
    links: [
      { kind: 'app', url: 'https://theferalrooster.com/apps/tic-tac-toe' },
      { kind: 'code', url: 'https://github.com/ErikHage/tic-tac-toe' },
    ],
    images: [
      { src: `${screenshots}/tic-tac-toe-app/tic-tac-toe-board.jpg`, caption: 'First Version' },
      { src: `${screenshots}/tic-tac-toe-app/game-history.png`, caption: 'Second Version' },
      { src: `${screenshots}/tic-tac-toe-app/mobile-view.png`, caption: 'Mobile View' },
      { src: `${screenshots}/tic-tac-toe-app/game-history.jpg`, caption: 'Game History' },
    ],
  },
  {
    name: 'ts-simple-dsl',
    summary: [
      [
        'A small TypeScript library that parses "name: value" arguments for test DSLs, so ' +
          'acceptance and UI tests read as prose. My service and app test suites are built on it.',
      ],
    ],
    skills: ['TypeScript', 'Vitest', 'npm'],
    links: [
      { kind: 'code', url: 'https://github.com/ErikHage/ts-simple-dsl' },
      { kind: 'npm', url: 'https://www.npmjs.com/package/@feral-auth/ts-simple-dsl' },
    ],
    images: [],
  },
  {
    name: 'Vigilant Harvest',
    summary: [['An app to track your garden plantings and harvests year by year.']],
    skills: [
      'JavaScript',
      'VueJS',
      'Vuetify',
      'Pinia',
      'Vitest',
      'Playwright',
      'HTML',
      'CSS',
      'Docker',
      'Nginx',
    ],
    links: [
      { kind: 'app', url: 'https://theferalrooster.com/apps/vigilant-harvest' },
      { kind: 'code', url: 'https://github.com/ErikHage/vigilant-harvest-app' },
    ],
    images: [],
  },
  {
    name: 'Voracious Appetite',
    summary: [
      [
        'A web app built using Vue to display recipes. Recipes are stored as JSON files in a ' +
          'GitHub repository, and cached by a backend service.',
      ],
    ],
    skills: [
      'JavaScript',
      'VueJS',
      'Vuetify',
      'Pinia',
      'Vitest',
      'Playwright',
      'HTML',
      'CSS',
      'NodeJS',
      'Docker',
      'Nginx',
    ],
    links: [
      { kind: 'app', url: 'https://theferalrooster.com/apps/voracious-appetite' },
      { kind: 'code', url: 'https://github.com/ErikHage/voracious-appetite-app' },
    ],
    images: [],
  },
];
