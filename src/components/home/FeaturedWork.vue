<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'
import { RouterLink } from 'vue-router'

const projects = [
  {
    title: 'La imagen detrás de la imagen',
    category: 'Producción audiovisual',
    image: '/images/projects/production-setup.jpg',
    video: '/videos/production-set.mp4',
    alt: 'Equipo preparando una cámara durante un rodaje',
    featured: true,
  },
  {
    title: 'Una voz, una presencia',
    category: 'Retrato de marca',
    image: '/images/projects/studio-wide.jpg',
    video: '/videos/portrait-camera.mp4',
    alt: 'Grabación de contenido y retrato para una marca',
    featured: false,
  },
  {
    title: 'Construir otros mundos',
    category: 'Postproducción y sonido',
    image: '/images/projects/creative-interview.jpg',
    video: '/videos/sound-editing.mp4',
    alt: 'Monitor de cámara durante una producción de contenido',
    featured: false,
  },
]

const videos: HTMLVideoElement[] = []
const active = ref<number | null>(null)

function setVideo(element: HTMLVideoElement | null, index: number) {
  if (element) videos[index] = element
}

function play(index: number) {
  if (
    !matchMedia('(hover: hover) and (pointer: fine)').matches ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return

  active.value = index
  void videos[index]?.play()
}

function stop(index: number) {
  active.value = null
  const video = videos[index]
  if (!video) return
  video.pause()
  video.currentTime = 0
}

onBeforeUnmount(() => videos.forEach((video) => video.pause()))
</script>

<template>
  <section class="featured-work" aria-labelledby="featured-title">
    <header class="featured-heading container">
      <h2 id="featured-title" data-text-reveal>El trabajo<br />habla por nosotros.</h2>
      <p data-text-reveal style="--reveal-delay: 160ms">
        Ideas que pasan del papel a la pantalla. Una selección de procesos, imágenes y relatos en
        movimiento.
      </p>
    </header>

    <div class="work-grid container">
      <article
        v-for="(project, index) in projects"
        :key="project.title"
        class="work-item"
        :class="{ featured: project.featured }"
        @pointerenter="play(index)"
        @pointerleave="stop(index)"
        @focusin="play(index)"
        @focusout="stop(index)"
      >
        <RouterLink to="/proyectos" :aria-label="`Ver proyecto: ${project.title}`">
          <div class="work-media" data-clapper>
            <img :src="project.image" :alt="project.alt" :loading="index ? 'lazy' : 'eager'" />
            <video
              :ref="(element) => setVideo(element as HTMLVideoElement | null, index)"
              :src="project.video"
              :class="{ active: active === index }"
              muted
              loop
              playsinline
              preload="metadata"
              aria-hidden="true"
            ></video>
          </div>
          <div
            class="work-caption"
            data-text-reveal
            :style="`--reveal-delay: ${100 + index * 100}ms`"
          >
            <h3>{{ project.title }}</h3>
            <p>{{ project.category }}</p>
            <span aria-hidden="true">↗</span>
          </div>
        </RouterLink>
      </article>
    </div>
  </section>
</template>

<style scoped>
.featured-work {
  padding-block: var(--space-section);
  background: var(--color-ivory);
  color: var(--color-espresso);
}

.featured-heading {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(16rem, 0.55fr);
  gap: clamp(2rem, 7vw, 8rem);
  align-items: end;
  margin-bottom: clamp(3rem, 6vw, 6rem);
}

.featured-heading h2 {
  max-width: 11ch;
  margin: 0;
  font: 400 clamp(3.4rem, 7.5vw, 6rem) / 0.92 var(--font-display);
  letter-spacing: -0.035em;
}

.featured-heading p {
  max-width: 29rem;
  margin: 0 0 0.35rem;
  color: var(--color-text-muted);
  font-size: 0.88rem;
  line-height: 1.65;
}

.work-grid {
  display: grid;
  grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
  gap: clamp(3rem, 6vw, 7rem) clamp(1.2rem, 2.5vw, 2.5rem);
}

.work-item.featured {
  grid-column: 1 / -1;
}

.work-item a {
  display: block;
  text-decoration: none;
}

.work-media {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--color-beige);
}

.featured .work-media {
  aspect-ratio: 16 / 7.5;
}

.work-media img,
.work-media video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.work-media img {
  filter: saturate(0.72) contrast(1.04);
}

.work-media video {
  opacity: 0;
  transition: opacity 420ms var(--ease-cinematic);
}

.work-media video.active {
  opacity: 1;
}

.work-caption {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.4rem 1rem;
  padding-top: 1.15rem;
  border-top: 1px solid currentColor;
  margin-top: 0.9rem;
}

.work-caption h3 {
  margin: 0;
  font: 400 clamp(1.8rem, 3vw, 3.2rem) / 0.95 var(--font-display);
  letter-spacing: -0.025em;
}

.work-caption p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.62rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.work-caption > span {
  grid-column: 2;
  grid-row: 1 / 3;
  font-size: 1.25rem;
  transition: transform 180ms var(--ease-cinematic);
}

@media (hover: hover) and (pointer: fine) {
  .work-item:hover .work-caption > span {
    transform: translate(0.25rem, -0.25rem);
  }
}

@media (max-width: 800px) {
  .featured-heading,
  .work-grid {
    grid-template-columns: 1fr;
  }

  .featured-heading {
    gap: 1.5rem;
  }

  .work-item.featured {
    grid-column: auto;
  }

  .featured .work-media,
  .work-media {
    aspect-ratio: 4 / 5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .work-media video,
  .work-caption > span {
    transition: none;
  }
}
</style>
