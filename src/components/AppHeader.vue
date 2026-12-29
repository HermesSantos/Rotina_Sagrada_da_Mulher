<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface Props {
  brand: string
}

const props = defineProps<Props>()

const isScrolled = ref(false)

function handleScroll(): void {
  isScrolled.value = window.scrollY > 12
}

onMounted(() => {
  handleScroll()
  window.addEventListener('scroll', handleScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header class="app-header" :class="isScrolled ? 'app-header--scrolled' : ''">
    <strong class="app-header__brand">{{ props.brand }}</strong>
  </header>
</template>

<style scoped>
.app-header {
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  padding: 22px 20px 16px;
  text-align: center;
  background-color: transparent;
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.25s ease,
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    backdrop-filter 0.25s ease,
    padding 0.25s ease;
}

.app-header--scrolled {
  padding: 14px 20px 12px;
  background-color: rgba(251, 248, 242, 0.72);
  backdrop-filter: blur(14px);
  border-bottom-color: var(--color-gold-border);
  box-shadow: var(--shadow-soft);
}

.app-header__brand {
  font-family: var(--font-display);
  font-size: 0.95rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--color-gold-dark);
}

@media (prefers-reduced-motion: reduce) {
  .app-header {
    transition: none;
  }
}
</style>
