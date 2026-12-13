<script setup lang="ts">
import { ref } from 'vue';
import { FrTabs } from '@feral-auth/vue-components';
import HobbyPage from '@/components/hobbies/HobbyPage.vue';
import ReadingLog from '@/components/reading/ReadingLog.vue';
import ReadingSeries from '@/components/reading/ReadingSeries.vue';
import ReadingStats from '@/components/reading/ReadingStats.vue';
import type { Hobby } from '@/data/hobbies/hobbies';

defineProps<{
  hobby: Hobby;
}>();

const tabs = [
  { label: 'Log', value: 'log' },
  { label: 'Stats', value: 'stats' },
  { label: 'Series', value: 'series' },
];

// The tab is not in the page's path, so each visit opens on the log
const tab = ref('log');
</script>

<!--
  The Reading hobby's page, with the reading log, its stats and its series as tabs. The tabs are
  small, so all three fit on a phone
-->
<template>
  <hobby-page :hobby="hobby">
    <fr-tabs v-model="tab" :options="tabs" label="Reading" size="small">
      <reading-log v-if="tab === 'log'" />
      <reading-stats v-else-if="tab === 'stats'" />
      <reading-series v-else />
    </fr-tabs>
  </hobby-page>
</template>
