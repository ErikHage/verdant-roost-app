<script setup lang="ts">
import {
  FrAccordion,
  FrAccordionPanel,
  FrCard,
  FrImage,
  FrInline,
  FrSidebar,
  FrStack,
  FrText,
} from '@feral-auth/vue-components';
import SkillChips from '@/components/skills/SkillChips.vue';
import RichText from '@/components/text/RichText.vue';
import type { Employer } from '@/data/professional-experience/employers';
import { formatTenure } from '@/utils/tenure';

defineProps<{
  employer: Employer;
}>();
</script>

<!--
  One job or gig: the employer's name as the card's h3 title, its logo beside a row per job title
  (the tenure muted at the end of the row) and the summary, then its projects in an accordion that
  opens one at a time. Three names are too long for a phone, so the title wraps rather than ending
  in an ellipsis. The logo is shown whole in FrSidebar's aside, as on About Me: FrImage has no
  width of its own in a flex row, and FrAvatar crops wide logos to a square
-->
<template>
  <fr-card :title="employer.name" :heading-level="3" wrap-title>
    <fr-stack>
      <fr-sidebar :aside-width="80">
        <template #aside>
          <fr-image :src="employer.logo" :alt="`${employer.name} logo`" width="80" />
        </template>
        <fr-stack>
          <fr-stack gap="small">
            <fr-inline
              v-for="role in employer.roles"
              :key="role.start"
              justify="space-between"
              gap="small"
              wrap
            >
              <fr-text variant="subtitle1">{{ role.title }}</fr-text>
              <fr-text variant="body2" muted>{{ formatTenure(role) }}</fr-text>
            </fr-inline>
          </fr-stack>
          <rich-text :text="employer.summary" />
        </fr-stack>
      </fr-sidebar>

      <fr-accordion v-if="employer.projects.length > 0">
        <fr-accordion-panel
          v-for="project in employer.projects"
          :key="project.name"
          :title="project.name"
        >
          <fr-stack>
            <rich-text :text="project.summary" />
            <skill-chips :skills="project.skills" />
          </fr-stack>
        </fr-accordion-panel>
      </fr-accordion>
    </fr-stack>
  </fr-card>
</template>
