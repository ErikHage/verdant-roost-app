<script setup lang="ts">
import { FrText } from '@feral-auth/vue-components';
import type { RichTextParagraph } from '@/data/rich-text';

defineProps<{
  /** The runs of text and links of one paragraph or list item */
  segments: RichTextParagraph;
}>();
</script>

<!--
  The inside of a paragraph or list item, for RichText. A link to this site goes through the
  router; any other opens in a new tab
-->
<template>
  <template v-for="(segment, s) in segments" :key="s">
    <template v-if="typeof segment === 'string'">{{ segment }}</template>
    <fr-text
      v-else-if="'url' in segment"
      as="a"
      :href="segment.url"
      target="_blank"
      rel="noopener noreferrer"
      >{{ segment.text }}</fr-text
    >
    <fr-text v-else :to="segment.to">{{ segment.text }}</fr-text>
  </template>
</template>
