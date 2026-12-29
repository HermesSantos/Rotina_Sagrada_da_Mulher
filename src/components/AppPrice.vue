<script setup lang="ts">
import type { Price } from '@/types/landing'

interface Props {
  price: Price
  tone: 'dark' | 'light'
}

const props = defineProps<Props>()
</script>

<template>
  <div class="app-price" :class="`app-price--${props.tone}`">
    <span class="app-price__label">{{ props.price.label }}</span>
    <strong class="app-price__full">{{ props.price.full }}</strong>
    <span class="app-price__note">{{ props.price.note }}</span>
  </div>
</template>

<style scoped>
.app-price {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.app-price__label {
  font-size: 0.9rem;
  font-weight: 500;
  color: var(--color-text-muted);
}

.app-price__full {
  font-family: var(--font-display);
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  line-height: 1.1;
  color: var(--color-gold);
}

.app-price__note {
  font-size: 0.95rem;
  font-weight: 500;
  color: var(--color-navy);
}

.app-price--light .app-price__label {
  color: rgba(251, 248, 242, 0.75);
}

.app-price--light .app-price__full {
  color: var(--color-gold-light);
}

.app-price--light .app-price__note {
  color: var(--color-text-light);
}
</style>
