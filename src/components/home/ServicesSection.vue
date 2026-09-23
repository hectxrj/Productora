<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

const services = [
  {
    title: 'Dirección creativa',
    detail: 'Concepto · Narrativa · Dirección de arte',
    src: '/videos/library/creative-lighting.mp4',
    image: '/images/services/creative.jpg',
    alt: 'Dirección creativa trabajando con referencias visuales',
    position: 'center',
  },
  {
    title: 'Producción audiovisual',
    detail: 'Preproducción · Rodaje · Posproducción',
    src: '/videos/produccion_audiovisal.mp4',
    image: '/images/services/production.jpg',
    alt: 'Equipo de producción preparando una cámara de cine',
    position: 'center',
  },
  {
    title: 'Desarrollo web y estrategia digital',
    detail: 'Diseño web · Experiencia · Contenido',
    src: '/videos/service_web.mp4',
    image: '/images/services/digital.jpg',
    alt: 'Espacio de trabajo para diseño y creación digital',
    position: '28% center',
  },
  {
    title: 'Contenido para marcas y redes',
    detail: 'Campañas · Formatos sociales · Retrato',
    src: '/videos/studio-green-screen.mp4',
    image: '/images/services/content.jpg',
    alt: 'Rodaje de contenido audiovisual para una marca',
    position: 'center',
  },
  {
    title: 'Eventos y experiencias de marca',
    detail: 'Activaciones · Cobertura · Experiencias',
    src: '/videos/experencia_marcas.mp4',
    image: '/images/services/events.jpg',
    alt: 'Cena al aire libre preparada para una experiencia de marca',
    position: 'center 58%',
    featured: true,
  },
]

const cards: HTMLElement[] = []
const videos: HTMLVideoElement[] = []
const activeVideos = ref<Set<number>>(new Set())
const timers: ReturnType<typeof setTimeout>[] = []
let observer: IntersectionObserver | undefined

function setCard(element: HTMLElement | null, index: number) {
  if (element) cards[index] = element
}

function setVideo(element: HTMLVideoElement | null, index: number) {
  if (element) videos[index] = element
}

function activateVideo(index: number) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || activeVideos.value.has(index))
    return
  activeVideos.value = new Set(activeVideos.value).add(index)
  void videos[index]?.play()
}

function deactivateVideo(index: number) {
  if (matchMedia('(hover: none)').matches) return
  const nextActive = new Set(activeVideos.value)
  nextActive.delete(index)
  activeVideos.value = nextActive
  const video = videos[index]
  if (video) {
    video.pause()
    video.currentTime = 0
  }
}

onMounted(() => {
  if (!('IntersectionObserver' in window)) return
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        const index = cards.indexOf(entry.target as HTMLElement)
        if (index < 0) return
        if (matchMedia('(hover: none)').matches) {
          timers.push(setTimeout(() => activateVideo(index), 2600 + index * 350))
        }
        observer?.unobserve(entry.target)
      })
    },
    { threshold: 0.4 },
  )
  cards.forEach((card) => observer?.observe(card))
})

onUnmounted(() => {
  observer?.disconnect()
  timers.forEach(clearTimeout)
  videos.forEach((video) => video.pause())
})
</script>

<template>
  <section id="servicios" class="services-page" aria-labelledby="services-title">
    <div class="services-shell">
      <header class="services-intro">
        <div>
          <p class="eyebrow">Servicios</p>
          <h1 id="services-title" class="animated-title" aria-label="Lo imaginamos. Lo hacemos.">
            <span class="title-part" aria-hidden="true">
              <span
                v-for="(letter, index) in 'Lo imaginamos.'.split('')"
                :key="`intro-${index}`"
                class="title-letter"
                :style="{ '--letter-index': index }"
                >{{ letter }}</span
              >
            </span>
            <em class="title-part" aria-hidden="true">
              <span
                v-for="(letter, index) in 'Lo hacemos.'.split('')"
                :key="`accent-${index}`"
                class="title-letter"
                :style="{ '--letter-index': index + 14 }"
                >{{ letter }}</span
              >
            </em>
          </h1>
        </div>
        <p>
          Ideas, imágenes y experiencias para marcas y personas que creen en el poder de lo
          audiovisual.
        </p>
      </header>

      <div class="services-grid">
        <article
          v-for="(service, index) in services"
          :key="service.title"
          :ref="(element) => setCard(element as HTMLElement | null, index)"
          class="service-card"
          :class="{ featured: service.featured }"
          @pointerenter="activateVideo(index)"
          @pointerleave="deactivateVideo(index)"
          @focusin="activateVideo(index)"
          @focusout="deactivateVideo(index)"
        >
          <div class="service-media">
            <img :src="service.image" :alt="service.alt" loading="lazy" />
            <video
              :ref="(element) => setVideo(element as HTMLVideoElement | null, index)"
              :src="service.src"
              :style="{ objectPosition: service.position }"
              :class="{ active: activeVideos.has(index) }"
              muted
              loop
              playsinline
              preload="metadata"
              aria-hidden="true"
            ></video>
            <span class="media-shade"></span>
          </div>
          <div class="service-copy">
            <h2>{{ service.title }}</h2>
            <p class="service-detail">{{ service.detail }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.services-page {
  padding-block: clamp(7rem, 12vw, 12rem);
  background: var(--color-ivory);
}
.services-shell {
  width: min(calc(100% - var(--space-gutter) * 2), 76rem);
  margin-inline: auto;
}
.services-intro {
  display: grid;
  grid-template-columns: minmax(0, 2.2fr) minmax(14rem, 0.8fr);
  gap: clamp(2rem, 6vw, 6rem);
  align-items: end;
  margin-bottom: clamp(3rem, 6vw, 6rem);
}
.services-intro h1 {
  margin: 1.2rem 0 0;
  max-width: none;
  font: 400 clamp(3.2rem, 5vw, 5.6rem) / 0.92 var(--font-display);
  letter-spacing: -0.045em;
  white-space: nowrap;
}
.services-intro h1 em {
  color: #a77c55;
  font-weight: 400;
}
.animated-title .title-part {
  display: inline-block;
}
.animated-title .title-part + .title-part {
  margin-left: 0.2em;
}
.animated-title .title-letter {
  display: inline-block;
  white-space: pre;
  opacity: 0;
  transform: translateY(0.22em) rotateX(90deg);
  transform-origin: 50% 70%;
  transform-style: preserve-3d;
  filter: blur(8px);
  animation: title-letter-reveal 680ms var(--ease-cinematic) forwards;
  animation-delay: calc(80ms + var(--letter-index) * 45ms);
  will-change: transform, opacity, filter;
}
@keyframes title-letter-reveal {
  to {
    opacity: 1;
    transform: translateY(0) rotateX(0);
    filter: blur(0);
  }
}
.services-intro > p {
  max-width: 20rem;
  margin: 0 0 0.6rem;
  color: var(--color-text-muted);
  font-size: 0.82rem;
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2.5rem, 4vw, 4rem) clamp(1rem, 1.8vw, 1.8rem);
}
.service-card.featured {
  grid-column: 1 / -1;
}
.service-media {
  position: relative;
  aspect-ratio: 1.48 / 1;
  overflow: hidden;
  background: var(--color-beige);
}
.featured .service-media {
  aspect-ratio: 2.25 / 1;
}
.service-media video,
.service-media img,
.media-shade {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.service-media img {
  object-fit: cover;
  filter: saturate(0.72) sepia(0.1) contrast(1.03);
  transition: transform 1s var(--ease-cinematic);
}
.service-media video {
  object-fit: cover;
  opacity: 0;
  filter: saturate(0.7) sepia(0.12) contrast(1.04);
  transition:
    opacity 1.1s var(--ease-cinematic),
    transform 1s var(--ease-cinematic),
    filter 1s var(--ease-cinematic);
}
.service-media video.active {
  opacity: 1;
}
.media-shade {
  background: linear-gradient(180deg, transparent 55%, #00000038);
  pointer-events: none;
}
.service-copy {
  padding-top: 1.15rem;
  border-top: 1px solid var(--color-espresso);
  margin-top: 0.8rem;
}
.service-copy h2 {
  margin: 0;
  font: 400 clamp(2rem, 3.1vw, 3.3rem) / 0.95 var(--font-display);
  letter-spacing: -0.03em;
}
.service-copy .service-detail {
  margin: 0.55rem 0;
  color: var(--color-espresso);
  font-size: 0.61rem;
  letter-spacing: 0.11em;
  text-transform: uppercase;
}
.service-copy a {
  display: inline-flex;
  gap: 1.5rem;
  margin-top: 0.6rem;
  font-size: 0.68rem;
  text-decoration: none;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}
@media (hover: hover) and (pointer: fine) {
  .service-card:hover video,
  .service-card:hover img {
    transform: scale(1.025);
    filter: saturate(0.9) sepia(0.06) contrast(1.06);
  }

  .service-copy a:hover {
    text-decoration: underline;
  }
}
@media (max-width: 800px) {
  .services-intro,
  .services-grid {
    grid-template-columns: 1fr;
  }
  .services-intro {
    gap: 1.5rem;
    text-align: center;
  }
  .services-intro h1 {
    font-size: clamp(2.65rem, 12vw, 4rem);
    line-height: 0.95;
    white-space: normal;
  }
  .animated-title .title-part {
    display: block;
    white-space: nowrap;
  }
  .animated-title .title-part + .title-part {
    margin-top: 0.25rem;
    margin-left: 0;
  }
  .services-intro > p {
    margin-inline: auto;
  }
  .service-card.featured {
    grid-column: auto;
  }
  .service-media,
  .featured .service-media {
    aspect-ratio: 4 / 3;
  }
}
@media (prefers-reduced-motion: reduce) {
  .animated-title .title-letter {
    opacity: 1;
    animation: none;
    filter: none;
    transform: none;
  }
}
</style>
