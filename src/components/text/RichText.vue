<script setup lang="ts">
import { FrIcon, FrInline, FrStack, FrText } from '@feral-auth/vue-components';
import RichTextSegments from '@/components/text/RichTextSegments.vue';
import type { RichText } from '@/data/rich-text';
import { isList } from '@/utils/rich-text';

defineProps<{
  /** The prose to render: paragraphs and lists of text and links */
  text: RichText;
}>();
</script>

<!--
  Prose from src/data, made of Fr* components alone: each paragraph a body1 FrText, each list a
  stack of rows, each a primary chevron beside the item's text. The roles make it a list to
  assistive tech. Not FrList: its icon centres on an item that wraps, away from the first line.
  Blocks are 12px apart and list items 4px: Fr* text has no margin of its own, so the gaps are
  the only spacing
-->
<template>
  <fr-stack>
    <template v-for="(block, b) in text" :key="b">
      <fr-stack v-if="isList(block)" gap="small" role="list">
        <fr-inline
          v-for="(item, i) in block.list"
          :key="i"
          gap="small"
          align="start"
          role="listitem"
        >
          <fr-icon icon="mdi-chevron-right" color="primary" />
          <fr-text variant="body1" as="div"><rich-text-segments :segments="item" /></fr-text>
        </fr-inline>
      </fr-stack>
      <fr-text v-else variant="body1"><rich-text-segments :segments="block" /></fr-text>
    </template>
  </fr-stack>
</template>
