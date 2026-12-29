<script setup lang="ts">
interface Props {
  src: string
  alt: string
  fit: 'natural' | 'poster'
}

const props = defineProps<Props>()
</script>

<template>
  <figure class="app-image" :class="`app-image--${props.fit}`">
    <img class="app-image__img" :src="props.src" :alt="props.alt" />
  </figure>
</template>

<style scoped>
.app-image {
  margin: 0;
  padding: 14px;
  background-color: var(--color-bg-white);
  border: 1px solid var(--color-gold-border);
  border-radius: var(--radius-md);
  box-shadow: var(--shadow-soft);
}

.app-image__img {
  width: 100%;
  height: auto;
  border-radius: calc(var(--radius-md) - 4px);
}

.app-image--poster {
  display: flex;
  justify-content: center;
}

.app-image--poster .app-image__img {
  width: auto;
  max-width: 100%;
  max-height: 540px;
  object-fit: contain;
}

@media (max-width: 767px) {
  .app-image--poster .app-image__img {
    max-height: 460px;
  }
}
</style>
