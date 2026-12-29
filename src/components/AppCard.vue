<script setup lang="ts">
interface Props {
  variant: 'plain' | 'elevated' | 'glass' | 'navy'
}

const props = defineProps<Props>()
</script>

<template>
  <article class="app-card" :class="`app-card--${props.variant}`">
    <slot />
  </article>
</template>

<style scoped>
.app-card {
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;
  padding: 22px 20px;
  border-radius: var(--radius-md);
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease;
}

.app-card--plain {
  background-color: var(--color-bg-white);
  border: 1px solid var(--color-gold-border);
}

.app-card--elevated {
  background-color: rgba(251, 248, 242, 0.78);
  backdrop-filter: blur(8px);
  border: 1px solid var(--color-gold-border);
  box-shadow: var(--shadow-soft);
}

.app-card--elevated:hover {
  transform: translateY(-3px);
  border-color: var(--color-gold);
}

.app-card--glass {
  max-width: 720px;
  margin: 0 auto;
  background-color: rgba(255, 255, 255, 0.04);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(232, 201, 122, 0.35);
}

.app-card--navy {
  background: linear-gradient(160deg, var(--color-navy) 0%, var(--color-navy-dark) 100%);
  border: 1px solid rgba(232, 201, 122, 0.35);
  color: var(--color-text-light);
}

@media (min-width: 768px) {
  .app-card {
    padding: 28px 24px;
  }
}
</style>
