import type { RichText } from '@/data/rich-text';
import type { Skill } from '@/data/skills';

type MonthNumber =
  '01' | '02' | '03' | '04' | '05' | '06' | '07' | '08' | '09' | '10' | '11' | '12';

/** A month, as 'YYYY-MM' */
export type YearMonth = `${number}-${MonthNumber}`;

/** One job title held at an employer. A role with no `end` is held now */
export interface Role {
  title: string;
  start: YearMonth;
  end?: YearMonth;
}

export interface EmployerProject {
  name: string;
  summary: RichText;
  skills: Skill[];
}

/** One card on the Professional Experience page: a job or a consulting gig */
export interface Employer {
  name: string;
  /** Under /images/logos */
  logo: string;
  /** Newest first */
  roles: Role[];
  summary: RichText;
  projects: EmployerProject[];
}

export const logos = '/images/logos';
