<script setup lang="ts">
interface Props {
  value: string
  tone: 'gold' | 'light'
}

const props = defineProps<Props>()
</script>

<template>
  <div class="app-badge" :class="`app-badge--${props.tone}`">
    <span class="app-badge__line" />
    <span class="app-badge__pill">{{ props.value }}</span>
    <span class="app-badge__line" />
  </div>
</template>

<style scoped>
.app-badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.app-badge__line {
  width: 28px;
  height: 1px;
  background-color: var(--color-gold-border);
}

.app-badge__pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 44px;
  padding: 2px 12px;
  border: 1px solid var(--color-gold);
  border-radius: var(--radius-pill);
  font-family: var(--font-display);
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--color-gold);
}

.app-badge--light .app-badge__line {
  background-color: rgba(232, 201, 122, 0.45);
}

.app-badge--light .app-badge__pill {
  border-color: var(--color-gold-light);
  color: var(--color-gold-light);
}
</style>
