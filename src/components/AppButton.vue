<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

interface Props {
  label: string
  href: string
  variant: 'gold' | 'navy'
  action: 'navigate' | 'submit'
}

const props = defineProps<Props>()

const isExternal = computed(() => {
  return props.href.startsWith('http://') || props.href.startsWith('https://')
})
</script>

<template>
  <a
    v-if="props.action === 'navigate' && isExternal"
    class="app-button"
    :class="`app-button--${props.variant}`"
    :href="props.href"
  >
    {{ props.label }}
  </a>
  <RouterLink
    v-else-if="props.action === 'navigate'"
    class="app-button"
    :class="`app-button--${props.variant}`"
    :to="props.href"
  >
    {{ props.label }}
  </RouterLink>
  <button
    v-else
    class="app-button"
    :class="`app-button--${props.variant}`"
    type="submit"
  >
    {{ props.label }}
  </button>
</template>

<style scoped>
.app-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 16px 32px;
  border: 0;
  border-radius: var(--radius-sm);
  font-family: var(--font-sans);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.03em;
  cursor: pointer;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    background-color 0.15s ease;
}

.app-button:hover {
  transform: translateY(-2px);
}

.app-button--gold {
  background: linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%);
  color: var(--color-bg-white);
  box-shadow: var(--shadow-gold);
}

.app-button--gold:hover {
  box-shadow: 0 12px 28px rgba(184, 137, 58, 0.35);
}

.app-button--navy {
  background-color: var(--color-navy);
  color: var(--color-bg-cream);
  box-shadow: var(--shadow-soft);
}

.app-button--navy:hover {
  background-color: var(--color-navy-dark);
}
</style>
