<script setup lang="ts">
interface Props {
  level: 'h1' | 'h2' | 'h3'
  tone: 'gold' | 'navy' | 'light'
  italic: boolean
}

const props = defineProps<Props>()
</script>

<template>
  <component
    :is="props.level"
    class="app-title"
    :class="[
      `app-title--${props.level}`,
      `app-title--${props.tone}`,
      props.italic ? 'app-title--italic' : '',
    ]"
  >
    <slot />
  </component>
</template>

<style scoped>
.app-title {
  margin: 0;
  width: 100%;
  font-family: var(--font-display);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: 0.02em;
}

.app-title--h1 {
  font-size: clamp(2rem, 4.5vw, 3.25rem);
}

.app-title--h2 {
  font-size: clamp(1.65rem, 3.2vw, 2.35rem);
}

.app-title--h3 {
  font-family: var(--font-serif);
  font-size: clamp(1.2rem, 2vw, 1.45rem);
  font-weight: 600;
  letter-spacing: 0;
}

.app-title--gold {
  color: var(--color-gold);
}

.app-title--navy {
  color: var(--color-navy);
}

.app-title--light {
  color: var(--color-text-light);
}

.app-title--italic {
  font-family: var(--font-serif);
  font-style: italic;
  letter-spacing: 0;
}
</style>
