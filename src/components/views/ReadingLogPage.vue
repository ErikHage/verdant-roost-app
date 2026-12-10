<script setup lang="ts">
import { ref } from 'vue';
import {
  FrBackToTop,
  FrDataTable,
  FrPage,
  FrTextField,
  type FrDataTableColumn,
} from '@feral-auth/vue-components';
import { books } from '@/data/reading/books';
import { bookRows, formatOptionalDate } from '@/utils/reading/books';

const rows = bookRows(books);
const search = ref<string | null>('');

const columns: FrDataTableColumn[] = [
  { key: 'title', label: 'Title' },
  { key: 'installment', label: '#', align: 'end' },
  { key: 'author', label: 'Author' },
  { key: 'start', label: 'Start' },
  { key: 'finish', label: 'Finish' },
  { key: 'days', label: 'Days', align: 'end' },
];
</script>

<!--
  Every book, newest start first. The rows keep their dates as ISO text so that the Start and
  Finish columns sort by date; the cells show them as 'Nov 5, 2011'. The search matches the
  column values only, so it finds a title or an author, not a series
-->
<template>
  <fr-page title="Reading Log">
    <fr-data-table
      :columns="columns"
      :items="rows"
      :search="search ?? ''"
      :sort-by="{ key: 'start', order: 'desc' }"
      :page-size="25"
      empty-text="No books match"
      label="Reading log"
    >
      <template #top>
        <fr-text-field v-model="search" label="Search" type="search" icon="mdi-magnify" clearable />
      </template>
      <template #cell.start="{ item }">{{ formatOptionalDate(item.start) }}</template>
      <template #cell.finish="{ item }">{{ formatOptionalDate(item.finish) }}</template>
    </fr-data-table>

    <fr-back-to-top />
  </fr-page>
</template>
