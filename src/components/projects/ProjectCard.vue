<script setup lang="ts">
import { computed } from 'vue';
import {
  FrAccordion,
  FrAccordionPanel,
  FrCard,
  FrChip,
  FrIconBtn,
  FrImageGallery,
  FrInline,
  FrStack,
  FrTooltip,
} from '@feral-auth/vue-components';
import RichText from '@/components/text/RichText.vue';
import type { Project, ProjectLinkKind } from '@/data/personal-projects/projects';
import { hueFor } from '@/data/skills';

const props = defineProps<{
  project: Project;
}>();

// Each kind of link's button: the icon, and the text its tooltip shows
const LINKS: Record<ProjectLinkKind, { icon: string; label: string }> = {
  app: { icon: 'mdi-open-in-new', label: 'Open App' },
  code: { icon: 'mdi-github', label: 'See Code' },
  npm: { icon: 'mdi-npm', label: 'See on npm' },
};

const title = computed(() =>
  props.project.retired ? `${props.project.name} (retired)` : props.project.name,
);
</script>

<!--
  One project: its name and link buttons, its summary, its skills as chips, and its photos (if
  any) in a closed panel. Its title is an h2, under the page's h1. FrIconBtn's label is read out
  but not shown, so each button has a tooltip; the label adds the project's name, since each card
  has the same buttons
-->
<template>
  <fr-card :title="title" :heading-level="2">
    <template #header-end>
      <fr-inline gap="small">
        <fr-tooltip v-for="link in project.links" :key="link.url" :text="LINKS[link.kind].label">
          <fr-icon-btn
            :icon="LINKS[link.kind].icon"
            :label="`${LINKS[link.kind].label}: ${project.name}`"
            :href="link.url"
            target="_blank"
            rel="noopener noreferrer"
          />
        </fr-tooltip>
      </fr-inline>
    </template>

    <fr-stack>
      <rich-text :text="project.summary" />

      <fr-inline gap="small" wrap>
        <fr-chip
          v-for="skill in project.skills"
          :key="skill"
          :label="skill"
          :color="hueFor(skill)"
          size="tag"
          variant="tonal"
        />
      </fr-inline>

      <fr-accordion v-if="project.images.length > 0">
        <fr-accordion-panel :title="`Photos (${project.images.length})`">
          <fr-image-gallery :images="project.images" :label="project.name" />
        </fr-accordion-panel>
      </fr-accordion>
    </fr-stack>
  </fr-card>
</template>
