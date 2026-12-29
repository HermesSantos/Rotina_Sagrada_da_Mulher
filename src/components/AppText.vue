<script setup lang="ts">
interface Props {
  tone: 'body' | 'muted' | 'light' | 'lead' | 'eyebrow' | 'quote'
  italic: boolean
}

const props = defineProps<Props>()
</script>

<template>
  <p class="app-text" :class="[`app-text--${props.tone}`, props.italic ? 'app-text--italic' : '']">
    <slot />
  </p>
</template>

<style scoped>
.app-text {
  margin: 0;
  font-family: var(--font-sans);
}

.app-text--body {
  color: var(--color-text);
  font-size: 1.05rem;
  line-height: 1.75;
}

.app-text--muted {
  color: var(--color-text-muted);
  font-size: 0.95rem;
  line-height: 1.6;
}

.app-text--light {
  color: rgba(251, 248, 242, 0.9);
  font-size: 1.05rem;
  line-height: 1.75;
}

.app-text--lead {
  color: var(--color-text);
  font-size: 1.15rem;
  line-height: 1.7;
}

.app-text--eyebrow {
  color: var(--color-gold-dark);
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.app-text--quote {
  color: var(--color-gold-dark);
  font-family: var(--font-serif);
  font-size: clamp(1.2rem, 2.2vw, 1.5rem);
  font-style: italic;
  line-height: 1.5;
}

.app-text--italic {
  font-family: var(--font-serif);
  font-style: italic;
}
</style>
