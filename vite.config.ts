import { fileURLToPath } from 'node:url';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';
import vuetify from 'vite-plugin-vuetify';

export default defineConfig({
  // Served at the domain's root, so the old site's paths still work
  base: '/',
  plugins: [vue(), vuetify({ autoImport: true })],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Vuetify 4's upgrade guide: pre-bundle the overlay stack, or the dev server can serve two
  // copies of it and an overlay opens behind another. FrAppShell's menus and command palette
  // use it, and FrTooltip does
  optimizeDeps: {
    include: [
      'vuetify/components/VOverlay',
      'vuetify/components/VDialog',
      'vuetify/components/VMenu',
      'vuetify/components/VTooltip',
    ],
  },
});
