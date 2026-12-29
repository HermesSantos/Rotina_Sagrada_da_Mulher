<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface Props {
  delayMs: number
}

const props = defineProps<Props>()

const containerRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  const element = containerRef.value
  if (element === null) {
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          isVisible.value = true
          observer?.disconnect()
        }
      }
    },
    { threshold: 0.12 },
  )

  observer.observe(element)
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <div
    ref="containerRef"
    class="scroll-reveal"
    :class="isVisible ? 'scroll-reveal--visible' : ''"
    :style="{ transitionDelay: `${props.delayMs}ms` }"
  >
    <slot />
  </div>
</template>

<style scoped>
.scroll-reveal {
  width: 100%;
  opacity: 0;
  transform: translateY(24px);
  filter: blur(6px);
  transition:
    opacity 0.65s ease,
    transform 0.65s cubic-bezier(0.22, 1, 0.36, 1),
    filter 0.65s ease;
  will-change: opacity, transform, filter;
}

.scroll-reveal--visible {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-reveal {
    opacity: 1;
    transform: none;
    filter: none;
    transition: none;
  }
}
</style>
