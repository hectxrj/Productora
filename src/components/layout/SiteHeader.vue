<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
withDefaults(defineProps<{ theme?: 'light' | 'dark'; scrolledTheme?: 'light' | 'dark' }>(), {
  theme: 'dark',
  scrolledTheme: 'light',
})
const open = ref(false)
const scrolled = ref(false)
const burger = ref<HTMLButtonElement>()
const menu = ref<HTMLElement>()
const links: { label: string; to: string }[] = [
  { label: 'Proyectos', to: '/proyectos' },
  { label: 'Servicios', to: '/servicios' },
  { label: 'Método', to: '/metodo' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
]
let portrait: MediaQueryList | undefined
let scrollObserver: IntersectionObserver | undefined
let previousOverflow = ''
function close() {
  open.value = false
}
function resize() {
  if (!portrait?.matches) close()
}
function keyboard(event: KeyboardEvent) {
  if (!open.value) return
  if (event.key === 'Escape') close()
  if (event.key === 'Tab') {
    const items = [
      burger.value,
      ...Array.from(menu.value?.querySelectorAll<HTMLAnchorElement>('a') ?? []),
    ].filter(Boolean) as HTMLElement[]
    const index = items.indexOf(document.activeElement as HTMLElement)
    event.preventDefault()
    items[(index + (event.shiftKey ? -1 : 1) + items.length) % items.length]?.focus()
  }
}
watch(open, async (value) => {
  document.body.style.overflow = value ? 'hidden' : previousOverflow
  await nextTick()
  if (value) menu.value?.querySelector('a')?.focus()
  else burger.value?.focus({ preventScroll: true })
})
onMounted(() => {
  previousOverflow = document.body.style.overflow
  portrait = matchMedia('(max-width: 800px)')
  portrait.addEventListener('change', resize)
  document.addEventListener('keydown', keyboard)
  const sentinel = document.querySelector('[data-header-sentinel]')
  if (sentinel) {
    scrollObserver = new IntersectionObserver(([entry]) => {
      scrolled.value = !entry?.isIntersecting
    })
    scrollObserver.observe(sentinel)
  }
})
onUnmounted(() => {
  portrait?.removeEventListener('change', resize)
  document.removeEventListener('keydown', keyboard)
  scrollObserver?.disconnect()
  document.body.style.overflow = previousOverflow
})
</script>
<template>
  <header
    class="topbar"
    :class="{
      'is-open': open,
      'is-light': theme === 'light',
      'is-scrolled': scrolled,
      'is-scrolled-light': scrolled && scrolledTheme === 'light',
    }"
  >
    <RouterLink class="brand" to="/" aria-label="The Eye Code, inicio" @click="close">
      THE EYE CODE<span>PRODUCTORA AUDIOVISUAL</span>
    </RouterLink>
    <nav class="desktop-links" aria-label="Principal">
      <RouterLink v-for="link in links" :key="link.label" :to="link.to">
        {{ link.label }}
      </RouterLink>
    </nav>
    <RouterLink class="pill header-cta" to="/contacto"
      >Hablemos <span aria-hidden="true">↗</span></RouterLink
    >
    <button
      ref="burger"
      class="burger"
      type="button"
      :aria-expanded="open"
      aria-controls="mobile-menu"
      :aria-label="open ? 'Cerrar menú' : 'Abrir menú'"
      @click="open = !open"
    >
      <i></i><i></i>
    </button>
    <nav
      id="mobile-menu"
      ref="menu"
      class="menu"
      aria-label="Móvil"
      :aria-hidden="!open"
      :inert="!open"
    >
      <p class="eyebrow">Una misma mirada</p>
      <RouterLink
        v-for="(link, index) in links"
        :key="link.label"
        :to="link.to"
        :style="{ '--order': index }"
        @click="close"
        >{{ link.label }} <span aria-hidden="true">↗</span></RouterLink
      >
      <p class="menu-note">Estrategia. Estética. Resultado.</p>
    </nav>
  </header>
</template>
<style scoped>
.topbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: clamp(1.5rem, 2.5vh, 2.5rem) var(--space-gutter);
  color: var(--color-background);
  transition:
    padding 220ms var(--ease-cinematic),
    color 220ms ease,
    background-color 220ms ease,
    border-color 220ms ease;
}
.topbar.is-light {
  color: var(--color-espresso);
  background: #f5f0e8eb;
  border-bottom: 1px solid #d9cbbb40;
}
.topbar.is-scrolled {
  padding-block: 1rem;
  background: #171513f0;
  border-bottom: 1px solid #d9cbbb24;
  backdrop-filter: blur(16px);
}
.topbar.is-scrolled-light {
  color: var(--color-espresso);
  background: #f5f0e8ed;
  border-bottom-color: #33261f1f;
}
.is-light .header-cta {
  background: #79624d;
  color: var(--color-background);
  border-radius: 0;
  text-transform: uppercase;
  letter-spacing: 0.13em;
  font-size: 0.6rem;
}
.is-scrolled-light .header-cta {
  background: #79624d;
  color: var(--color-background);
}
.is-light .burger {
  border-color: #79624d55;
  background: #f5f0e840;
}
.is-scrolled-light .burger {
  border-color: #79624d55;
  background: #f5f0e8d9;
}
.is-light.is-open .brand,
.is-light.is-open .burger,
.is-light .menu {
  color: var(--color-background);
}
.brand {
  font-family: var(--font-display);
  font-size: clamp(1.45rem, 2vw, 2rem);
  letter-spacing: 0.015em;
  line-height: 1;
  z-index: 12;
  text-decoration: none;
}
.brand span {
  display: block;
  font: 500 0.48rem/1 var(--font-body);
  letter-spacing: 0.25em;
  margin-top: 0.65rem;
}
.desktop-links {
  display: flex;
  gap: 1.8rem;
  font-size: 0.72rem;
}
.desktop-links a {
  text-decoration: none;
}
.desktop-links a.router-link-active {
  text-decoration: underline;
  text-underline-offset: 0.45rem;
}
.header-cta {
  font-size: 0.75rem;
  gap: 1.5rem;
  padding: 0.9rem 1.6rem;
}
.burger,
.menu {
  display: none;
}
@media (hover: hover) and (pointer: fine) {
  .desktop-links a:hover {
    text-decoration: underline;
  }
}
@media (prefers-reduced-motion: no-preference) {
  .brand,
  .desktop-links,
  .header-cta {
    animation: rise 0.8s var(--ease-cinematic) both;
  }
}
@media (max-width: 800px) {
  .desktop-links,
  .header-cta {
    display: none;
  }
  .burger {
    display: flex;
    flex-direction: column;
    gap: 6.6px;
    align-items: center;
    justify-content: center;
    width: 58px;
    height: 44px;
    background: #fbf9f510;
    border: 1px solid #fbf9f530;
    border-radius: 999px;
    color: inherit;
    backdrop-filter: blur(16px);
    z-index: 12;
  }
  .burger i {
    width: 22px;
    height: 2px;
    background: currentColor;
    transition: transform 0.42s var(--ease-cinematic);
  }
  .is-open .burger i:first-child {
    transform: translateY(4.3px) rotate(45deg);
  }
  .is-open .burger i:last-child {
    transform: translateY(-4.3px) rotate(-45deg);
  }
  .menu {
    display: flex;
    position: fixed;
    inset: 0;
    z-index: 11;
    flex-direction: column;
    justify-content: center;
    padding: 7rem var(--space-gutter) 3rem;
    background: #33261ff5;
    backdrop-filter: blur(24px);
    opacity: 0;
    visibility: hidden;
    overflow: auto;
    transition:
      opacity 0.42s var(--ease-cinematic),
      visibility 0.42s;
  }
  .is-open .menu {
    opacity: 1;
    visibility: visible;
  }
  .menu > a {
    display: flex;
    justify-content: space-between;
    font-family: var(--font-display);
    font-size: 2.8rem;
    text-decoration: none;
    border-bottom: 1px solid #d9cbbb30;
    padding: 0.7rem 0;
    opacity: 0;
    transform: translateY(16px);
    transition:
      opacity 0.42s var(--ease-cinematic),
      transform 0.42s var(--ease-cinematic);
  }
  .is-open .menu > a {
    opacity: 1;
    transform: none;
    transition-delay: calc(0.1s + var(--order) * 0.06s);
  }
  .menu-note {
    margin-top: 2rem;
    font-size: 0.7rem;
    letter-spacing: 0.12em;
  }
}
</style>
