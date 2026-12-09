<script setup lang="ts">
import { FrChip, FrInline } from '@feral-auth/vue-components';
import { hueFor, type Skill } from '@/data/skills';

defineProps<{
  skills: Skill[];
}>();
</script>

<!-- A row of skills as small chips, each in its group's colour. The row wraps -->
<template>
  <fr-inline gap="small" wrap>
    <fr-chip
      v-for="skill in skills"
      :key="skill"
      :label="skill"
      :color="hueFor(skill)"
      size="tag"
      variant="tonal"
    />
  </fr-inline>
</template>
