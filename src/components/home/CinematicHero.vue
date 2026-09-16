<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'

const slides = [
  {
    src: '/videos/camera-rig.mp4',
    label: 'Producción audiovisual',
    title: 'Historias que dejan huella.',
    note: 'Dirección · Producción · Postproducción',
  },
  {
    src: '/videos/studio-portrait.mp4',
    label: 'Retrato de marca',
    title: 'Una mirada para cada historia.',
    note: 'Concepto · Rodaje · Narrativa',
  },
  {
    src: '/videos/studio-green-screen.mp4',
    label: 'Detrás de la imagen',
    title: 'La idea toma forma.',
    note: 'Estudio · Equipo · Técnica',
  },
]

const active = ref(0)
const paused = ref(false)
const videos: HTMLVideoElement[] = []
let interval: ReturnType<typeof setInterval> | undefined
let motion: MediaQueryList | undefined

function setVideoRef(element: HTMLVideoElement | null, index: number) {
  if (element) videos[index] = element
}
async function syncVideos() {
  await nextTick()
  videos.forEach((video, index) => {
    if (index === active.value && !paused.value && !motion?.matches) void video.play()
    else video.pause()
  })
}
function start() {
  clearInterval(interval)
  if (paused.value || motion?.matches) return
  interval = setInterval(() => {
    if (!document.hidden) active.value = (active.value + 1) % slides.length
  }, 8000)
}
function selectSlide(index: number) {
  active.value = index
  start()
}
function togglePause() {
  paused.value = !paused.value
  start()
  void syncVideos()
}
function syncMotion() {
  paused.value = motion?.matches ?? false
  start()
  void syncVideos()
}
watch(active, syncVideos)
onMounted(() => {
  motion = matchMedia('(prefers-reduced-motion: reduce)')
  motion.addEventListener('change', syncMotion)
  syncMotion()
})
onUnmounted(() => {
  clearInterval(interval)
  videos.forEach((video) => video.pause())
  motion?.removeEventListener('change', syncMotion)
})
</script>

<template>
  <section id="inicio" class="film-hero" aria-labelledby="hero-title">
    <div class="hero-media" aria-hidden="true">
      <video
        v-for="(slide, index) in slides"
        :key="slide.src"
        :ref="(element) => setVideoRef(element as HTMLVideoElement | null, index)"
        :class="{ active: active === index }"
        :src="slide.src"
        muted
        loop
        playsinline
        preload="metadata"
      ></video>
      <div class="hero-shade"></div>
    </div>
    <SiteHeader theme="dark" />
    <div class="hero-copy">
      <p class="hero-kicker">{{ slides[active]?.label }}</p>
      <h1 id="hero-title">{{ slides[active]?.title }}</h1>
      <p class="hero-signature">The Eye Code <span>·</span> Productora audiovisual</p>
    </div>
    <div class="hero-meta">
      <div class="hero-sequence" aria-label="Escenas del hero">
        <button
          v-for="(slide, index) in slides"
          :key="slide.src"
          type="button"
          :class="{ active: active === index }"
          :aria-label="`Mostrar escena ${index + 1}: ${slide.label}`"
          :aria-pressed="active === index"
          @click="selectSlide(index)"
        >
          {{ String(index + 1).padStart(2, '0') }}
        </button>
        <button
          class="pause"
          type="button"
          :aria-label="paused ? 'Reanudar vídeos' : 'Pausar vídeos'"
          @click="togglePause"
        >
          {{ paused ? '▷' : 'Ⅱ' }}
        </button>
      </div>
      <p>{{ slides[active]?.note }}</p>
      <a href="#proyectos">Ver proyectos <span aria-hidden="true">↓</span></a>
    </div>
  </section>
</template>

<style scoped>
.film-hero {
  position: relative;
  min-height: 720px;
  height: 100svh;
  overflow: hidden;
  background: #12110f;
  color: #fbf9f5;
}
.hero-media,
.hero-media video,
.hero-shade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.hero-media video {
  object-fit: cover;
  opacity: 0;
  transform: scale(1.025);
  transition:
    opacity 1.1s var(--ease-cinematic),
    transform 8s linear;
}
.hero-media video.active {
  opacity: 1;
  transform: scale(1.075);
}
.hero-shade {
  background:
    linear-gradient(180deg, #09080799 0%, transparent 30%, #09080726 55%, #090807c9 100%),
    linear-gradient(90deg, #0b090872, transparent 58%);
}
.hero-copy {
  position: absolute;
  z-index: 2;
  left: var(--space-gutter);
  bottom: clamp(9.5rem, 20vh, 13rem);
  width: min(75rem, calc(100% - var(--space-gutter) * 2));
}
.hero-kicker,
.hero-meta,
.hero-signature {
  font-size: 0.62rem;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}
.hero-kicker {
  margin: 0 0 1.25rem;
}
h1 {
  max-width: 13ch;
  margin: 0;
  font: 500 clamp(3.6rem, 8.5vw, 9rem)/0.9 var(--font-body);
  letter-spacing: -0.07em;
  text-transform: uppercase;
  text-wrap: balance;
}
.hero-signature {
  margin: 1.8rem 0 0;
  opacity: 0.82;
}
.hero-signature span {
  padding-inline: 0.6rem;
}
.hero-meta {
  position: absolute;
  z-index: 2;
  right: var(--space-gutter);
  bottom: 2.2rem;
  left: var(--space-gutter);
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: end;
  gap: 2rem;
}
.hero-meta > p {
  margin: 0;
  text-align: center;
}
.hero-meta > a {
  justify-self: end;
  display: flex;
  gap: 1.5rem;
  text-decoration: none;
}
.hero-sequence {
  display: flex;
  align-items: center;
}
.hero-sequence button {
  min-width: 2.8rem;
  min-height: 2.8rem;
  padding: 0;
  border: 0;
  border-bottom: 1px solid transparent;
  background: transparent;
  color: inherit;
  font-size: 0.62rem;
  cursor: pointer;
}
.hero-sequence button.active {
  border-color: currentColor;
}
.hero-sequence .pause {
  margin-left: 0.7rem;
}
@media (prefers-reduced-motion: no-preference) {
  .hero-copy > * {
    animation: rise 1s var(--ease-cinematic) both;
  }
  .hero-copy h1 {
    animation-delay: 0.08s;
  }
  .hero-signature {
    animation-delay: 0.16s;
  }
}
@media (max-width: 800px) {
  .film-hero {
    min-height: 680px;
  }
  .hero-media video {
    object-position: 54% center;
  }
  .hero-copy {
    bottom: 10rem;
  }
  h1 {
    font-size: clamp(3.25rem, 15vw, 5.8rem);
  }
  .hero-meta {
    grid-template-columns: 1fr auto;
    gap: 0.5rem 1rem;
  }
  .hero-meta > p {
    grid-column: 1 / -1;
    grid-row: 1;
    text-align: left;
  }
  .hero-meta > a {
    align-self: center;
  }
}
</style>
