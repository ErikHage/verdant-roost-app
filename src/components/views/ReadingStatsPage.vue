<script setup lang="ts">
import { FrPage, FrStack, FrTable, FrText } from '@feral-auth/vue-components';
import { books } from '@/data/reading/books';
import { today } from '@/utils/reading/dates';
import { booksPerYear, readingStats } from '@/utils/reading/stats';

// The average runs to the day the page is opened, so it is worked out here, not in the data
const stats = readingStats(books, today());
const years = booksPerYear(books);
</script>

<!-- Four key/value rows, then the books finished in each year, newest year first -->
<template>
  <fr-page title="Reading Stats">
    <fr-stack>
      <fr-table label="Reading stats">
        <tbody>
          <tr v-for="stat in stats" :key="stat.label">
            <th scope="row">{{ stat.label }}</th>
            <td>{{ stat.value }}</td>
          </tr>
        </tbody>
      </fr-table>

      <fr-text id="books-per-year" variant="h6" as="h2" weight="bold">Books per Year</fr-text>
      <fr-table label="Books per year">
        <thead>
          <tr>
            <th scope="col">Year</th>
            <th scope="col" data-align="end">Books</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in years" :key="row.year">
            <td>{{ row.year }}</td>
            <td data-align="end">{{ row.count }}</td>
          </tr>
        </tbody>
      </fr-table>
    </fr-stack>
  </fr-page>
</template>
