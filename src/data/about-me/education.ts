import type { RichText } from '@/data/rich-text';

export interface School {
  name: string;
  /** Under /images/logos */
  logo: string;
  degree: string;
  /** When the course finished, as written on the card */
  completed: string;
  /** Honours, shown in italics above the description */
  accolades?: string;
  description: RichText;
}

const logos = '/images/logos';

/** The About Me page's Education section, most recent first */
export const education: School[] = [
  {
    name: 'FDM Academy',
    logo: `${logos}/fdm_logo.jpg`,
    degree: 'Java Developer Training',
    completed: 'May 2013',
    description: [
      [
        'Intensive four-month training program covering shell scripting, SQL, and Java ' +
          'development.',
      ],
    ],
  },
  {
    name: 'Boston University',
    logo: `${logos}/boston_university_logo.png`,
    degree: 'Master of Engineering in Biomedical Engineering',
    completed: 'January 2011',
    description: [
      [
        'One year engineering degree focusing on biomedical coursework, the healthcare industry, ' +
          'and manufacturing processes.',
      ],
      ['Major projects:'],
      {
        list: [
          ['Processed raw medical imaging data into visual representations using Mathcad'],
          ['Modeled the branching structure of the human airways using MATLAB'],
        ],
      },
    ],
  },
  {
    name: 'The College of New Jersey',
    logo: `${logos}/tcnj_logo.jpg`,
    degree: 'Bachelor of Science in Biomedical Engineering',
    completed: 'May 2009',
    accolades: 'Cum Laude, Dean’s List',
    description: [
      ['Four year engineering degree focusing on mechanical and biomedical coursework.'],
      ['Major projects:'],
      {
        list: [
          ['Designed and constructed a 3 ounce cantilever beam that supported 75 lbs. of load'],
          [
            'Wrote MATLAB program to calculate principal stresses at any given height for a ' +
              'concrete tower',
          ],
          ['Created an optimization algorithm to calculate muscle forces acting on a bone'],
          ['Designed an experiment to measure viscous forces using a simple counterweight system'],
          [
            'Senior Project: A Pressure Controlled, Hand-Assistive Exoskeleton for Actuated ' +
              'Pinch and Grasp',
          ],
        ],
      },
    ],
  },
];
