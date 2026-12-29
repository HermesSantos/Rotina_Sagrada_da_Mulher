<script setup lang="ts">
interface Props {
  tone: 'gold' | 'light'
}

const props = defineProps<Props>()
</script>

<template>
  <div class="app-divider" :class="`app-divider--${props.tone}`" aria-hidden="true">
    <span class="app-divider__line" />
    <span class="app-divider__diamond" />
    <span class="app-divider__line" />
  </div>
</template>

<style scoped>
.app-divider {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  max-width: 220px;
}

.app-divider__line {
  flex: 1;
  height: 1px;
  background-color: var(--color-gold-border);
}

.app-divider__diamond {
  width: 8px;
  height: 8px;
  background-color: var(--color-gold);
  transform: rotate(45deg);
}

.app-divider--light .app-divider__line {
  background-color: rgba(232, 201, 122, 0.45);
}

.app-divider--light .app-divider__diamond {
  background-color: var(--color-gold-light);
}
</style>
