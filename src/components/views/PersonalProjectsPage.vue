<script setup lang="ts">
import { FrGrid, FrPage } from '@feral-auth/vue-components';
import ProjectCard from '@/components/projects/ProjectCard.vue';
import { projects } from '@/data/personal-projects/projects';
</script>

<!-- Every project's card, two to a row where the screen is wide enough -->
<template>
  <fr-page title="Personal Projects">
    <fr-grid :max-columns="2">
      <project-card v-for="project in projects" :key="project.name" :project="project" />
    </fr-grid>
  </fr-page>
</template>
