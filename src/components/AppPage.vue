<template>
  <main class="app-page">
    <span class="app-page__glow app-page__glow--gold" aria-hidden="true" />
    <span class="app-page__glow app-page__glow--navy" aria-hidden="true" />
    <div class="app-page__content">
      <slot />
    </div>
  </main>
</template>

<style scoped>
.app-page {
  position: relative;
  min-height: 100vh;
  overflow-x: visible;
  background-color: var(--color-bg-cream);
}

.app-page__content {
  position: relative;
  z-index: 1;
}

.app-page__glow {
  position: fixed;
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
  filter: blur(90px);
  opacity: 0.45;
  animation: glow-drift 14s ease-in-out infinite alternate;
}

.app-page__glow--gold {
  top: -120px;
  right: -100px;
  width: 420px;
  height: 420px;
  background: radial-gradient(circle, var(--color-gold-light), transparent 70%);
}

.app-page__glow--navy {
  bottom: -140px;
  left: -120px;
  width: 460px;
  height: 460px;
  background: radial-gradient(circle, rgba(30, 42, 74, 0.2), transparent 70%);
  animation-delay: -6s;
}

@keyframes glow-drift {
  from {
    transform: translate(0, 0) scale(1);
  }
  to {
    transform: translate(24px, 32px) scale(1.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .app-page__glow {
    animation: none;
  }
}
</style>
