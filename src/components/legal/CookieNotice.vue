<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import {
  clearAnalyticsCookies,
  getCookieConsent,
  loadGoogleTagManager,
  OPEN_COOKIE_SETTINGS_EVENT,
  saveCookieConsent,
  type CookieConsent,
} from '@/services/analytics'

const visible = ref(false)
const currentConsent = ref<CookieConsent | null>(null)
const configuring = ref(false)
const analyticsEnabled = ref(false)

onMounted(() => {
  currentConsent.value = getCookieConsent()
  analyticsEnabled.value = currentConsent.value === 'accepted'
  visible.value = currentConsent.value === null
  if (currentConsent.value === 'accepted') loadGoogleTagManager()
  window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, showSettings)
})

onBeforeUnmount(() => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, showSettings))

function showSettings() {
  analyticsEnabled.value = currentConsent.value === 'accepted'
  configuring.value = true
  visible.value = true
}

function choose(value: CookieConsent) {
  const shouldReload = currentConsent.value === 'accepted' && value === 'rejected'
  currentConsent.value = value
  analyticsEnabled.value = value === 'accepted'
  configuring.value = false
  saveCookieConsent(value)
  visible.value = false

  if (value === 'accepted') {
    loadGoogleTagManager()
    return
  }

  clearAnalyticsCookies()
  if (shouldReload) {
    window.location.reload()
  }
}

function saveConfiguration() {
  choose(analyticsEnabled.value ? 'accepted' : 'rejected')
}
</script>

<template>
  <Transition name="notice">
    <aside
      v-if="visible"
      class="cookie-notice"
      role="dialog"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-description"
    >
      <button
        class="cookie-close"
        type="button"
        aria-label="Rechazar cookies analíticas y cerrar"
        title="Continuar solo con las cookies necesarias"
        @click="choose('rejected')"
      >
        <span aria-hidden="true">×</span>
      </button>

      <div class="cookie-copy">
        <template v-if="!configuring">
          <strong id="cookie-title">Configuración de privacidad</strong>
          <p id="cookie-description">
            Utilizamos cookies analíticas para saber cómo se usa la web y poder mejorarla. Puedes
            aceptarlas o configurar tus preferencias.
          </p>
          <RouterLink to="/politica-cookies">Más información</RouterLink>
        </template>

        <template v-else>
          <strong id="cookie-title">Configurar cookies</strong>
          <p id="cookie-description">Elige qué cookies quieres permitir.</p>

          <div class="cookie-options">
            <div class="cookie-option">
              <span>
                <b>Necesarias</b>
                <small>Permiten recordar tu elección de privacidad.</small>
              </span>
              <em>Siempre activas</em>
            </div>

            <label class="cookie-option">
              <span>
                <b>Google Analytics</b>
                <small>Nos ayuda a entender el uso de la web.</small>
              </span>
              <input v-model="analyticsEnabled" type="checkbox" />
            </label>
          </div>

          <RouterLink to="/politica-cookies">Ver política de cookies</RouterLink>
        </template>
      </div>

      <div v-if="!configuring" class="cookie-actions">
        <button type="button" @click="choose('accepted')">Aceptar</button>
        <button type="button" @click="configuring = true">Configurar</button>
      </div>
      <div v-else class="cookie-actions cookie-actions--settings">
        <button type="button" @click="saveConfiguration">Guardar configuración</button>
        <button type="button" @click="choose('accepted')">Aceptar todo</button>
      </div>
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
  align-items: stretch;
  width: min(calc(100% - 2rem), 35rem);
  margin-left: auto;
  padding: 0.85rem 0.9rem 0.85rem 1.1rem;
  border: 1px solid #d9cbbb66;
  background: #0b0b0bf5;
  color: var(--color-background);
  box-shadow: 0 1.2rem 3rem #00000038;
}

.cookie-close {
  position: absolute;
  top: 0.65rem;
  right: 0.65rem;
  display: grid;
  width: 1.65rem;
  height: 1.65rem;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-background);
  font: 300 1.15rem/1 sans-serif;
  opacity: 0.72;
  place-items: center;
  cursor: pointer;
  transition:
    opacity 120ms var(--ease-cinematic),
    transform 120ms var(--ease-cinematic);
}

.cookie-close:hover {
  opacity: 1;
}

.cookie-copy {
  flex: 1 1 auto;
  min-width: 0;
  padding-right: 2.15rem;
}

.cookie-copy strong {
  color: var(--color-background);
  font: 500 1.2rem/1 var(--font-display);
}

.cookie-notice p {
  margin: 0.45rem 0 0.35rem;
  font-size: 0.72rem;
  line-height: 1.5;
}

.cookie-notice a {
  color: var(--color-background);
  font-size: 0.68rem;
  text-decoration: underline;
  white-space: nowrap;
}

.cookie-actions {
  display: grid;
  min-width: 10.5rem;
  gap: 0.55rem;
  padding-top: 1.8rem;
}

.cookie-actions button {
  padding: 0.65rem 0.9rem;
  border: 1px solid var(--color-background);
  background: transparent;
  color: var(--color-background);
  font-size: 0.68rem;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 120ms var(--ease-cinematic);
}

.cookie-actions button:active,
.cookie-close:active {
  transform: scale(0.97);
}

.cookie-options {
  display: grid;
  gap: 0.35rem;
  margin: 0.75rem 0;
}

.cookie-option {
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  padding: 0.55rem 0;
  border-bottom: 1px solid #fbf9f526;
}

.cookie-option span {
  display: grid;
  gap: 0.15rem;
}

.cookie-option b {
  font-size: 0.72rem;
  font-weight: 500;
}

.cookie-option small,
.cookie-option em {
  color: #fbf9f5b3;
  font-size: 0.62rem;
  font-style: normal;
  line-height: 1.35;
}

.cookie-option em {
  white-space: nowrap;
}

.cookie-option input {
  width: 1rem;
  height: 1rem;
  accent-color: var(--color-background);
  cursor: pointer;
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
    flex-direction: column;
  }

  .cookie-actions {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    padding-top: 0;
  }

  .cookie-actions--settings {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .notice-enter-active,
  .notice-leave-active,
  .cookie-actions button,
  .cookie-close {
    transition: none;
  }
}
</style>
