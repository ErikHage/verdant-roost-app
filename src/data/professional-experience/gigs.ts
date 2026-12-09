import { logos, type Employer } from './employers';

/** The Consulting Gigs / Side Work section, newest first start first */
export const gigs: Employer[] = [
  {
    name: 'Red White & Brew Beer Company',
    logo: `${logos}/rwab_logo.jpeg`,
    roles: [{ title: 'Software Engineer', start: '2016-07', end: '2025-02' }],
    summary: [
      [
        "Designed, developed, hosted, and maintained the company's website as well as software " +
          'to track production, streamline sales, notify users of regulatory requirements, and ' +
          'generate regulatory and tax reports.',
      ],
    ],
    projects: [
      {
        name: 'Company Website',
        summary: [
          [
            'A website for a new brewing company, written in NodeJS on the Express framework, ' +
              'using Bootstrap 3, deployed as a Docker image, with MySQL persistence. The ' +
              'application is hosted on a cloud server and content is accessed through a reverse ' +
              'proxy.',
          ],
        ],
        skills: [
          'HTML5',
          'CSS3',
          'Bootstrap',
          'JQuery',
          'NodeJS',
          'Express',
          'MySQL',
          'Nginx',
          'Docker',
          'Digital Ocean',
        ],
      },
      {
        name: 'Authentication and Authorization',
        summary: [
          [
            'Developed highly secure authentication and authorization systems to control access ' +
              'to different tools.',
          ],
        ],
        skills: ['HTML5', 'NodeJS', 'JQuery'],
      },
      {
        name: 'Digital Taplist',
        summary: [
          [
            'Digitized tap list as a web page, and built an admin tool to allow authorized bar ' +
              'staff to control it in real time.',
          ],
        ],
        skills: ['HTML5', 'NodeJS', 'MySQL'],
      },
      {
        name: 'Production Tracking Tooling',
        summary: [
          [
            'Implemented keg tracking and beer inventory tools to assist in sales, production, ' +
              'and regulatory reporting.',
          ],
        ],
        skills: ['HTML5', 'NodeJS', 'MySQL', 'JQuery'],
      },
      {
        name: 'Event Management Tooling',
        summary: [
          [
            'Created event management tool to allow event coordinator to track customer event ' +
              'requests and schedule private parties, space rentals, and public events.',
          ],
        ],
        skills: ['HTML5', 'NodeJS', 'MySQL', 'JQuery'],
      },
    ],
  },
  {
    name: 'Cannonball Company',
    logo: `${logos}/cannonball_company_logo.jpg`,
    roles: [{ title: 'Software Engineer', start: '2014-12', end: '2015-05' }],
    summary: [['Developed a desktop application for a hunting outfitter in North Dakota.']],
    projects: [
      {
        name: 'Habitat Tracker',
        summary: [
          [
            'App tracks bird harvests by location, date, and group size, and allows flexible ' +
              'querying of stored data to generate real-time reports for earnings distribution ' +
              'to land owners.',
          ],
        ],
        skills: ['C#', 'SQLite'],
      },
    ],
  },
];
