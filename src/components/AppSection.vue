<script setup lang="ts">
interface Props {
  variant: 'cream' | 'white' | 'navy'
  align: 'start' | 'center'
}

const props = defineProps<Props>()
</script>

<template>
  <section class="app-section" :class="[`app-section--${props.variant}`, `app-section--${props.align}`]">
    <div class="app-section__container">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.app-section {
  padding: 64px 20px;
}

.app-section--cream {
  background-color: transparent;
}

.app-section--white {
  background-color: var(--color-bg-white);
  border-top: 1px solid var(--color-gold-border);
  border-bottom: 1px solid var(--color-gold-border);
}

.app-section--navy {
  background: linear-gradient(160deg, var(--color-navy) 0%, var(--color-navy-dark) 100%);
  color: var(--color-text-light);
}

.app-section__container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  max-width: 1040px;
  margin: 0 auto;
}

.app-section--start .app-section__container {
  align-items: stretch;
}

.app-section--center .app-section__container {
  align-items: center;
  text-align: center;
}

@media (min-width: 768px) {
  .app-section {
    padding: 88px 32px;
  }
}
</style>
