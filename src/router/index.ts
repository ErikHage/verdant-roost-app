import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';

import AboutMePage from '@/components/views/AboutMePage.vue';
import HomePage from '@/components/views/HomePage.vue';
import NotFoundPage from '@/components/views/NotFoundPage.vue';
import PersonalProjectsPage from '@/components/views/PersonalProjectsPage.vue';
import ProfessionalExperiencePage from '@/components/views/ProfessionalExperiencePage.vue';
import ReadingLogPage from '@/components/views/ReadingLogPage.vue';
import ReadingSeriesPage from '@/components/views/ReadingSeriesPage.vue';
import ReadingStatsPage from '@/components/views/ReadingStatsPage.vue';
import RedWhiteAndBrewPage from '@/components/views/RedWhiteAndBrewPage.vue';

// The old site's paths, kept so that links to it and its sitemap still work. Each name is its
// drawer link's value
// The toolbar's height, and 16px more so the heading does not touch it
const SECTION_OFFSET = 88;

export const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: HomePage },
  { path: '/about-me', name: 'about-me', component: AboutMePage },
  {
    path: '/professional-experience',
    name: 'professional-experience',
    component: ProfessionalExperiencePage,
  },
  { path: '/personal-projects', name: 'personal-projects', component: PersonalProjectsPage },
  { path: '/red-white-and-brew', name: 'red-white-and-brew', component: RedWhiteAndBrewPage },
  { path: '/reading/log', name: 'reading-log', component: ReadingLogPage },
  { path: '/reading/stats', name: 'reading-stats', component: ReadingStatsPage },
  { path: '/reading/series', name: 'reading-series', component: ReadingSeriesPage },
  { path: '/:pathMatch(.*)*', name: 'not-found', component: NotFoundPage },
];

const router = createRouter({
  history: createWebHistory('/'),
  routes,
  // Back and forward return to where the page was. A link to a section, such as
  // /about-me#hobbies, scrolls to its heading, below FrAppShell's 72px toolbar, which would
  // otherwise cover it. Any other link starts at the top
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    }
    if (to.hash) {
      return { el: to.hash, top: SECTION_OFFSET };
    }
    return { top: 0 };
  },
});

export default router;
