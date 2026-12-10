<script setup lang="ts">
import { FrPage, FrStack, FrText } from '@feral-auth/vue-components';
</script>

<!--
  Any path that no route matches, with the old site's wording. nginx answers every path with
  index.html, so this page is all a visitor sees for a wrong link. App.vue names the window
-->
<template>
  <fr-page title="Page Not Found">
    <fr-stack>
      <fr-text>Sorry, that page doesn't exist.</fr-text>
      <fr-text to="/">Back to the homepage</fr-text>
    </fr-stack>
  </fr-page>
</template>
