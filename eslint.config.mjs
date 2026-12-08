import js from '@eslint/js';
import pluginVue from 'eslint-plugin-vue';
import { vueTsConfigs, withVueTs } from '@vue/eslint-config-typescript';
import prettier from 'eslint-config-prettier';
import globals from 'globals';

// The rules of @feral-auth/vue-components, which this app is built from
export default withVueTs(
  {
    ignores: ['dist/', 'coverage/'],
  },
  js.configs.recommended,
  pluginVue.configs['flat/recommended'],
  vueTsConfigs.recommended,
  {
    rules: {
      // Every tag in a template is kebab-case, whether it's registered globally or imported
      'vue/component-name-in-template-casing': [
        'error',
        'kebab-case',
        { registeredComponentsOnly: false },
      ],
      // FrDataTable's cell and header slots are named with a dot (#item.actions), as Vuetify's
      // are; without this the rule reads the dot as a directive modifier
      'vue/valid-v-slot': ['error', { allowModifiers: true }],
    },
  },
  {
    files: ['src/**'],
    languageOptions: { globals: { ...globals.browser } },
  },
  {
    files: ['*.config.*', 'tools/**'],
    languageOptions: { globals: { ...globals.node } },
  },
  // Vitest's globals (describe, it, expect, vi), as vitest.config.ts turns on. The image tool's
  // specs run Node too
  {
    files: ['spec/**'],
    languageOptions: { globals: { ...globals.browser, ...globals.node, ...globals.vitest } },
  },
  // Last, so formatting is Prettier's alone
  prettier,
);
