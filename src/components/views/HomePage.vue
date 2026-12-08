<script setup lang="ts">
import { FrImage, FrPage, FrSidebar, FrStack } from '@feral-auth/vue-components';
import ProjectCard from '@/components/projects/ProjectCard.vue';
import RichText from '@/components/text/RichText.vue';
import { intro } from '@/data/home/intro';
import { randomProject } from '@/utils/projects';

// Picked once each time the page mounts, so each visit can show another
const project = randomProject();
</script>

<!--
  The photo beside the welcome and one project at random. The photo is at most 300px wide, which
  is about 400px tall. Once the text would be narrower than the photo's column, FrSidebar moves
  the photo above it, centred
-->
<template>
  <fr-page title="Personal Website of Erik B. Hage">
    <fr-sidebar :aside-width="300">
      <template #aside>
        <fr-image src="/images/erik.jpg" alt="Photo of Erik" width="300" class="mx-auto" />
      </template>

      <fr-stack>
        <rich-text :text="intro" />
        <project-card :project="project" />
      </fr-stack>
    </fr-sidebar>
  </fr-page>
</template>
