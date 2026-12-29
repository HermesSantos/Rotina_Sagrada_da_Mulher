<script setup lang="ts">
interface Props {
  gap: 'sm' | 'md' | 'lg'
  align: 'start' | 'center'
}

const props = defineProps<Props>()
</script>

<template>
  <div class="app-stack" :class="[`app-stack--${props.gap}`, `app-stack--${props.align}`]">
    <slot />
  </div>
</template>

<style scoped>
.app-stack {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.app-stack--sm {
  gap: 10px;
}

.app-stack--md {
  gap: 18px;
}

.app-stack--lg {
  gap: 28px;
}

.app-stack--start {
  align-items: flex-start;
  text-align: left;
}

.app-stack--center {
  align-items: center;
  text-align: center;
}
</style>
