<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const visible = ref(false)
const storageKey = 'tec-cookie-notice-dismissed'

onMounted(() => {
  try {
    visible.value = localStorage.getItem(storageKey) !== 'true'
  } catch {
    visible.value = true
  }
})

function dismiss() {
  visible.value = false
  try {
    localStorage.setItem(storageKey, 'true')
  } catch {
    // The notice can still be dismissed for the current page view.
  }
}
</script>

<template>
  <Transition name="notice">
    <aside v-if="visible" class="cookie-notice" aria-label="Información sobre cookies">
      <p>
        No utilizamos cookies analíticas ni publicitarias.
        <RouterLink to="/politica-cookies">Más información</RouterLink>
      </p>
      <button type="button" @click="dismiss">Entendido</button>
    </aside>
  </Transition>
</template>

<style scoped>
.cookie-notice {
  position: fixed;
  z-index: 50;
  right: 1rem;
  bottom: calc(1rem + env(safe-area-inset-bottom, 0px));
  display: flex;
  gap: 1rem;
  align-items: center;
  width: min(calc(100% - 2rem), 31rem);
  margin-left: auto;
  padding: 0.85rem 0.9rem 0.85rem 1.1rem;
  border: 1px solid #d9cbbb66;
  background: #0b0b0bf5;
  color: var(--color-background);
  box-shadow: 0 1.2rem 3rem #00000038;
}

.cookie-notice p {
  margin: 0;
  font-size: 0.7rem;
  line-height: 1.45;
}

.cookie-notice a {
  color: var(--color-camel);
  white-space: nowrap;
}

.cookie-notice button {
  flex: 0 0 auto;
  padding: 0.65rem 0.9rem;
  border: 0;
  background: var(--color-background);
  color: var(--color-espresso);
  font-size: 0.68rem;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 120ms var(--ease-cinematic);
}

.cookie-notice button:active {
  transform: scale(0.97);
}

.notice-enter-active,
.notice-leave-active {
  transition:
    opacity 220ms var(--ease-cinematic),
    transform 260ms var(--ease-cinematic);
}

.notice-enter-from,
.notice-leave-to {
  opacity: 0;
  transform: translateY(0.75rem);
}

@media (max-width: 650px) {
  .cookie-notice {
    right: 0.75rem;
    bottom: calc(0.75rem + env(safe-area-inset-bottom, 0px));
    left: 0.75rem;
    width: auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .notice-enter-active,
  .notice-leave-active,
  .cookie-notice button {
    transition: none;
  }
}
</style>
