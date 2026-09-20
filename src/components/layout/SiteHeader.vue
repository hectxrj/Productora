<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'

withDefaults(defineProps<{ theme?: 'light' | 'dark'; scrolledTheme?: 'light' | 'dark' }>(), {
  theme: 'dark',
  scrolledTheme: 'light',
})

const route = useRoute()
const open = ref(false)
const scrolled = ref(false)
const burger = ref<HTMLButtonElement>()
const menu = ref<HTMLElement>()
const navShell = ref<HTMLElement>()
const spotlight = ref<HTMLElement>()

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
let pointerFrame = 0

function close() {
  open.value = false
}

function handleViewportChange() {
  if (!portrait?.matches) close()
  syncActiveSpotlight()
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

function setSpotlight(x: number) {
  spotlight.value?.style.setProperty('transform', `translate3d(${x}px, 0, 0) translateX(-50%)`)
}

function syncActiveSpotlight() {
  const shell = navShell.value
  if (!shell) return
  const active = shell.querySelector<HTMLElement>('.desktop-links .router-link-active')
  if (!active) {
    setSpotlight(shell.clientWidth / 2)
    return
  }
  const shellRect = shell.getBoundingClientRect()
  const activeRect = active.getBoundingClientRect()
  setSpotlight(activeRect.left - shellRect.left + activeRect.width / 2)
}

function trackPointer(event: PointerEvent) {
  if (!navShell.value || event.pointerType === 'touch') return
  cancelAnimationFrame(pointerFrame)
  pointerFrame = requestAnimationFrame(() => {
    const rect = navShell.value?.getBoundingClientRect()
    if (rect) setSpotlight(event.clientX - rect.left)
  })
}

function observeHeaderSentinel() {
  scrollObserver?.disconnect()
  scrolled.value = false

  const sentinel = document.querySelector('[data-header-sentinel]')
  if (!sentinel) return

  scrollObserver = new IntersectionObserver(([entry]) => {
    scrolled.value = !entry?.isIntersecting
  })
  scrollObserver.observe(sentinel)
}

watch(open, async (value) => {
  document.body.style.overflow = value ? 'hidden' : previousOverflow
  await nextTick()
  burger.value?.focus({ preventScroll: true })
})

watch(
  () => route.path,
  async () => {
    close()
    await nextTick()
    observeHeaderSentinel()
    syncActiveSpotlight()
  },
)

onMounted(async () => {
  previousOverflow = document.body.style.overflow
  portrait = matchMedia('(max-width: 800px)')
  portrait.addEventListener('change', handleViewportChange)
  window.addEventListener('resize', handleViewportChange)
  document.addEventListener('keydown', keyboard)

  await nextTick()
  observeHeaderSentinel()
  syncActiveSpotlight()
})

onUnmounted(() => {
  portrait?.removeEventListener('change', handleViewportChange)
  window.removeEventListener('resize', handleViewportChange)
  document.removeEventListener('keydown', keyboard)
  scrollObserver?.disconnect()
  cancelAnimationFrame(pointerFrame)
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
    <div
      ref="navShell"
      class="nav-shell"
      @pointermove="trackPointer"
      @pointerleave="syncActiveSpotlight"
    >
      <span ref="spotlight" class="spotlight" aria-hidden="true"></span>

      <RouterLink class="brand" to="/" aria-label="The Eye Code, inicio" @click="close">
        THE EYE CODE<span>PRODUCTORA AUDIOVISUAL</span>
      </RouterLink>

      <nav class="desktop-links" aria-label="Principal">
        <RouterLink v-for="link in links" :key="link.label" :to="link.to">
          {{ link.label }}
        </RouterLink>
      </nav>

      <RouterLink class="header-cta" to="/contacto">
        Hablemos <span aria-hidden="true">↗</span>
      </RouterLink>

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
    </div>

    <nav
      id="mobile-menu"
      ref="menu"
      class="menu"
      aria-label="Móvil"
      :aria-hidden="!open"
      :inert="!open"
    >
      <RouterLink
        v-for="(link, index) in links"
        :key="link.label"
        :to="link.to"
        :style="{ '--order': index }"
        @click="close"
      >
        {{ link.label }} <span aria-hidden="true">↗</span>
      </RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.topbar {
  position: fixed;
  inset: 0 0 auto;
  z-index: 10;
  display: flex;
  justify-content: center;
  padding: clamp(0.9rem, 2vh, 1.4rem) clamp(1rem, 2vw, 2rem);
  color: var(--color-background);
  pointer-events: none;
  transition: padding-inline 320ms var(--ease-cinematic);
}
.topbar.is-light {
  color: var(--color-espresso);
}
.nav-shell {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: clamp(1.5rem, 3vw, 4rem);
  align-items: center;
  width: 100%;
  max-width: calc(100vw - 2rem);
  min-height: 4.3rem;
  padding: 0.55rem 0.65rem 0.55rem 1.5rem;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: 999px;
  background: transparent;
  box-shadow: none;
  pointer-events: auto;
  transition:
    background-color 200ms ease,
    border-color 200ms ease,
    box-shadow 200ms ease,
    max-width 320ms var(--ease-cinematic),
    transform 200ms var(--ease-cinematic);
}
.spotlight {
  position: absolute;
  bottom: -4.5rem;
  left: 0;
  width: 18rem;
  height: 9rem;
  border-radius: 50%;
  background: radial-gradient(circle, #fbf9f51f, transparent 68%);
  opacity: 0;
  pointer-events: none;
  transition: opacity 160ms ease;
  will-change: transform;
}
.is-light .nav-shell {
  color: var(--color-espresso);
}
.is-scrolled .nav-shell {
  max-width: 75rem;
  border-color: #fbf9f526;
  background: #171513e8;
  box-shadow: 0 0.8rem 2.7rem #0908073d;
  backdrop-filter: blur(18px) saturate(1.25);
}
.topbar.is-scrolled {
  padding-inline: var(--space-gutter);
}
.is-scrolled.is-light .nav-shell,
.is-scrolled-light .nav-shell {
  color: var(--color-espresso);
  border-color: #33261f1c;
  background: #fbf9f5d9;
  box-shadow: 0 0.8rem 2.7rem #33261f18;
}
.is-light .spotlight,
.is-scrolled-light .spotlight {
  background: radial-gradient(circle, #a77c5526, transparent 68%);
}
.brand {
  position: relative;
  z-index: 2;
  min-width: max-content;
  font-family: var(--font-display);
  font-size: clamp(1.25rem, 1.65vw, 1.65rem);
  letter-spacing: 0.015em;
  line-height: 1;
  text-decoration: none;
}
.brand span {
  display: block;
  margin-top: 0.48rem;
  font: 500 0.39rem/1 var(--font-body);
  letter-spacing: 0.25em;
}
.desktop-links {
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: center;
  gap: 0.15rem;
}
.desktop-links a {
  position: relative;
  padding: 0.68rem 0.85rem;
  border-radius: 999px;
  color: #fbf9f5a8;
  font-size: 0.67rem;
  line-height: 1;
  text-decoration: none;
  transition:
    color 160ms ease,
    background-color 160ms ease;
}
.is-light .desktop-links a,
.is-scrolled-light .desktop-links a {
  color: #70645a;
}
.desktop-links a.router-link-active {
  color: var(--color-background);
  background: #fbf9f50e;
}
.is-light .desktop-links a.router-link-active,
.is-scrolled-light .desktop-links a.router-link-active {
  color: var(--color-espresso);
  background: #33261f0a;
}
.desktop-links a.router-link-active::after {
  position: absolute;
  right: 1rem;
  bottom: 0.2rem;
  left: 1rem;
  height: 1px;
  border-radius: 999px;
  background: currentColor;
  content: '';
}
.header-cta {
  position: relative;
  z-index: 2;
  display: inline-flex;
  gap: 1.2rem;
  align-items: center;
  justify-content: center;
  min-height: 3.1rem;
  padding: 0.8rem 1.4rem;
  border-radius: 999px;
  background: var(--color-background);
  color: var(--color-espresso);
  font-size: 0.61rem;
  letter-spacing: 0.13em;
  text-decoration: none;
  text-transform: uppercase;
  transition:
    color 160ms ease,
    background-color 160ms ease,
    transform 120ms ease;
}
.is-light .header-cta,
.is-scrolled-light .header-cta {
  background: #79624d;
  color: var(--color-background);
}
.header-cta:active {
  transform: scale(0.97);
}
.burger,
.menu {
  display: none;
}
@media (hover: hover) and (pointer: fine) {
  .is-scrolled .nav-shell:hover .spotlight {
    opacity: 1;
  }
  .desktop-links a:hover {
    color: var(--color-background);
    background: #fbf9f50c;
  }
  .is-light .desktop-links a:hover,
  .is-scrolled-light .desktop-links a:hover {
    color: var(--color-espresso);
    background: #33261f0a;
  }
  .header-cta:hover {
    background: var(--color-beige);
  }
  .is-light .header-cta:hover,
  .is-scrolled-light .header-cta:hover {
    background: var(--color-espresso);
  }
}
@media (prefers-reduced-motion: no-preference) {
  .nav-shell {
    animation: header-enter 280ms var(--ease-cinematic) both;
  }
}
@keyframes header-enter {
  from {
    opacity: 0;
    transform: translateY(-0.8rem);
  }
}
@media (max-width: 960px) {
  .nav-shell {
    gap: 1rem;
  }
  .desktop-links a {
    padding-inline: 0.55rem;
  }
  .header-cta {
    gap: 0.7rem;
    padding-inline: 1rem;
  }
}
@media (max-width: 800px) {
  .topbar,
  .topbar.is-scrolled {
    padding: max(0.8rem, env(safe-area-inset-top)) 1rem 0;
  }
  .topbar::before {
    position: fixed;
    inset: 0;
    z-index: 10;
    background:
      radial-gradient(circle at 15% 10%, #a77c5547, transparent 42%),
      linear-gradient(180deg, #1b16119e, #33261fc7);
    opacity: 0;
    visibility: hidden;
    content: '';
    pointer-events: none;
    backdrop-filter: blur(14px) saturate(0.75);
    transition:
      opacity 240ms var(--ease-cinematic),
      visibility 240ms;
  }
  .topbar.is-open::before {
    opacity: 1;
    visibility: visible;
  }
  .nav-shell {
    grid-template-columns: 1fr auto;
    width: 100%;
    min-height: 3.8rem;
    padding: 0.42rem 0.45rem 0.42rem 1.15rem;
  }
  .desktop-links,
  .header-cta {
    display: none;
  }
  .burger {
    position: relative;
    z-index: 12;
    display: flex;
    flex-direction: column;
    gap: 6px;
    align-items: center;
    justify-content: center;
    width: 3.05rem;
    height: 3.05rem;
    padding: 0;
    border: 1px solid #fbf9f526;
    border-radius: 50%;
    background: #fbf9f50d;
    color: inherit;
  }
  .is-light .burger,
  .is-scrolled-light .burger {
    border-color: #33261f1c;
    background: #33261f08;
  }
  .burger i {
    width: 1.15rem;
    height: 1px;
    background: currentColor;
    transition: transform 240ms var(--ease-cinematic);
  }
  .is-open .burger i:first-child {
    transform: translateY(3.5px) rotate(45deg);
  }
  .is-open .burger i:last-child {
    transform: translateY(-3.5px) rotate(-45deg);
  }
  .menu {
    position: fixed;
    inset: 0.75rem 0.75rem auto;
    z-index: 11;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    max-height: calc(100svh - 1.5rem);
    padding: 6.4rem 1.25rem 1.65rem;
    overflow: auto;
    border: 1px solid #fbf9f51a;
    border-radius: 1.5rem;
    background: linear-gradient(145deg, #3a2c24fa, #2b211cfa);
    color: var(--color-background);
    box-shadow: 0 1.5rem 4rem #140f0b59;
    opacity: 0;
    transform: translateY(-0.6rem);
    visibility: hidden;
    pointer-events: auto;
    transition:
      opacity 240ms var(--ease-cinematic),
      transform 240ms var(--ease-cinematic),
      visibility 240ms;
  }
  .is-open .menu {
    opacity: 1;
    transform: none;
    visibility: visible;
  }
  .is-open .nav-shell {
    z-index: 12;
    color: var(--color-background);
    border-color: transparent;
    background: transparent;
    box-shadow: none;
    backdrop-filter: none;
  }
  .menu > a {
    display: flex;
    justify-content: space-between;
    padding: 0.62rem 0;
    border-bottom: 1px solid #d9cbbb30;
    font-family: var(--font-display);
    font-size: clamp(2.25rem, 11.5vw, 3.25rem);
    text-decoration: none;
    opacity: 0;
    transform: translateY(0.8rem);
    transition:
      opacity 240ms var(--ease-cinematic),
      transform 240ms var(--ease-cinematic);
  }
  .is-open .menu > a {
    opacity: 1;
    transform: none;
    transition-delay: calc(60ms + var(--order) * 40ms);
  }
  .menu-note {
    margin-top: 2rem;
    font-size: 0.65rem;
    letter-spacing: 0.15em;
  }
}
@media (prefers-reduced-motion: reduce) {
  .spotlight {
    display: none;
  }
  .menu,
  .menu > a {
    transform: none;
  }
}
</style>
