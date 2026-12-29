<script setup lang="ts">
interface Props {
  headers: string[]
  rows: string[][]
}

const props = defineProps<Props>()
</script>

<template>
  <div class="app-table-wrap">
    <table class="app-table">
      <thead>
        <tr>
          <th v-for="header in props.headers" :key="header">{{ header }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(row, rowIndex) in props.rows" :key="rowIndex">
          <td
            v-for="(cell, cellIndex) in row"
            :key="cellIndex"
            :data-label="props.headers[cellIndex]"
          >
            {{ cell }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.app-table-wrap {
  width: 100%;
  overflow-x: auto;
  background-color: var(--color-bg-white);
  border: 1px solid var(--color-gold-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-soft);
}

.app-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  text-align: left;
}

.app-table th,
.app-table td {
  padding: 14px 16px;
  border-bottom: 1px solid var(--color-gold-border);
  overflow-wrap: break-word;
}

.app-table th {
  font-family: var(--font-display);
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-gold-dark);
  background-color: var(--color-bg-warm);
}

.app-table td {
  color: var(--color-navy);
  font-size: 0.98rem;
}

.app-table tbody tr:last-child td {
  border-bottom: 0;
}

.app-table tbody tr {
  transition: background-color 0.2s ease;
}

.app-table tbody tr:hover {
  background-color: rgba(244, 237, 224, 0.7);
}

.app-table td:first-child {
  width: 16%;
  font-family: var(--font-display);
  font-weight: 600;
  color: var(--color-gold);
}

.app-table td:nth-child(2) {
  width: 28%;
}

@media (max-width: 640px) {
  .app-table,
  .app-table tbody,
  .app-table tr,
  .app-table td {
    display: block;
    width: 100%;
  }

  .app-table thead {
    display: none;
  }

  .app-table tbody tr {
    padding: 14px 16px;
    border-bottom: 1px solid var(--color-gold-border);
  }

  .app-table tbody tr:last-child {
    border-bottom: 0;
  }

  .app-table td {
    padding: 2px 0;
    border-bottom: 0;
    font-size: 0.95rem;
  }

  .app-table td:first-child,
  .app-table td:nth-child(2) {
    width: 100%;
  }

  .app-table td::before {
    content: attr(data-label);
    display: block;
    margin-bottom: 2px;
    font-family: var(--font-display);
    font-size: 0.7rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--color-gold-dark);
  }
}
</style>
