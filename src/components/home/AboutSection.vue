<script setup lang="ts">
import { computed, onBeforeUnmount, ref } from 'vue'

type Profile = {
  id: string
  name: string
  firstName: string
  role: string
  image: string
  position: string
  biography: string
  quote: string
}

const profiles: Profile[] = [
  {
    id: 'saioa',
    name: 'Saioa Martín',
    firstName: 'Saioa',
    role: 'CEO · Dirección creativa · Producción audiovisual',
    image: '/images/projects/saioa.jpg',
    position: '50% 23%',
    biography:
      'Me mueve el poder de las historias, la estética y las personas con algo que decir. Dirijo, produzco y acompaño proyectos que buscan algo más que visibilidad: buscan una identidad real. Creo en el talento que aún no ha tenido su oportunidad y en el audiovisual como herramienta para abrir caminos.',
    quote: 'Cada proyecto tiene algo único; mi trabajo es hacerlo visible.',
  },
  {
    id: 'hector',
    name: 'Héctor Hernández',
    firstName: 'Héctor',
    role: 'Desarrollo web · Tecnología · Producción digital',
    image: '/images/projects/hector.JPG',
    position: '50% 30%',
    biography:
      'Me encargo de que las ideas funcionen. Desarrollo, implemento y doy soporte técnico a los proyectos de The Eye Code, creando soluciones digitales que conecten con la visión creativa y la hagan realidad.',
    quote: 'Detrás de cada historia hay una estructura que la sostiene.',
  },
]

const activeIndex = ref(0)
const activeProfile = computed(() => profiles[activeIndex.value]!)
const carousel = ref<HTMLElement>()
let pointerFrame = 0

function updatePointer(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  cancelAnimationFrame(pointerFrame)
  pointerFrame = requestAnimationFrame(() => {
    const element = carousel.value
    if (!element) return
    const rect = element.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    element.style.setProperty('--pointer-x', `${x * -1.2}rem`)
    element.style.setProperty('--pointer-y', `${y * -0.8}rem`)
  })
}

function resetPointer() {
  carousel.value?.style.setProperty('--pointer-x', '0rem')
  carousel.value?.style.setProperty('--pointer-y', '0rem')
}

onBeforeUnmount(() => cancelAnimationFrame(pointerFrame))
</script>

<template>
  <section
    id="nosotros"
    ref="carousel"
    class="about-carousel"
    aria-labelledby="about-title"
    @pointermove="updatePointer"
    @pointerleave="resetPointer"
  >
    <div class="portrait-stack" aria-hidden="true">
      <div
        v-for="(profile, index) in profiles"
        :key="profile.id"
        class="portrait-frame"
        :class="{ 'portrait-frame--active': activeIndex === index }"
      >
        <img
          class="portrait"
          :src="profile.image"
          alt=""
          :style="{ objectPosition: profile.position }"
          :fetchpriority="index === 0 ? 'high' : 'auto'"
        />
      </div>
    </div>
    <div class="portrait-shade" aria-hidden="true"></div>

    <div class="about-content container">
      <header class="about-intro">
        <div>
          <p class="eyebrow">Nosotros</p>
          <h1 id="about-title" class="animated-title" aria-label="Dos miradas. Una forma de crear.">
            <span class="title-line" aria-hidden="true">
              <span
                v-for="(letter, index) in 'Dos miradas.'.split('')"
                :key="`line-one-${index}`"
                class="title-letter"
                :style="{ '--letter-index': index }"
                >{{ letter }}</span
              >
            </span>
            <span class="title-line" aria-hidden="true">
              <span
                v-for="(letter, index) in 'Una forma de crear.'.split('')"
                :key="`line-two-${index}`"
                class="title-letter"
                :style="{ '--letter-index': index + 12 }"
                >{{ letter }}</span
              >
            </span>
            <span class="title-mobile" aria-hidden="true">
              <span class="title-mobile-line">
                <span
                  v-for="(letter, index) in 'Dos miradas.'.split('')"
                  :key="`mobile-one-${index}`"
                  class="title-letter"
                  :style="{ '--letter-index': index }"
                  >{{ letter }}</span
                >
              </span>
              <span class="title-mobile-line">
                <span
                  v-for="(letter, index) in 'Una forma'.split('')"
                  :key="`mobile-two-${index}`"
                  class="title-letter"
                  :style="{ '--letter-index': index + 12 }"
                  >{{ letter }}</span
                >
              </span>
              <span class="title-mobile-line">
                <span
                  v-for="(letter, index) in 'de crear.'.split('')"
                  :key="`mobile-three-${index}`"
                  class="title-letter"
                  :style="{ '--letter-index': index + 21 }"
                  >{{ letter }}</span
                >
              </span>
            </span>
          </h1>
        </div>
      </header>

      <div class="about-bottom">
        <div :key="activeProfile.id" class="profile-copy" aria-live="polite">
          <p class="profile-role">{{ activeProfile.role }}</p>
          <p class="profile-biography">{{ activeProfile.biography }}</p>
          <blockquote>«{{ activeProfile.quote }}»</blockquote>
        </div>

        <div class="profile-controls">
          <div class="profile-picker" aria-label="Seleccionar integrante del equipo">
            <button
              v-for="(profile, index) in profiles"
              :key="profile.id"
              class="profile-option"
              :class="{ 'profile-option--active': activeIndex === index }"
              type="button"
              :aria-label="`Mostrar a ${profile.name}`"
              :aria-pressed="activeIndex === index"
              @click="activeIndex = index"
            >
              <span class="active-mark" aria-hidden="true"></span>
              <span class="profile-thumbnail">
                <img :src="profile.image" alt="" :style="{ objectPosition: profile.position }" />
              </span>
              <span class="profile-first-name">{{ profile.firstName }}</span>
            </button>
          </div>

          <div class="profile-meta">
            <p :key="activeProfile.name" class="profile-name">{{ activeProfile.name }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-carousel {
  --pointer-x: 0rem;
  --pointer-y: 0rem;
  position: relative;
  min-height: 100svh;
  overflow: hidden;
  isolation: isolate;
  background: #0b0b0b;
  color: var(--color-ivory);
}
.portrait-stack,
.portrait-shade {
  position: absolute;
  inset: 0;
}
.portrait-frame {
  position: absolute;
  inset: 0;
  overflow: hidden;
  opacity: 0;
  transition: opacity 700ms ease-out;
}
.portrait-frame--active {
  opacity: 1;
}
.portrait {
  position: absolute;
  inset: -2.5%;
  width: 105%;
  height: 105%;
  object-fit: cover;
  filter: saturate(0.82) contrast(1.03);
  animation: portrait-drift 14s ease-in-out infinite alternate;
  will-change: transform;
}
.portrait-shade {
  background:
    linear-gradient(90deg, rgb(5 5 5 / 64%) 0%, rgb(5 5 5 / 18%) 58%, rgb(5 5 5 / 38%) 100%),
    linear-gradient(180deg, rgb(5 5 5 / 42%) 0%, transparent 38%, rgb(5 5 5 / 78%) 100%);
}
.about-content {
  position: relative;
  z-index: 1;
  display: flex;
  min-height: 100svh;
  flex-direction: column;
  justify-content: space-between;
  padding-top: clamp(7.8rem, 14vh, 10.5rem);
  padding-bottom: clamp(1.5rem, 4vh, 3rem);
}
.about-intro {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(15rem, 24rem);
  gap: 3rem;
  align-items: start;
}
.about-intro .eyebrow {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0 0 1.25rem;
}
.about-intro h1 {
  max-width: 55rem;
  margin: 0;
  font: 400 clamp(3.5rem, 7.2vw, 7.5rem) / 0.82 var(--font-display);
  letter-spacing: -0.055em;
  text-wrap: balance;
}
.animated-title .title-line {
  display: block;
  width: fit-content;
}
.animated-title .title-mobile {
  display: none;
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
.about-lead {
  max-width: 23rem;
  margin: 1.8rem 0 0;
  color: rgb(245 240 232 / 82%);
  font-size: clamp(0.8rem, 1vw, 0.96rem);
  line-height: 1.7;
}
.about-bottom {
  display: grid;
  grid-template-columns: minmax(18rem, 32rem) minmax(24rem, 1fr);
  gap: clamp(2rem, 7vw, 8rem);
  align-items: end;
}
.profile-copy {
  animation: copy-in 500ms var(--ease-cinematic) both;
}
.profile-role {
  margin: 0 0 1rem;
  color: var(--color-beige);
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  line-height: 1.6;
  text-transform: uppercase;
}
.profile-biography {
  margin: 0;
  color: rgb(245 240 232 / 82%);
  font-size: clamp(0.76rem, 0.9vw, 0.9rem);
  line-height: 1.65;
}
.profile-copy blockquote {
  margin: 1.1rem 0 0;
  color: var(--color-ivory);
  font: italic 400 clamp(1.05rem, 1.6vw, 1.4rem) / 1.25 var(--font-display);
}
.profile-controls {
  min-width: 0;
}
.profile-picker {
  display: flex;
  gap: 0.85rem;
  align-items: end;
  margin-bottom: 1.25rem;
}
.profile-option {
  display: grid;
  padding: 0;
  border: 0;
  background: transparent;
  color: rgb(245 240 232 / 62%);
  cursor: pointer;
  gap: 0.45rem;
  justify-items: center;
  transition: color 250ms ease;
}
.profile-first-name {
  font-family: var(--font-display);
  font-size: clamp(0.9rem, 1.15vw, 1.08rem);
  font-weight: 400;
  letter-spacing: 0.015em;
  line-height: 1;
}
.profile-option--active {
  color: var(--color-ivory);
}
.active-mark {
  width: 0.25rem;
  height: 0.25rem;
  border-radius: 50%;
  background: var(--color-ivory);
  opacity: 0;
  transition: opacity 250ms ease;
}
.profile-option--active .active-mark {
  opacity: 1;
}
.profile-thumbnail {
  width: 3.5rem;
  height: 3.5rem;
  overflow: hidden;
  border: 1px solid transparent;
  border-radius: 50%;
  transition:
    border-color 250ms ease,
    transform 350ms var(--ease-cinematic);
}
.profile-thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.profile-option--active .profile-thumbnail {
  border-color: var(--color-ivory);
  transform: translateY(-0.2rem);
}
.profile-meta {
  display: grid;
  grid-template-columns: 1fr auto auto;
  gap: 2rem;
  align-items: center;
  padding-top: 1rem;
  font-size: 0.72rem;
}
.profile-meta p {
  margin: 0;
}
.profile-meta span {
  color: rgb(245 240 232 / 60%);
}
.profile-meta a {
  text-decoration: none;
}
.profile-name {
  animation: copy-in 500ms var(--ease-cinematic) both;
  font-family: var(--font-display);
  font-size: clamp(1.35rem, 2vw, 1.9rem);
  font-weight: 400;
  letter-spacing: 0.015em;
  line-height: 1;
}
@keyframes copy-in {
  from {
    opacity: 0;
    transform: translateY(0.3rem);
  }
}
@keyframes portrait-drift {
  from {
    transform: translate3d(calc(var(--pointer-x) - 0.45rem), calc(var(--pointer-y) - 0.2rem), 0)
      scale(1.025);
  }
  to {
    transform: translate3d(calc(var(--pointer-x) + 0.45rem), calc(var(--pointer-y) + 0.2rem), 0)
      scale(1.065);
  }
}
@media (hover: hover) and (pointer: fine) {
  .profile-option:hover {
    color: var(--color-ivory);
  }
  .profile-option:hover .profile-thumbnail {
    transform: translateY(-0.2rem);
  }
  .profile-meta a:hover {
    color: var(--color-beige);
  }
}
@media (min-width: 801px) {
  .portrait-frame {
    right: 0;
    left: auto;
    width: 70%;
  }
  .portrait {
    object-fit: contain;
    object-position: center !important;
  }
}
@media (max-width: 800px) {
  .about-carousel,
  .about-content {
    min-height: max(100svh, 53rem);
  }
  .portrait-shade {
    background: linear-gradient(
      180deg,
      rgb(5 5 5 / 52%) 0%,
      rgb(5 5 5 / 12%) 38%,
      rgb(5 5 5 / 86%) 74%,
      rgb(5 5 5 / 96%) 100%
    );
  }
  .about-content {
    padding-top: 7.5rem;
    padding-bottom: 1.25rem;
  }
  .about-intro {
    display: block;
    text-align: center;
  }
  .about-intro h1 {
    max-width: 100%;
    font-size: clamp(2.65rem, 12vw, 4rem);
    line-height: 0.92;
  }
  .animated-title .title-line {
    display: none;
  }
  .animated-title .title-mobile {
    display: grid;
    justify-items: center;
  }
  .portrait {
    inset: 9rem -2.5% auto;
  }
  .about-lead {
    display: none;
  }
  .about-bottom {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
    align-items: stretch;
  }
  .profile-controls {
    order: -1;
  }
  .profile-meta {
    grid-template-columns: 1fr auto;
  }
  .profile-meta span {
    display: none;
  }
  .profile-thumbnail {
    width: 3rem;
    height: 3rem;
  }
  .profile-first-name {
    font-size: 1rem;
  }
  .profile-name {
    font-size: 1.5rem;
  }
}
@media (max-height: 720px) and (min-width: 801px) {
  .profile-biography {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
  }
}
@media (prefers-reduced-motion: reduce) {
  .portrait-frame,
  .profile-option,
  .profile-thumbnail,
  .active-mark {
    transition: none;
  }
  .profile-copy,
  .profile-name {
    animation: none;
  }
  .portrait {
    animation: none;
    transform: none;
  }
  .animated-title .title-letter {
    opacity: 1;
    animation: none;
    filter: none;
    transform: none;
  }
}
</style>
