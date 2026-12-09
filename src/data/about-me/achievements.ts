import type { RichText } from '@/data/rich-text';

export interface Achievement {
  name: string;
  /** Empty when the name says it all */
  description: RichText;
}

/** The About Me page's Achievements section, in the old site's order */
export const achievements: Achievement[] = [
  {
    name: 'Engineer-in-Training Certification',
    description: [['NJ License No. EIT-00113']],
  },
  {
    name: 'New Jersey Outstanding Scholar Recruitment Program (OSRP) scholarship',
    description: [],
  },
  {
    name: 'Edward J. Bloustein Distinguished Scholar',
    description: [],
  },
  {
    name: 'First place, IEEE Gold: Region 1 student paper and presentation competition (2009)',
    description: [],
  },
  {
    name: 'Gender and breathing route modulate cardio-respiratory variability in humans',
    description: [
      ['Published in: Respiratory Physiology & Neurobiology 166 (2009) 87-94'],
      ['Role: researcher and author'],
      [{ text: 'Link to Abstract', url: 'https://pubmed.ncbi.nlm.nih.gov/19429524/' }],
    ],
  },
  {
    name: 'Exercise modulation of cardiorespiratory variability in humans',
    description: [
      ['Published in: Respiratory Physiology & Neurobiology 172 (2010) 72-80'],
      ['Role: researcher'],
      [{ text: 'Link to Abstract', url: 'https://pubmed.ncbi.nlm.nih.gov/20452468/' }],
    ],
  },
];
