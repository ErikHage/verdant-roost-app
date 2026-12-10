<script setup lang="ts">
import {
  FrCard,
  FrImage,
  FrImageGallery,
  FrPage,
  FrSidebar,
  FrStack,
  FrText,
} from '@feral-auth/vue-components';
import RichText from '@/components/text/RichText.vue';
import { intro, logo } from '@/data/red-white-and-brew/intro';
import { photos } from '@/data/red-white-and-brew/photos';
</script>

<!--
  The logo beside the intro, then the photos. The logo is in FrSidebar's aside, where FrImage has a
  width, as on Home. Once the intro would be narrower than the logo's column, FrSidebar moves the
  logo above it, centred. The photos are the page's point, so the gallery is open on the page,
  not in a "Photos (n)" panel
-->
<template>
  <fr-page title="Red White &amp; Brew">
    <fr-stack>
      <fr-card>
        <fr-sidebar :aside-width="160">
          <template #aside>
            <fr-image
              :src="logo"
              alt="Red White &amp; Brew Beer Company logo"
              width="160"
              class="mx-auto"
            />
          </template>
          <rich-text :text="intro" />
        </fr-sidebar>
      </fr-card>

      <fr-text id="photos" variant="h6" as="h2" weight="bold">Photos</fr-text>
      <fr-image-gallery :images="photos" label="Red White &amp; Brew" />
    </fr-stack>
  </fr-page>
</template>
