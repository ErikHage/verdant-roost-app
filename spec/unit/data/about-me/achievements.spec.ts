import { achievements } from '@/data/about-me/achievements';
import { linksIn, plainText } from '@/utils/rich-text';

describe('achievements', () => {
  it('lists the 6 achievements, in the old order', () => {
    expect(achievements.map((a) => a.name)).toEqual([
      'Engineer-in-Training Certification',
      'New Jersey Outstanding Scholar Recruitment Program (OSRP) scholarship',
      'Edward J. Bloustein Distinguished Scholar',
      'First place, IEEE Gold: Region 1 student paper and presentation competition (2009)',
      'Gender and breathing route modulate cardio-respiratory variability in humans',
      'Exercise modulation of cardiorespiratory variability in humans',
    ]);
  });

  it('gives each paper its journal, role and abstract, one paragraph each', () => {
    const papers = achievements.slice(4);

    expect(papers.map((a) => plainText(a.description))).toEqual([
      [
        'Published in: Respiratory Physiology & Neurobiology 166 (2009) 87-94',
        'Role: researcher and author',
        'Link to Abstract',
      ],
      [
        'Published in: Respiratory Physiology & Neurobiology 172 (2010) 72-80',
        'Role: researcher',
        'Link to Abstract',
      ],
    ]);
    expect(papers.flatMap((a) => linksIn(a.description))).toEqual([
      { text: 'Link to Abstract', url: 'https://pubmed.ncbi.nlm.nih.gov/19429524/' },
      { text: 'Link to Abstract', url: 'https://pubmed.ncbi.nlm.nih.gov/20452468/' },
    ]);
  });
});
