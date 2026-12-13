<script setup lang="ts">
import {
  FrBackToTop,
  FrCard,
  FrImage,
  FrPage,
  FrSidebar,
  FrStack,
  FrText,
} from '@feral-auth/vue-components';
import PhotosPanel from '@/components/images/PhotosPanel.vue';
import RichText from '@/components/text/RichText.vue';
import { achievements } from '@/data/about-me/achievements';
import { education } from '@/data/about-me/education';
import { hobbies } from '@/data/about-me/hobbies';
import { summary } from '@/data/about-me/summary';
</script>

<!--
  The summary, then three sections, each an h2 with an id that a link can scroll to, such as
  Home's /about-me#hobbies. Each school, achievement and hobby is a card with an h3 title. A
  school's title and degree wrap on a phone rather than ending in an ellipsis. An achievement's
  name is an h3 in the card's body, where it wraps: as the card's title, with wrap-title, a card
  of a name alone is padded 24px above it and 12px below. A school's logo is shown whole, beside
  the text in FrSidebar's aside: FrImage has no width of its own in a flex row, and FrAvatar
  crops the wide logos to a square
-->
<template>
  <fr-page title="About Me">
    <fr-stack>
      <fr-card title="Summary" :heading-level="2">
        <rich-text :text="summary" />
      </fr-card>

      <fr-text id="education" variant="h6" as="h2" weight="bold">Education</fr-text>
      <fr-card
        v-for="school in education"
        :key="school.name"
        :title="school.name"
        :subtitle="school.degree"
        :heading-level="3"
        wrap-title
      >
        <template #title-end>
          <fr-text variant="body2" muted>{{ school.completed }}</fr-text>
        </template>
        <fr-sidebar :aside-width="80">
          <template #aside>
            <fr-image :src="school.logo" :alt="`${school.name} logo`" width="80" />
          </template>
          <fr-stack gap="small">
            <fr-text v-if="school.accolades" italic>{{ school.accolades }}</fr-text>
            <rich-text :text="school.description" />
          </fr-stack>
        </fr-sidebar>
      </fr-card>

      <fr-text id="achievements" variant="h6" as="h2" weight="bold">Achievements</fr-text>
      <fr-card v-for="achievement in achievements" :key="achievement.name">
        <fr-stack gap="small">
          <fr-text variant="h6" as="h3">{{ achievement.name }}</fr-text>
          <rich-text v-if="achievement.description.length > 0" :text="achievement.description" />
        </fr-stack>
      </fr-card>

      <fr-text id="hobbies" variant="h6" as="h2" weight="bold">Hobbies</fr-text>
      <fr-card v-for="hobby in hobbies" :key="hobby.name" :title="hobby.name" :heading-level="3">
        <fr-stack>
          <rich-text :text="hobby.description" />
          <photos-panel :images="hobby.images" :label="hobby.name" />
        </fr-stack>
      </fr-card>
    </fr-stack>

    <fr-back-to-top />
  </fr-page>
</template>
