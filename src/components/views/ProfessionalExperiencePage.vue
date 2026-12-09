<script setup lang="ts">
import { FrBackToTop, FrPage, FrStack, FrText } from '@feral-auth/vue-components';
import EmployerCard from '@/components/experience/EmployerCard.vue';
import { gigs } from '@/data/professional-experience/gigs';
import { jobs } from '@/data/professional-experience/jobs';
</script>

<!--
  Two sections, each an h2 with an id that a link can scroll to, and a card per job or gig. The
  TCNJ jobs share a name, so a card's key is its place in the list
-->
<template>
  <fr-page title="Professional Experience">
    <fr-stack>
      <fr-text id="full-time" variant="h6" as="h2" weight="bold">Full Time Jobs</fr-text>
      <employer-card v-for="(job, i) in jobs" :key="i" :employer="job" />

      <fr-text id="gigs" variant="h6" as="h2" weight="bold">Consulting Gigs / Side Work</fr-text>
      <employer-card v-for="(gig, i) in gigs" :key="i" :employer="gig" />
    </fr-stack>

    <fr-back-to-top />
  </fr-page>
</template>
