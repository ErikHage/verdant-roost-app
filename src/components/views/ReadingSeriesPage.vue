<script setup lang="ts">
import {
  FrAccordion,
  FrAccordionPanel,
  FrBackToTop,
  FrPage,
  FrTable,
} from '@feral-auth/vue-components';
import { books } from '@/data/reading/books';
import { bookRows, formatOptionalDate } from '@/utils/reading/books';
import { seriesOf } from '@/utils/reading/series';

const series = seriesOf(books).map(({ name, books: group }) => ({
  name,
  rows: bookRows(group),
}));
</script>

<!--
  One panel per series, A–Z, one open at a time. The panel title names the series, so its table
  has no Series column. The books are in the order read, so a reread follows the first reading
-->
<template>
  <fr-page title="Reading Series">
    <fr-accordion>
      <fr-accordion-panel
        v-for="group in series"
        :key="group.name"
        :title="`${group.name} (${group.rows.length})`"
      >
        <fr-table :label="group.name">
          <thead>
            <tr>
              <th scope="col">Title</th>
              <th scope="col" data-align="end">#</th>
              <th scope="col">Author</th>
              <th scope="col">Start</th>
              <th scope="col">Finish</th>
              <th scope="col" data-align="end">Days</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in group.rows" :key="row.id">
              <td>{{ row.title }}</td>
              <td data-align="end">{{ row.installment }}</td>
              <td>{{ row.author }}</td>
              <td>{{ formatOptionalDate(row.start) }}</td>
              <td>{{ formatOptionalDate(row.finish) }}</td>
              <td data-align="end">{{ row.days }}</td>
            </tr>
          </tbody>
        </fr-table>
      </fr-accordion-panel>
    </fr-accordion>

    <fr-back-to-top />
  </fr-page>
</template>
