<script setup lang="ts">
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { useDisplay } from 'vuetify';
import {
  FrAppShell,
  FrBreadcrumbs,
  FrIconBtn,
  FrText,
  FrTooltip,
} from '@feral-auth/vue-components';
import { activeViewFor, crumbsFor, sections } from '@/utils/navigation';

const route = useRoute();
const { smAndDown } = useDisplay();

const activeView = computed(() => activeViewFor(route.path));

// Below the shell's small-screen breakpoint, the toolbar has room for the last crumb alone
const crumbs = computed(() => crumbsFor(route.path, smAndDown.value));

// A path under no drawer link names no window title, so the Not Found page names its own
const viewTitle = computed(() => (route.name === 'not-found' ? 'Page Not Found' : ''));

const year = new Date().getFullYear();
</script>

<!--
  FrAppShell on every page: the side drawer, and the toolbar with the command palette and the
  theme menu. There's no login, so no user menu. The drawer reads "Feral" over the site's owner.
  The window is named "<page link> - Erik Hage", from index.html's title
-->
<template>
  <fr-app-shell
    title="Feral"
    subtitle="Erik Hage"
    storage-prefix="verdant-roost"
    :sections="sections"
    :active-view="activeView"
    :view-title="viewTitle"
  >
    <template #toolbar-start>
      <fr-breadcrumbs
        :items="crumbs"
        density="compact"
        class="pa-0 text-no-wrap overflow-hidden"
        style="min-width: 0"
      />
    </template>

    <!-- Where the old site's navbar had them. FrIconBtn's label is read out but not shown, so
         each has a tooltip with the same text -->
    <template #toolbar-actions>
      <fr-tooltip text="GitHub">
        <fr-icon-btn
          icon="mdi-github"
          label="GitHub"
          href="https://github.com/ErikHage"
          target="_blank"
          rel="noopener noreferrer"
        />
      </fr-tooltip>
      <fr-tooltip text="LinkedIn">
        <fr-icon-btn
          icon="mdi-linkedin"
          label="LinkedIn"
          href="https://www.linkedin.com/in/erik-hage-9553a642/"
          target="_blank"
          rel="noopener noreferrer"
        />
      </fr-tooltip>
    </template>

    <router-view />

    <template #footer>
      <fr-text variant="caption" align="center" muted>&copy; {{ year }} TheFeralRooster</fr-text>
    </template>
  </fr-app-shell>
</template>
