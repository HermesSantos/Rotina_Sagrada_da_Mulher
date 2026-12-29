<script setup lang="ts">
interface Props {
  align: 'start' | 'center'
}

const props = defineProps<Props>()
</script>

<template>
  <div class="app-row" :class="`app-row--${props.align}`">
    <slot />
  </div>
</template>

<style scoped>
.app-row {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  width: 100%;
}

.app-row--start {
  align-items: center;
  justify-content: flex-start;
}

.app-row--center {
  align-items: center;
  justify-content: center;
}
</style>
