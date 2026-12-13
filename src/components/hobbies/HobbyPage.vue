<script setup lang="ts">
import { FrBackToTop, FrImageGallery, FrPage, FrStack } from '@feral-auth/vue-components';
import RichText from '@/components/text/RichText.vue';
import type { Hobby } from '@/data/hobbies/hobbies';

defineProps<{
  hobby: Hobby;
}>();
</script>

<!--
  One hobby: its name as the page's h1, its description, then its photos, open, since they are
  the page's main content. The default slot follows the photos, such as Reading's tabs
-->
<template>
  <fr-page :title="hobby.name">
    <fr-stack>
      <rich-text :text="hobby.description" />
      <fr-image-gallery v-if="hobby.images.length > 0" :images="hobby.images" :label="hobby.name" />
      <slot />
    </fr-stack>

    <fr-back-to-top />
  </fr-page>
</template>
