/** The kind of skill, which sets its chip's colour */
export type SkillGroup =
  'language' | 'markup' | 'framework' | 'database' | 'infrastructure' | 'other';

/** Each group's FrChip hue. Each passes WCAG AA as a tonal tag chip in both feral themes */
export const groupHues = {
  language: 'red',
  markup: 'amber',
  framework: 'blue',
  database: 'green',
  infrastructure: 'cyan',
  other: 'grey',
} as const satisfies Record<SkillGroup, string>;

/**
 * Every skill a page can name, and its group. From the old site's skill colour map, with
 * TypeScript and JavaScript spelled as their makers spell them, and Vitest, Playwright and npm
 * added
 */
export const skillGroups = {
  Golang: 'language',
  Dart: 'language',
  Java: 'language',
  JavaScript: 'language',
  'C#': 'language',
  NodeJS: 'language',
  TypeScript: 'language',
  MATLAB: 'language',
  'C++': 'language',

  HTML5: 'markup',
  HTML: 'markup',
  CSS3: 'markup',
  CSS: 'markup',
  XML: 'markup',
  EJS: 'markup',

  'Spring Framework': 'framework',
  'Spring Boot': 'framework',
  Flutter: 'framework',
  Firebase: 'framework',
  Drools: 'framework',
  Bootstrap: 'framework',
  JQuery: 'framework',
  React: 'framework',
  Redux: 'framework',
  Express: 'framework',
  VueJS: 'framework',
  Vuetify: 'framework',
  JUnit: 'framework',
  Maven: 'framework',
  gRPC: 'framework',
  Pinia: 'framework',
  Vitest: 'framework',
  Playwright: 'framework',

  'Oracle DB': 'database',
  MySQL: 'database',
  Postgres: 'database',
  Sybase: 'database',
  SQLite: 'database',
  DynamoDB: 'database',

  GCP: 'infrastructure',
  AWS: 'infrastructure',
  Docker: 'infrastructure',
  Teamcity: 'infrastructure',
  Nginx: 'infrastructure',
  'Digital Ocean': 'infrastructure',
  npm: 'infrastructure',

  Circuits: 'other',
  Electronics: 'other',
  'Medical Devices': 'other',
  Statics: 'other',
} as const satisfies Record<string, SkillGroup>;

/** A skill the map knows. A page that names any other fails the type check */
export type Skill = keyof typeof skillGroups;

/** The FrChip hue of a skill's chip */
export function hueFor(skill: Skill) {
  return groupHues[skillGroups[skill]];
}
