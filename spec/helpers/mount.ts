import { mount, type ComponentMountingOptions } from '@vue/test-utils';
import { createVuetify } from 'vuetify';
import * as components from 'vuetify/components';
import * as directives from 'vuetify/directives';
import { createFeralVuetifyOptions } from '@feral-auth/vue-components';

/**
 * Mounts a component with a fresh Vuetify instance, made as the app makes it (the feral themes
 * and icons), plus any extra plugins
 */
export function mountWithPlugins<C>(component: C, options: ComponentMountingOptions<C> = {}) {
  const { global = {}, ...rest } = options;
  const vuetify = createVuetify(createFeralVuetifyOptions({ components, directives }));

  return mount(component, {
    ...rest,
    global: {
      ...global,
      plugins: [vuetify, ...(global.plugins ?? [])],
    },
  } as ComponentMountingOptions<C>);
}
