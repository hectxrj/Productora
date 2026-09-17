<script setup lang="ts">
import { computed, ref } from 'vue'
import MethodObject from '@/components/method/MethodObject.vue'

type MethodType = 'listen' | 'understand' | 'create'

interface MethodStep {
  letter: string
  type: MethodType
  title: string
  summary: string
  detail: string
}

const steps: MethodStep[] = [
  {
    letter: 'T',
    type: 'listen',
    title: 'Te escuchamos.',
    summary: 'Todo empieza por comprender qué te hace diferente.',
    detail:
      'Nos acercamos a tu marca, sus objetivos y su contexto para encontrar la pregunta adecuada antes de proponer una respuesta.',
  },
  {
    letter: 'E',
    type: 'understand',
    title: 'Entendemos tu visión.',
    summary: 'Ordenamos las ideas hasta convertirlas en una dirección clara.',
    detail:
      'Conectamos estrategia, narrativa y estética para definir una mirada compartida que guíe cada decisión del proyecto.',
  },
  {
    letter: 'C',
    type: 'create',
    title: 'Creamos tu mejor versión.',
    summary: 'La dirección toma forma y se convierte en una experiencia.',
    detail:
      'Trasladamos la idea a vídeo, fotografía, web y contenido, cuidando cada plano y cada punto de contacto.',
  },
]

const active = ref(0)
const current = computed(() => steps[active.value]!)
const previous = computed(() => steps[(active.value - 1 + steps.length) % steps.length]!)
const next = computed(() => steps[(active.value + 1) % steps.length]!)
let pointerStart = 0

function show(index: number) {
  active.value = (index + steps.length) % steps.length
}

function handleKey(event: KeyboardEvent) {
  if (event.key === 'ArrowLeft') show(active.value - 1)
  if (event.key === 'ArrowRight') show(active.value + 1)
}

function startSwipe(event: PointerEvent) {
  pointerStart = event.clientX
}

function endSwipe(event: PointerEvent) {
  const distance = event.clientX - pointerStart
  if (Math.abs(distance) < 45) return
  show(active.value + (distance < 0 ? 1 : -1))
}
</script>

<template>
  <section
    id="metodo"
    class="method-carousel"
    aria-labelledby="method-title"
    tabindex="0"
    @keydown="handleKey"
    @pointerdown="startSwipe"
    @pointerup="endSwipe"
  >
    <div class="method-backdrop" aria-hidden="true"></div>

    <header class="method-heading">
      <p class="eyebrow">Método TEC</p>
      <p>Una forma de mirar. Una forma de hacer.</p>
    </header>

    <button
      class="side-step side-left"
      type="button"
      :aria-label="`Mostrar ${previous.title}`"
      @click="show(active - 1)"
    >
      <MethodObject :type="previous.type" decorative />
      <span>{{ previous.letter }} · {{ previous.title }}</span>
    </button>

    <div class="featured-step" aria-live="polite">
      <div :key="current.letter" class="featured-object" aria-hidden="true">
        <MethodObject :type="current.type" decorative />
      </div>

      <div class="featured-copy">
        <p class="step-letter">{{ current.letter }}</p>
        <div :key="current.letter">
          <h1 id="method-title">{{ current.title }}</h1>
          <p class="step-summary">{{ current.summary }}</p>
          <p class="step-detail">{{ current.detail }}</p>
        </div>
      </div>
    </div>

    <button
      class="side-step side-right"
      type="button"
      :aria-label="`Mostrar ${next.title}`"
      @click="show(active + 1)"
    >
      <MethodObject :type="next.type" decorative />
      <span>{{ next.letter }} · {{ next.title }}</span>
    </button>

    <nav class="method-controls" aria-label="Etapas del Método TEC">
      <button
        v-for="(step, index) in steps"
        :key="step.letter"
        type="button"
        :class="{ active: active === index }"
        :aria-current="active === index ? 'step' : undefined"
        :aria-label="`Mostrar ${step.title}`"
        @click="show(index)"
      >
        {{ step.letter }}
      </button>
    </nav>
    <p class="interaction-note">Desliza o utiliza las flechas del teclado</p>
  </section>
</template>

<style scoped>
.method-carousel {
  position: relative;
  min-height: 100svh;
  overflow: hidden;
  background: var(--color-ivory);
  color: var(--color-espresso);
  isolation: isolate;
  touch-action: pan-y;
}
.method-carousel:focus {
  outline: none;
}
.method-carousel:focus-visible {
  outline: 2px solid var(--color-camel);
  outline-offset: -4px;
}
.method-backdrop {
  position: absolute;
  inset: 0;
  z-index: -1;
  background:
    radial-gradient(circle at 50% 43%, #a77c553b 0, transparent 31%),
    radial-gradient(circle at 10% 55%, #ffffff73 0, transparent 24%),
    radial-gradient(circle at 90% 55%, #ffffff73 0, transparent 24%),
    linear-gradient(180deg, var(--color-ivory), #e9dfd2);
}
.method-heading {
  position: absolute;
  z-index: 3;
  top: clamp(7.5rem, 12vw, 10.5rem);
  right: var(--space-gutter);
  left: var(--space-gutter);
  display: flex;
  justify-content: space-between;
  padding-bottom: 1rem;
  border-bottom: 1px solid #33261f2e;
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
.featured-step {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 10rem var(--space-gutter) 8rem;
}
.featured-object {
  width: clamp(19rem, 38vw, 35rem);
  aspect-ratio: 1;
  animation: featured-float 7s ease-in-out infinite;
}
.featured-copy {
  position: absolute;
  z-index: 2;
  bottom: clamp(6rem, 10vh, 8rem);
  left: 50%;
  width: min(42rem, calc(100% - 3rem));
  text-align: center;
  transform: translateX(-50%);
}
.step-letter {
  display: grid;
  place-items: center;
  width: 2.8rem;
  height: 2.8rem;
  margin: 0 auto 1rem;
  border: 1px solid #33261f66;
  border-radius: 50%;
  color: var(--color-camel);
  font-family: var(--font-display);
  font-size: 1.2rem;
}
.featured-copy h1 {
  margin: 0;
  font: 400 clamp(3.2rem, 6.2vw, 6.8rem) / 0.9 var(--font-display);
  letter-spacing: -0.05em;
  text-wrap: balance;
}
.step-summary {
  margin: 1.25rem auto 0;
  color: var(--color-espresso);
  font-size: clamp(0.82rem, 1.1vw, 1rem);
}
.step-detail {
  max-width: 36rem;
  margin: 0.65rem auto 0;
  color: var(--color-text-muted);
  font-size: 0.75rem;
}
.side-step {
  position: absolute;
  z-index: 3;
  top: 48%;
  width: clamp(10rem, 17vw, 16rem);
  aspect-ratio: 1;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--color-espresso);
  cursor: pointer;
  transform: translateY(-50%);
  transition:
    transform 0.5s var(--ease-cinematic),
    opacity 0.5s;
}
.side-step:hover {
  transform: translateY(-50%) scale(1.055);
}
.side-left {
  left: max(-7rem, -7vw);
}
.side-right {
  right: max(-7rem, -7vw);
}
.side-step span {
  position: absolute;
  top: 50%;
  color: var(--color-text-muted);
  font-size: 0.57rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  white-space: nowrap;
}
.side-left span {
  left: calc(100% + 0.5rem);
}
.side-right span {
  right: calc(100% + 0.5rem);
}
.method-controls {
  position: absolute;
  z-index: 4;
  bottom: 2.2rem;
  left: 50%;
  display: flex;
  gap: 0.5rem;
  transform: translateX(-50%);
}
.method-controls button {
  display: grid;
  place-items: center;
  width: 2.7rem;
  height: 2.7rem;
  border: 1px solid #33261f4f;
  border-radius: 50%;
  background: transparent;
  color: var(--color-espresso);
  cursor: pointer;
}
.method-controls button.active {
  border-color: var(--color-camel);
  background: var(--color-camel);
  color: var(--color-charcoal);
}
.interaction-note {
  position: absolute;
  right: var(--space-gutter);
  bottom: 2.8rem;
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.55rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}
@keyframes featured-float {
  0%,
  100% {
    translate: 0 -0.4rem;
  }
  50% {
    translate: 0 0.7rem;
  }
}
@media (max-width: 800px) {
  .method-carousel {
    min-height: 780px;
  }
  .method-heading p:last-child,
  .interaction-note {
    display: none;
  }
  .featured-step {
    padding-top: 8rem;
  }
  .featured-object {
    width: min(78vw, 26rem);
    transform: translateY(-3rem);
  }
  .featured-copy {
    bottom: 7rem;
  }
  .featured-copy h1 {
    font-size: clamp(3.2rem, 14vw, 5rem);
  }
  .step-detail {
    max-width: 28rem;
  }
  .side-step {
    top: 42%;
    width: 8rem;
    opacity: 0.7;
  }
  .side-left {
    left: -5.5rem;
  }
  .side-right {
    right: -5.5rem;
  }
  .side-step span {
    display: none;
  }
}
@media (max-width: 480px) {
  .method-carousel {
    min-height: 720px;
  }
  .featured-object {
    width: 20rem;
  }
  .featured-copy h1 {
    font-size: 3.25rem;
  }
  .step-detail {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .featured-object {
    animation: none;
  }
  .side-step {
    transition: none;
  }
}
</style>
