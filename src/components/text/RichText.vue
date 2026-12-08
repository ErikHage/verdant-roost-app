<script setup lang="ts">
import { FrStack, FrText } from '@feral-auth/vue-components';
import type { RichText } from '@/data/rich-text';

defineProps<{
  /** The prose to render: paragraphs of text and links */
  text: RichText;
}>();
</script>

<!--
  Prose from src/data, made of FrText alone: each paragraph a body1 FrText, each link an FrText
  link inside it. A link to this site goes through the router; any other opens in a new tab
-->
<template>
  <fr-stack gap="small">
    <fr-text v-for="(paragraph, p) in text" :key="p" variant="body1">
      <template v-for="(segment, s) in paragraph" :key="s">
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
    </fr-text>
  </fr-stack>
</template>
