<script setup lang="ts">
import { RouterLink } from 'vue-router'
const projects = [
  {
    number: '01',
    title: 'La imagen detrás de la imagen',
    category: 'Producción · Dirección de fotografía',
    src: '/videos/camera-rig.mp4',
    className: 'project-featured',
  },
  {
    number: '02',
    title: 'Una voz, una presencia',
    category: 'Retrato de marca · Estudio',
    src: '/videos/studio-portrait.mp4',
    className: '',
  },
  {
    number: '03',
    title: 'Construir otros mundos',
    category: 'Producción virtual · Making of',
    src: '/videos/studio-green-screen.mp4',
    className: '',
  },
]
</script>

<template>
  <section id="proyectos" class="projects-section" aria-labelledby="projects-title">
    <header class="projects-heading container">
      <p class="eyebrow">Selected work / 2026</p>
      <h2 id="projects-title">Nuestro archivo<br />en movimiento.</h2>
      <p>Una selección de imágenes, procesos y relatos construidos para mirar de otra manera.</p>
    </header>

    <div class="projects-grid container">
      <article
        v-for="project in projects"
        :key="project.number"
        class="project-card"
        :class="project.className"
      >
        <div class="project-media">
          <video :src="project.src" autoplay muted loop playsinline preload="metadata"></video>
          <span class="project-index">{{ project.number }}</span>
        </div>
        <div class="project-caption">
          <h3>{{ project.title }}</h3>
          <p>{{ project.category }}</p>
          <span aria-hidden="true">↗</span>
        </div>
      </article>
    </div>

    <div class="archive-line container">
      <span>The Eye Code / Bilbao</span>
      <RouterLink to="/contacto"
        >Cuéntanos tu proyecto <span aria-hidden="true">→</span></RouterLink
      >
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
.projects-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2.5rem, 5vw, 6rem) clamp(1rem, 2vw, 2rem);
}
.project-featured {
  grid-column: 1 / -1;
}
.project-media {
  position: relative;
  overflow: hidden;
  aspect-ratio: 16 / 10;
  background: #26221e;
}
.project-featured .project-media {
  aspect-ratio: 16 / 7.8;
}
.project-media video {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition:
    transform 1.1s var(--ease-cinematic),
    filter 1.1s var(--ease-cinematic);
}
.project-index {
  position: absolute;
  top: 1rem;
  left: 1rem;
  display: grid;
  place-items: center;
  width: 2.6rem;
  height: 2.6rem;
  border: 1px solid #fbf9f566;
  border-radius: 50%;
  background: #17151355;
  backdrop-filter: blur(8px);
  font-size: 0.62rem;
}
.project-caption {
  display: grid;
  grid-template-columns: 1fr auto;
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
.project-caption > span {
  grid-column: 2;
  grid-row: 1 / 3;
  font-size: 1.4rem;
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
  .project-featured {
    grid-column: auto;
  }
  .project-featured .project-media,
  .project-media {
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
</style>
