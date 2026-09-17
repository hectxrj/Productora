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
      <div>
        <p class="eyebrow">Privacidad</p>
        <p>
          Actualmente no utilizamos cookies analíticas ni publicitarias. Solo guardamos localmente
          tu decisión de cerrar este aviso.
        </p>
      </div>
      <div class="notice-actions">
        <RouterLink to="/politica-cookies">Más información</RouterLink>
        <button type="button" @click="dismiss">Entendido</button>
      </div>
    </aside>
  </Transition>
</template>

<style scoped>
.cookie-notice {
  position: fixed;
  z-index: 50;
  right: 1rem;
  bottom: 1rem;
  left: 1rem;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2rem;
  align-items: center;
  width: min(calc(100% - 2rem), 54rem);
  margin-left: auto;
  padding: 1.25rem 1.4rem;
  border: 1px solid #d9cbbb73;
  background: #171513f2;
  color: var(--color-background);
  box-shadow: 0 1.2rem 3rem #00000038;
  backdrop-filter: blur(16px);
}
.cookie-notice p {
  margin: 0;
  max-width: 37rem;
  font-size: 0.76rem;
}
.cookie-notice .eyebrow {
  margin-bottom: 0.35rem;
  color: var(--color-camel);
  font-size: 0.55rem;
}
.notice-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}
.notice-actions a,
.notice-actions button {
  padding: 0.65rem 0.9rem;
  border: 1px solid #d9cbbb66;
  background: transparent;
  color: inherit;
  font-size: 0.68rem;
  text-decoration: none;
  cursor: pointer;
  white-space: nowrap;
}
.notice-actions button {
  background: var(--color-background);
  color: var(--color-espresso);
}
.notice-enter-active,
.notice-leave-active {
  transition: 0.35s var(--ease-cinematic);
}
.notice-enter-from,
.notice-leave-to {
  opacity: 0;
  transform: translateY(1rem);
}
@media (max-width: 650px) {
  .cookie-notice {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  .notice-actions {
    justify-content: flex-end;
  }
}
@media (max-width: 400px) {
  .notice-actions {
    align-items: stretch;
    flex-direction: column;
  }
  .notice-actions a,
  .notice-actions button {
    text-align: center;
  }
}
</style>
