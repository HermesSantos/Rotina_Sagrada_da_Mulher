<script setup lang="ts">
interface Props {
  columns: '2' | '3'
}

const props = defineProps<Props>()
</script>

<template>
  <div class="app-grid" :class="`app-grid--${props.columns}`">
    <slot />
  </div>
</template>

<style scoped>
.app-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
  width: 100%;
}

@media (min-width: 768px) {
  .app-grid--2 {
    grid-template-columns: 1fr 1fr;
  }

  .app-grid--3 {
    grid-template-columns: 1fr 1fr 1fr;
  }
}
</style>
