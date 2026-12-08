import type {
  FrAppNavigationItem,
  FrAppNavigationSection,
  FrBreadcrumbItem,
} from '@feral-auth/vue-components';

/**
 * The side drawer's sections and their links, in order, as FrAppShell takes them. A page link's
 * value is its route's name. The drawer opens the Apps links, which have an href, in a new tab
 */
export const sections: FrAppNavigationSection[] = [
  {
    items: [
      { value: 'home', title: 'Home', icon: 'mdi-home', to: '/' },
      { value: 'about-me', title: 'About Me', icon: 'mdi-account', to: '/about-me' },
      {
        value: 'professional-experience',
        title: 'Professional Experience',
        icon: 'mdi-briefcase',
        to: '/professional-experience',
      },
      {
        value: 'personal-projects',
        title: 'Personal Projects',
        icon: 'mdi-code-braces',
        to: '/personal-projects',
      },
      {
        value: 'red-white-and-brew',
        title: 'Red White & Brew',
        icon: 'mdi-glass-mug-variant',
        to: '/red-white-and-brew',
      },
    ],
  },
  {
    label: 'Reading',
    items: [
      { value: 'reading-log', title: 'Log', icon: 'mdi-book-open-variant', to: '/reading/log' },
      { value: 'reading-stats', title: 'Stats', icon: 'mdi-chart-bar', to: '/reading/stats' },
      { value: 'reading-series', title: 'Series', icon: 'mdi-bookshelf', to: '/reading/series' },
    ],
  },
  {
    label: 'Apps',
    items: [
      {
        value: 'voracious-appetite',
        title: 'Voracious Appetite',
        icon: 'mdi-silverware-fork-knife',
        href: 'https://theferalrooster.com/apps/voracious-appetite',
      },
      {
        value: 'vigilant-harvest',
        title: 'Vigilant Harvest',
        icon: 'mdi-sprout',
        href: 'https://theferalrooster.com/apps/vigilant-harvest',
      },
      {
        value: 'tic-tac-toe',
        title: 'Tic-Tac-Toe',
        icon: 'mdi-grid',
        href: 'https://theferalrooster.com/apps/tic-tac-toe',
      },
    ],
  },
];

type PageLink = FrAppNavigationItem & { to: string };

/** The links to this app's own pages, with the section each is in */
const pageLinks = sections.flatMap((section) =>
  section.items
    .filter((item): item is PageLink => typeof item.to === 'string')
    .map((link) => ({ link, section })),
);

/** The page links, longest path first, so a path under two of them finds the nearer one */
const longestFirst = pageLinks.map(({ link }) => link).sort((a, b) => b.to.length - a.to.length);

/**
 * The value of the page link the path is at, or under. Home is only ever its own path, since
 * every path is under '/'. Empty for a path under none of them
 */
export function activeViewFor(path: string): string {
  const match = longestFirst.find(
    (link) => path === link.to || (link.to !== '/' && path.startsWith(`${link.to}/`)),
  );
  return match?.value ?? '';
}

/**
 * The breadcrumbs for the path, as FrBreadcrumbs takes them: the page's section, if it has a
 * label, then the page. The section has no page of its own, so its crumb is not a link. On a
 * `small` screen, the last crumb alone. Empty for a path under no page link
 */
export function crumbsFor(path: string, small: boolean): FrBreadcrumbItem[] {
  const active = activeViewFor(path);
  const page = pageLinks.find(({ link }) => link.value === active);
  if (!page) {
    return [];
  }

  const crumbs: FrBreadcrumbItem[] = [];
  if (page.section.label) {
    crumbs.push({ title: page.section.label });
  }
  crumbs.push(
    path === page.link.to
      ? { title: page.link.title }
      : { title: page.link.title, to: page.link.to },
  );

  return small ? crumbs.slice(-1) : crumbs;
}
