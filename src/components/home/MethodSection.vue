<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

interface MethodStep {
  letter: string
  title: string
  summary: string
  detail: string
  image: string
  alt: string
}

const AUTOPLAY_DELAY = 6500

const steps: MethodStep[] = [
  {
    letter: 'T',
    title: 'Te escuchamos.',
    summary: 'Todo empieza por comprender qué te hace diferente.',
    detail:
      'Nos acercamos a tu marca, sus objetivos y su contexto para encontrar la pregunta adecuada antes de proponer una respuesta.',
    image: '/images/projects/creative-interview.jpg',
    alt: 'Mesa de trabajo con referencias visuales para definir una idea',
  },
  {
    letter: 'E',
    title: 'Entendemos tu visión.',
    summary: 'Ordenamos las ideas hasta convertirlas en una dirección clara.',
    detail:
      'Conectamos estrategia, narrativa y estética para definir una mirada compartida que guíe cada decisión del proyecto.',
    image: '/images/projects/camera-monitor.jpg',
    alt: 'Proceso de dirección visual y desarrollo de una propuesta audiovisual',
  },
  {
    letter: 'C',
    title: 'Creamos tu mejor versión.',
    summary: 'La dirección toma forma y se convierte en una experiencia.',
    detail:
      'Trasladamos la idea a vídeo, fotografía, web y contenido, cuidando cada plano y cada punto de contacto.',
    image: '/images/projects/production-setup.jpg',
    alt: 'Rodaje audiovisual con cámara y equipo de producción',
  },
]

const active = ref(0)
const isPaused = ref(false)
const current = computed(() => steps[active.value]!)
let autoplayTimer: number | undefined

function stopAutoplay() {
  window.clearInterval(autoplayTimer)
  autoplayTimer = undefined
}

function startAutoplay() {
  stopAutoplay()
  if (isPaused.value || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  autoplayTimer = window.setInterval(() => {
    active.value = (active.value + 1) % steps.length
  }, AUTOPLAY_DELAY)
}

function show(index: number) {
  active.value = (index + steps.length) % steps.length
  startAutoplay()
}

function pause() {
  isPaused.value = true
  stopAutoplay()
}

function resume() {
  isPaused.value = false
  startAutoplay()
}

function handleVisibilityChange() {
  if (document.hidden) stopAutoplay()
  else startAutoplay()
}

onMounted(() => {
  startAutoplay()
  document.addEventListener('visibilitychange', handleVisibilityChange)
})

onBeforeUnmount(() => {
  stopAutoplay()
  document.removeEventListener('visibilitychange', handleVisibilityChange)
})
</script>

<template>
  <section
    id="metodo"
    class="method-story"
    aria-labelledby="method-title"
    @mouseenter="pause"
    @mouseleave="resume"
    @focusin="pause"
    @focusout="resume"
  >
    <header class="method-heading">
      <p class="eyebrow">Método TEC</p>
      <p>Una forma de mirar. Una forma de hacer.</p>
    </header>

    <div class="method-stage">
      <div class="method-media">
        <Transition name="method-image">
          <img :key="current.letter" :src="current.image" :alt="current.alt" />
        </Transition>

        <div class="method-counter" aria-hidden="true">
          <span>{{ String(active + 1).padStart(2, '0') }}</span>
          <span>{{ String(steps.length).padStart(2, '0') }}</span>
        </div>
      </div>

      <article :key="current.letter" class="method-copy">
        <p class="method-letter" aria-hidden="true">{{ current.letter }}</p>
        <div>
          <p class="method-kicker">{{ current.letter }} · Método TEC</p>
          <h1 id="method-title">{{ current.title }}</h1>
          <p class="method-summary">{{ current.summary }}</p>
          <p class="method-detail">{{ current.detail }}</p>
        </div>

        <div class="method-arrows">
          <button type="button" aria-label="Ver la etapa anterior" @click="show(active - 1)">
            ←
          </button>
          <button type="button" aria-label="Ver la etapa siguiente" @click="show(active + 1)">
            →
          </button>
        </div>
      </article>
    </div>

    <nav class="method-tabs" aria-label="Etapas del Método TEC">
      <button
        v-for="(step, index) in steps"
        :key="step.letter"
        type="button"
        :class="{ active: active === index }"
        :aria-current="active === index ? 'step' : undefined"
        @click="show(index)"
      >
        <span class="tab-letter">{{ step.letter }}</span>
        <span class="tab-title">{{ step.title }}</span>
        <span class="tab-progress" aria-hidden="true"></span>
      </button>
    </nav>
  </section>
</template>

<style scoped>
.method-story {
  min-height: 100svh;
  padding: clamp(7.5rem, 12vw, 10rem) var(--space-gutter) clamp(2rem, 4vw, 4rem);
  overflow: hidden;
  background: var(--color-ivory);
  color: var(--color-espresso);
}

.method-heading {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #1111112e;
}

.method-heading p {
  margin: 0;
  font-size: 0.65rem;
  letter-spacing: 0.17em;
  text-transform: uppercase;
}

.method-heading p:last-child {
  color: var(--color-text-muted);
}

.method-stage {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(18rem, 0.75fr);
  min-height: clamp(31rem, 62vh, 48rem);
  border-bottom: 1px solid #1111112e;
}

.method-media {
  position: relative;
  min-height: 31rem;
  overflow: hidden;
  background: var(--color-beige);
}

.method-media::after {
  position: absolute;
  inset: 0;
  content: '';
  background: linear-gradient(180deg, transparent 55%, #00000036);
  pointer-events: none;
}

.method-media img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.method-image-enter-active,
.method-image-leave-active {
  transition:
    opacity 0.8s var(--ease-cinematic),
    transform 1.2s var(--ease-cinematic);
}

.method-image-enter-from {
  opacity: 0;
  transform: scale(1.04);
}

.method-image-leave-to {
  opacity: 0;
}

.method-counter {
  position: absolute;
  z-index: 2;
  right: 1.4rem;
  bottom: 1.2rem;
  display: flex;
  gap: 2.5rem;
  color: #fff;
  font-size: 0.65rem;
  letter-spacing: 0.15em;
}

.method-counter span:first-child::after {
  position: absolute;
  top: 50%;
  left: 1.65rem;
  width: 1.6rem;
  height: 1px;
  background: #ffffff9c;
  content: '';
}

.method-copy {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: clamp(1.75rem, 3.2vw, 3.5rem);
  animation: method-copy-in 0.7s var(--ease-cinematic) both;
}

.method-letter {
  margin: 0;
  color: var(--color-camel);
  font: 400 clamp(4rem, 8vw, 8rem) / 0.75 var(--font-display);
}

.method-kicker {
  margin: 0 0 1rem;
  color: var(--color-camel);
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.method-copy h1 {
  margin: 0;
  font: 400 clamp(2.8rem, 4.4vw, 5rem) / 0.9 var(--font-display);
  letter-spacing: -0.045em;
  text-wrap: balance;
}

.method-summary {
  max-width: 29rem;
  margin: 1.4rem 0 0;
  font-size: clamp(0.9rem, 1.2vw, 1.05rem);
  line-height: 1.45;
}

.method-detail {
  max-width: 31rem;
  margin: 0.8rem 0 0;
  color: var(--color-text-muted);
  font-size: 0.76rem;
  line-height: 1.65;
}

.method-arrows {
  display: flex;
  gap: 0.55rem;
  margin-top: 2rem;
}

.method-arrows button {
  display: grid;
  width: 2.8rem;
  height: 2.8rem;
  padding: 0;
  place-items: center;
  border: 1px solid #11111152;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition:
    background 0.25s,
    color 0.25s;
}

.method-arrows button:focus-visible {
  background: var(--color-espresso);
  color: var(--color-ivory);
}

.method-tabs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
}

.method-tabs button {
  position: relative;
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 1rem;
  min-height: 5.5rem;
  padding: 1.25rem 0;
  overflow: hidden;
  border: 0;
  border-right: 1px solid #1111112e;
  background: transparent;
  color: var(--color-text-muted);
  text-align: left;
  cursor: pointer;
}

.method-tabs button:not(:first-child) {
  padding-left: 1.5rem;
}

.method-tabs button:last-child {
  border-right: 0;
}

.method-tabs button.active {
  color: var(--color-espresso);
}

.tab-letter {
  color: var(--color-camel);
  font-family: var(--font-display);
  font-size: 1.5rem;
  line-height: 1;
}

.tab-title {
  font-size: 0.72rem;
  letter-spacing: 0.06em;
}

.tab-progress {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--color-camel);
  opacity: 0;
  transform: scaleX(0);
  transform-origin: left;
}

.method-tabs button.active .tab-progress {
  opacity: 1;
  animation: method-progress 6.5s linear forwards;
}

.method-story:focus-within .tab-progress {
  animation-play-state: paused;
}

@media (hover: hover) and (pointer: fine) {
  .method-arrows button:hover {
    background: var(--color-espresso);
    color: var(--color-ivory);
  }

  .method-story:hover .tab-progress {
    animation-play-state: paused;
  }
}

@keyframes method-copy-in {
  from {
    opacity: 0;
    transform: translateY(1rem);
  }
}

@keyframes method-progress {
  to {
    transform: scaleX(1);
  }
}

@media (max-width: 760px) {
  .method-story {
    padding-top: 6.5rem;
  }

  .method-heading p:last-child {
    display: none;
  }

  .method-stage {
    grid-template-columns: 1fr;
  }

  .method-media {
    min-height: 46svh;
  }

  .method-copy {
    gap: 2.5rem;
    padding: 2rem 0;
  }

  .method-letter {
    display: none;
  }

  .method-tabs button {
    grid-template-columns: 1fr;
    gap: 0.35rem;
    min-height: 5rem;
  }

  .method-tabs button:not(:first-child) {
    padding-left: 0.8rem;
  }

  .tab-title {
    font-size: 0.58rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .method-image-enter-active,
  .method-image-leave-active,
  .method-copy,
  .tab-progress {
    animation: none !important;
    transition: none !important;
  }
}
</style>
