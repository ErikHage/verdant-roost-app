<script setup lang="ts">
import { FrAccordion, FrAccordionPanel, FrImageGallery } from '@feral-auth/vue-components';

defineProps<{
  /** The photos, each with the caption its dialog shows */
  images: { src: string; caption: string }[];
  /** What the photos are of: the gallery dialog's title */
  label: string;
}>();
</script>

<!-- A closed "Photos (n)" panel that opens to a gallery. Nothing shows when there are no photos -->
<template>
  <fr-accordion v-if="images.length > 0">
    <fr-accordion-panel :title="`Photos (${images.length})`">
      <fr-image-gallery :images="images" :label="label" />
    </fr-accordion-panel>
  </fr-accordion>
</template>
