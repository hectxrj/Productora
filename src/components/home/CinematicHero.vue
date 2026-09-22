<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

const slides = [
  {
    src: '/videos/production-set.mp4',
    label: 'Producción audiovisual',
    title: 'Historias que dejan huella.',
    note: 'Dirección · Producción · Postproducción',
  },
  {
    src: '/videos/portrait-camera.mp4',
    label: 'Retrato de marca',
    title: 'Una mirada para cada historia.',
    note: 'Concepto · Rodaje · Narrativa',
  },
  {
    src: '/videos/sound-editing.mp4',
    label: 'Postproducción',
    title: 'La idea toma forma.',
    note: 'Montaje · Sonido · Ritmo',
  },
]

const active = ref(0)
const videos: HTMLVideoElement[] = []
let motion: MediaQueryList | undefined

function setVideoRef(element: HTMLVideoElement | null, index: number) {
  if (element) videos[index] = element
}
async function syncVideos() {
  await nextTick()
  videos.forEach((video, index) => {
    if (index === active.value && !motion?.matches) void video.play()
    else video.pause()
  })
}
function nextSlide(index: number) {
  if (index === active.value && !motion?.matches) active.value = (active.value + 1) % slides.length
}
function syncMotion() {
  void syncVideos()
}
watch(active, async (current, previous) => {
  await nextTick()
  if (previous !== current && videos[previous]) videos[previous].currentTime = 0
  if (videos[current]) videos[current].currentTime = 0
  await syncVideos()
})
onMounted(() => {
  motion = matchMedia('(prefers-reduced-motion: reduce)')
  motion.addEventListener('change', syncMotion)
  syncMotion()
})
onUnmounted(() => {
  videos.forEach((video) => video.pause())
  motion?.removeEventListener('change', syncMotion)
})
</script>

<template>
  <section id="inicio" class="film-hero" aria-labelledby="hero-title" data-clapper>
    <div class="hero-media" aria-hidden="true">
      <video
        v-for="(slide, index) in slides"
        :key="slide.src"
        :ref="(element) => setVideoRef(element as HTMLVideoElement | null, index)"
        :class="{ active: active === index }"
        :src="slide.src"
        muted
        playsinline
        preload="metadata"
        @ended="nextSlide(index)"
      ></video>
      <div class="hero-shade"></div>
    </div>
    <div class="hero-copy" data-clapper-ignore>
      <p class="hero-kicker">{{ slides[active]?.label }}</p>
      <h1 id="hero-title">{{ slides[active]?.title }}</h1>
    </div>
    <div class="hero-meta" data-clapper-ignore>
      <p>{{ slides[active]?.note }}</p>
      <RouterLink to="/proyectos">Ver proyectos <span aria-hidden="true">↗</span></RouterLink>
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
.hero-meta {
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
.hero-meta {
  position: absolute;
  z-index: 2;
  right: var(--space-gutter);
  bottom: 2.2rem;
  left: var(--space-gutter);
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 2rem;
}
.hero-meta > p {
  margin: 0;
}
.hero-meta > a {
  display: flex;
  gap: 1.5rem;
  text-decoration: none;
}
@media (prefers-reduced-motion: no-preference) {
  .hero-copy > * {
    animation: rise 1s var(--ease-cinematic) both;
  }
  .hero-copy h1 {
    animation-delay: 0.08s;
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
    align-items: flex-start;
    flex-direction: column;
    gap: 0.5rem 1rem;
  }
  .hero-meta > a {
    align-self: flex-end;
  }
}
</style>
