<script lang="ts">
let introPlayed = false
</script>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

const active = ref(false)
const completing = ref(false)
const progress = ref(0)
let completionTimer = 0
let previousOverflow = ''

const frameStyle = computed(() => {
  const value = progress.value
  return {
    width: `calc(13rem + (100vw - 13rem) * ${value})`,
    height: `calc(9rem + (100svh - 9rem) * ${value})`,
    borderRadius: `${0.5 * (1 - value)}rem`,
  }
})

const introStyle = computed(() => ({
  '--intro-progress': progress.value,
  '--intro-background-opacity': Math.max(0, 1 - Math.max(0, progress.value - 0.72) / 0.28),
  '--intro-content-opacity': 1 - progress.value,
  '--intro-shadow-opacity': 0.18 * (1 - progress.value),
}))

function finish() {
  if (!active.value || completing.value) return
  progress.value = 1
  completing.value = true
  completionTimer = window.setTimeout(() => {
    active.value = false
    document.body.style.overflow = previousOverflow
  }, 520)
}

function handleWheel(event: WheelEvent) {
  if (!active.value || completing.value) return
  event.preventDefault()
  progress.value = Math.max(0, Math.min(1, progress.value + event.deltaY / 650))
  if (progress.value >= 0.995) finish()
}

function handleKeydown(event: KeyboardEvent) {
  if (!active.value) return
  if (['ArrowDown', 'PageDown', 'Enter', ' '].includes(event.key)) {
    event.preventDefault()
    finish()
  }
}

onMounted(() => {
  if (introPlayed) return

  const canPlayIntro =
    matchMedia('(min-width: 801px)').matches &&
    matchMedia('(hover: hover) and (pointer: fine)').matches &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches

  if (!canPlayIntro) return
  introPlayed = true
  active.value = true
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  window.addEventListener('wheel', handleWheel, { passive: false })
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  clearTimeout(completionTimer)
  window.removeEventListener('wheel', handleWheel)
  window.removeEventListener('keydown', handleKeydown)
  if (active.value) document.body.style.overflow = previousOverflow
})
</script>

<template>
  <div
    v-if="active"
    class="hero-intro"
    :class="{ 'hero-intro--completing': completing }"
    :style="introStyle"
    aria-label="Introducción de The Eye Code"
  >
    <div class="intro-frame" :style="frameStyle">
      <video
        src="/videos/production-set.mp4"
        autoplay
        muted
        loop
        playsinline
        preload="auto"
      ></video>
    </div>

    <div class="intro-brand" aria-label="The Eye Code">
      <svg class="morph-filter" aria-hidden="true" focusable="false">
        <defs>
          <filter id="intro-morph-threshold">
            <feColorMatrix
              in="SourceGraphic"
              type="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 25 -9"
              result="threshold"
            />
            <feComposite in="SourceGraphic" in2="threshold" operator="atop" />
          </filter>
        </defs>
      </svg>
      <div class="brand-rotator" aria-hidden="true">
        <span
          v-for="(word, index) in ['THE', 'EYE', 'CODE']"
          :key="word"
          :style="{ '--word-index': index }"
        >
          {{ word }}
        </span>
      </div>
    </div>
    <button type="button" class="intro-action" @click="finish">
      <span>Desliza para entrar</span>
      <span class="scroll-mark" aria-hidden="true"></span>
    </button>
  </div>
</template>

<style scoped>
.hero-intro {
  position: fixed;
  inset: 0;
  z-index: 900;
  display: grid;
  overflow: hidden;
  place-items: center;
  background: rgb(217 203 187 / var(--intro-background-opacity));
  color: #171513;
  opacity: 1;
  transition: opacity 500ms ease;
}
.hero-intro--completing {
  opacity: 0;
  pointer-events: none;
}
.intro-frame {
  position: absolute;
  top: 50%;
  left: 50%;
  overflow: hidden;
  box-shadow: 0 1.2rem 4rem rgb(51 38 31 / var(--intro-shadow-opacity));
  transform: translate(-50%, -50%);
  will-change: width, height, border-radius;
}
.intro-frame video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.intro-brand {
  position: absolute;
  right: var(--space-gutter);
  bottom: clamp(2rem, 5vh, 4rem);
  left: var(--space-gutter);
  color: rgb(23 21 19 / var(--intro-content-opacity));
  transition: color 80ms linear;
}
.morph-filter {
  position: absolute;
  width: 0;
  height: 0;
  pointer-events: none;
}
.brand-rotator {
  position: relative;
  width: 100%;
  height: 0.8em;
  filter: url('#intro-morph-threshold');
  font: 400 clamp(4rem, 11vw, 10rem) / 0.75 var(--font-display);
  letter-spacing: -0.055em;
  text-align: center;
  user-select: none;
}
.brand-rotator span {
  position: absolute;
  top: 50%;
  left: 50%;
  opacity: 0;
  white-space: nowrap;
  animation: brand-morph 6s ease-in-out infinite both;
  animation-delay: calc(var(--word-index) * 2s);
  transform: translate(-50%, -50%);
}
.intro-action {
  position: absolute;
  top: 50%;
  right: var(--space-gutter);
  display: grid;
  padding: 0;
  border: 0;
  place-items: center;
  background: transparent;
  color: rgb(23 21 19 / var(--intro-content-opacity));
  cursor: pointer;
  font-size: 0.58rem;
  gap: 0.8rem;
  letter-spacing: 0.17em;
  text-transform: uppercase;
  transform: translateY(-50%);
}
.scroll-mark {
  position: relative;
  width: 1px;
  height: 2.6rem;
  overflow: hidden;
  background: rgb(23 21 19 / 25%);
}
.scroll-mark::after {
  position: absolute;
  inset: 0;
  content: '';
  background: currentColor;
  animation: scroll-mark 1.5s ease-in-out infinite;
  transform: translateY(-100%);
}
@keyframes scroll-mark {
  65%,
  100% {
    transform: translateY(100%);
  }
}
@keyframes brand-morph {
  0% {
    opacity: 0;
    filter: blur(20px);
    transform: translate(-50%, -50%) scale(0.82);
  }
  6% {
    opacity: 0.55;
    filter: blur(9px);
  }
  14%,
  30% {
    opacity: 1;
    filter: blur(0);
    transform: translate(-50%, -50%) scale(1);
  }
  39% {
    opacity: 0.45;
    filter: blur(10px);
  }
  46%,
  100% {
    opacity: 0;
    filter: blur(20px);
    transform: translate(-50%, -50%) scale(1.16);
  }
}
@media (max-width: 800px), (prefers-reduced-motion: reduce) {
  .hero-intro {
    display: none;
  }
}
</style>
