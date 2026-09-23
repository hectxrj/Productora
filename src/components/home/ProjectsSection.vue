<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

const titleLines = [
  { text: 'Nuestro', offset: 0 },
  { text: 'archivo', offset: 7 },
  { text: 'en', offset: 14 },
  { text: 'movimiento.', offset: 16 },
]

const projects = [
  {
    title: 'La imagen detrás de la imagen',
    category: 'Producción · Dirección de fotografía',
    src: '/videos/camera-rig.mp4',
    format: 'featured',
  },
  {
    title: 'FINELINE by Skinsoul',
    category: 'Contenido de marca · Producción audiovisual',
    src: '/videos/projects/fineline.mp4',
    format: 'vertical',
  },
  {
    title: 'REFEER',
    category: 'Campaña audiovisual · Dirección y producción',
    src: '/videos/projects/refeer.mp4',
    format: 'landscape',
  },
]

const videos: HTMLVideoElement[] = []
let observer: IntersectionObserver | undefined

function setVideo(element: HTMLVideoElement | null, index: number) {
  if (element) videos[index] = element
}

onMounted(() => {
  if (!('IntersectionObserver' in window)) return

  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target as HTMLVideoElement
        if (entry.isIntersecting && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
          void video.play()
        } else {
          video.pause()
        }
      })
    },
    { rootMargin: '20% 0px', threshold: 0.15 },
  )

  videos.forEach((video) => observer?.observe(video))
})

onUnmounted(() => {
  observer?.disconnect()
  videos.forEach((video) => video.pause())
})
</script>

<template>
  <section id="proyectos" class="projects-section" aria-labelledby="projects-title">
    <header class="projects-heading container">
      <p class="eyebrow">Selected work / 2026</p>
      <h2 id="projects-title" class="animated-title" aria-label="Nuestro archivo en movimiento.">
        <span v-for="line in titleLines" :key="line.text" class="title-line" aria-hidden="true">
          <span
            v-for="(letter, index) in line.text.split('')"
            :key="`${line.text}-${index}`"
            class="title-letter"
            :style="{ '--letter-index': index + line.offset }"
            >{{ letter }}</span
          >
        </span>
      </h2>
      <p>Una selección de imágenes, procesos y relatos construidos para mirar de otra manera.</p>
    </header>

    <div class="projects-grid container">
      <article
        v-for="(project, index) in projects"
        :key="project.title"
        class="project-card"
        :class="`project-card--${project.format}`"
      >
        <div class="project-media">
          <video
            :ref="(element) => setVideo(element as HTMLVideoElement | null, index)"
            :src="project.src"
            muted
            loop
            playsinline
            preload="metadata"
          ></video>
        </div>
        <div class="project-caption">
          <h3>{{ project.title }}</h3>
          <p>{{ project.category }}</p>
        </div>
      </article>
    </div>

    <div class="archive-line container">
      <span>The Eye Code / Bilbao</span>
      <RouterLink to="/contacto">Cuéntanos tu proyecto</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.projects-section {
  padding-block: clamp(6rem, 11vw, 11rem) 3rem;
  background: var(--color-charcoal);
  color: var(--color-background);
}
.projects-heading {
  display: grid;
  grid-template-columns: 1.2fr 2.5fr 1fr;
  gap: 2rem;
  align-items: end;
  margin-bottom: clamp(4rem, 8vw, 8rem);
}
.projects-heading .eyebrow,
.projects-heading > p:last-child {
  margin: 0;
  color: #d9cbbbba;
}
.projects-heading > p:last-child {
  max-width: 19rem;
  font-size: 0.78rem;
}
.projects-heading h2 {
  margin: 0;
  font: 500 clamp(3.2rem, 7.5vw, 8rem) / 0.86 var(--font-body);
  letter-spacing: -0.065em;
  text-transform: uppercase;
}
.animated-title .title-line {
  display: block;
  width: fit-content;
  white-space: nowrap;
}
.animated-title .title-letter {
  display: inline-block;
  opacity: 0;
  transform: translateY(0.22em) rotateX(90deg);
  transform-origin: 50% 70%;
  transform-style: preserve-3d;
  white-space: pre;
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
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2.5rem, 5vw, 6rem) clamp(1rem, 2vw, 2rem);
}
.project-card--featured {
  grid-column: 1 / -1;
}
.project-media {
  position: relative;
  overflow: hidden;
  background: #1f1f1f;
}
.project-card--featured .project-media {
  aspect-ratio: 16 / 7.8;
}
.project-card--vertical .project-media {
  aspect-ratio: 4 / 5;
}
.project-card--landscape .project-media {
  aspect-ratio: 16 / 10;
}
.project-media video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition:
    transform 1.1s var(--ease-cinematic),
    filter 1.1s var(--ease-cinematic);
}
.project-caption {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.25rem 1rem;
  padding-top: 1rem;
  border-top: 1px solid #d9cbbb55;
  margin-top: 1rem;
}
.project-caption h3 {
  margin: 0;
  font: 400 clamp(1.5rem, 2.4vw, 2.5rem) / 1 var(--font-display);
}
.project-caption p {
  margin: 0;
  color: #d9cbbbba;
  font-size: 0.62rem;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}
.archive-line {
  display: flex;
  justify-content: space-between;
  margin-top: clamp(5rem, 10vw, 10rem);
  padding-top: 1.5rem;
  border-top: 1px solid #d9cbbb55;
  font-size: 0.62rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.archive-line a {
  display: flex;
  gap: 2rem;
  text-decoration: none;
}
@media (hover: hover) and (pointer: fine) {
  .project-card:hover video {
    transform: scale(1.025);
    filter: contrast(1.05);
  }
}
@media (max-width: 800px) {
  .projects-heading {
    grid-template-columns: 1fr;
  }
  .projects-heading h2 {
    font-size: clamp(3rem, 15vw, 5.5rem);
  }
  .projects-grid {
    grid-template-columns: 1fr;
  }
  .project-card--featured {
    grid-column: auto;
  }
  .project-card--featured .project-media,
  .project-card--landscape .project-media {
    aspect-ratio: 4 / 5;
  }
  .project-media video {
    object-position: center;
  }
  .archive-line {
    align-items: flex-start;
    flex-direction: column;
    gap: 1.5rem;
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
