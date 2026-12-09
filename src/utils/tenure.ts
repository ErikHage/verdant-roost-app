import type { Role, YearMonth } from '@/data/professional-experience/employers';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/** '2023-06' as 'June 2023'. Reads the text only, so the result is the same in every timezone */
export function formatMonth(month: YearMonth): string {
  const [year, number] = month.split('-');
  const name = MONTHS[Number(number) - 1];

  if (!name) {
    throw new Error(`"${month}" is not a month: write it as YYYY-MM`);
  }
  return `${name} ${year}`;
}

/** A role's time held, such as 'June 2023 - Present' for a role with no end */
export function formatTenure(role: Pick<Role, 'start' | 'end'>): string {
  return `${formatMonth(role.start)} - ${role.end ? formatMonth(role.end) : 'Present'}`;
}
