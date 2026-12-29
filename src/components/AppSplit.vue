<template>
  <div class="app-split">
    <slot />
  </div>
</template>

<style scoped>
.app-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  align-items: center;
  width: 100%;
}

@media (min-width: 860px) {
  .app-split {
    grid-template-columns: 1.05fr 0.95fr;
    gap: 48px;
  }
}
</style>
