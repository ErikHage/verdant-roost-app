import { defineConfig, mergeConfig } from 'vitest/config';
import viteConfig from './vite.config.ts';

// One timezone for every run, so date handling is tested the same way on any machine. West of
// Greenwich, where a date-only string read as UTC midnight lands on the day before. Set here
// because the test workers can't change it themselves
process.env.TZ = 'America/New_York';

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: 'jsdom',
      globals: true,
      include: ['spec/unit/**/*.spec.ts'],
      setupFiles: ['spec/setup.ts'],
      // Runs each file in its own VM context, built once per worker. Needed on a Node with Web
      // Storage on by default (26 here): its own localStorage global, undefined without
      // --localstorage-file, otherwise hides jsdom's
      pool: 'vmThreads',
      server: {
        deps: {
          // Vuetify imports its own CSS, which must go through Vite
          inline: ['vuetify'],
        },
      },
      coverage: {
        provider: 'v8',
        include: ['src/**'],
        exclude: ['src/**/*.d.ts'],
        // The page data and its logic are fully covered. Views are tested, but not to a number
        thresholds: {
          'src/data/**': { 100: true },
          'src/utils/**': { 100: true },
        },
      },
    },
  }),
);
