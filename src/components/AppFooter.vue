<script setup lang="ts">
import AppDivider from '@/components/AppDivider.vue'
import AppText from '@/components/AppText.vue'

interface Props {
  brand: string
  note: string
}

const props = defineProps<Props>()
</script>

<template>
  <footer class="app-footer">
    <AppDivider tone="gold" />
    <strong class="app-footer__brand">{{ props.brand }}</strong>
    <AppText tone="muted" :italic="false">{{ props.note }}</AppText>
  </footer>
</template>

<style scoped>
.app-footer {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 12px;
  padding: 40px 20px;
  background-color: var(--color-bg-cream);
}

.app-footer__brand {
  font-family: var(--font-display);
  font-size: 1rem;
  color: var(--color-navy);
  letter-spacing: 0.04em;
}
</style>
