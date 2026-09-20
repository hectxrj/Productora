<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'

const scrollArea = ref<HTMLElement>()
const progress = ref(0)
let frame = 0

const dissolveRadius = computed(() => progress.value * 80)
const saioaOpacity = computed(() => Math.max(0, 1 - progress.value * 3.2))
const manifestoOpacity = computed(() => Math.max(0, 1 - Math.abs(progress.value - 0.5) * 5.5))
const hectorOpacity = computed(() => Math.max(0, Math.min(1, (progress.value - 0.62) * 3.2)))
const backSaturation = computed(() => Math.max(0.15, Math.min(1, progress.value * 1.35)))
const backBrightness = computed(() => 0.42 + progress.value * 0.4)
const edgeOpacity = computed(() => (progress.value > 0.05 && progress.value < 0.95 ? 0.65 : 0))

function updateProgress() {
  frame = 0
  const element = scrollArea.value
  if (!element) return
  const rect = element.getBoundingClientRect()
  const distance = element.offsetHeight - window.innerHeight
  progress.value = Math.max(0, Math.min(1, -rect.top / Math.max(1, distance)))
}

function requestProgressUpdate() {
  if (!frame) frame = requestAnimationFrame(updateProgress)
}

onMounted(() => {
  updateProgress()
  window.addEventListener('scroll', requestProgressUpdate, { passive: true })
  window.addEventListener('resize', requestProgressUpdate)
})

onUnmounted(() => {
  window.removeEventListener('scroll', requestProgressUpdate)
  window.removeEventListener('resize', requestProgressUpdate)
  cancelAnimationFrame(frame)
})
</script>

<template>
  <section id="nosotros" class="about-story" aria-labelledby="about-title">
    <div ref="scrollArea" class="about-scroll">
      <div class="about-sticky">
        <svg
          class="portrait-transition"
          viewBox="0 0 100 100"
          preserveAspectRatio="xMidYMid slice"
          role="img"
          aria-label="Saioa Martín y Héctor Hernández, fundadores de The Eye Code"
        >
          <defs>
            <filter id="dissolve-noise" x="-30%" y="-30%" width="160%" height="160%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency="0.045 0.08"
                numOctaves="3"
                seed="17"
                result="noise"
              />
              <feDisplacementMap in="SourceGraphic" in2="noise" scale="7" />
            </filter>
            <mask
              id="portrait-dissolve"
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="100"
              height="100"
            >
              <rect width="100" height="100" fill="white" />
              <circle
                cx="50"
                cy="48"
                :r="dissolveRadius"
                fill="black"
                filter="url(#dissolve-noise)"
              />
            </mask>
            <linearGradient id="portrait-shade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#171310" stop-opacity="0.12" />
              <stop offset="0.62" stop-color="#171310" stop-opacity="0.2" />
              <stop offset="1" stop-color="#100d0b" stop-opacity="0.88" />
            </linearGradient>
          </defs>

          <image
            href="/images/projects/hector.JPG"
            width="100"
            height="100"
            preserveAspectRatio="xMidYMid slice"
            :style="{
              filter: `saturate(${backSaturation}) brightness(${backBrightness}) contrast(1.08)`,
            }"
          />
          <image
            href="/images/projects/saioa.jpg"
            width="100"
            height="124"
            y="-15"
            preserveAspectRatio="xMidYMin slice"
            mask="url(#portrait-dissolve)"
            class="portrait-front portrait-front--saioa"
          />
          <circle
            class="dissolve-edge"
            cx="50"
            cy="48"
            :r="dissolveRadius"
            :opacity="edgeOpacity"
            filter="url(#dissolve-noise)"
          />
          <rect width="100" height="100" fill="url(#portrait-shade)" />
        </svg>

        <div class="about-frame" aria-hidden="true"></div>

        <div class="story-panel story-saioa" :style="{ opacity: saioaOpacity }">
          <h1 id="about-title">Saioa<br />Martín</h1>
          <p class="profile-role">CEO · Dirección creativa<br />Producción audiovisual</p>
          <span class="profile-bio">
            Me mueve el poder de las historias, la estética y las personas con algo que decir.
            Dirijo, produzco y acompaño proyectos que buscan algo más que visibilidad: buscan una
            identidad real. Creo en el talento que aún no ha tenido su oportunidad y en el
            audiovisual como herramienta para abrir caminos.
          </span>
          <blockquote>«Cada proyecto tiene algo único; mi trabajo es hacerlo visible.»</blockquote>
        </div>

        <div class="story-panel story-manifesto" :style="{ opacity: manifestoOpacity }">
          <p>Dos perspectivas · Una misma dirección</p>
          <h2>Las ideas también necesitan <em>personas.</em></h2>
          <span>The Eye Code nace de dos miradas complementarias: creatividad y tecnología.</span>
        </div>

        <div class="story-panel story-hector" :style="{ opacity: hectorOpacity }">
          <h2>Héctor<br />Hernández</h2>
          <p class="profile-role">Desarrollo web · Tecnología<br />Producción digital</p>
          <span class="profile-bio">
            Me encargo de que las ideas funcionen. Desarrollo, implemento y doy soporte técnico a
            los proyectos de The Eye Code, creando soluciones digitales que conecten con la visión
            creativa y la hagan realidad.
          </span>
          <blockquote>«Detrás de cada historia hay una estructura que la sostiene.»</blockquote>
        </div>

        <div class="scroll-progress" aria-hidden="true">
          <span :style="{ transform: `scaleX(${progress})` }"></span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about-story {
  position: relative;
  color: #f5eee6;
  background: #171310;
}
.about-scroll {
  height: 300svh;
}
.about-sticky {
  position: sticky;
  top: 0;
  height: 100svh;
  overflow: hidden;
  background: #171310;
}
.portrait-transition {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
.portrait-transition image {
  transform-origin: center;
  transition: filter 120ms linear;
}
.portrait-front {
  filter: saturate(0.72) brightness(0.76) contrast(1.06);
}
.dissolve-edge {
  fill: none;
  stroke: #d5b18f;
  stroke-width: 0.22;
  transition: opacity 180ms ease;
}
.about-frame {
  position: absolute;
  inset: clamp(7.3rem, 11vw, 9.5rem) var(--space-gutter) auto;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  color: #f5eee6ba;
  font-size: 0.58rem;
  letter-spacing: 0.24em;
  text-transform: uppercase;
}
.story-panel {
  position: absolute;
  z-index: 2;
  max-width: min(38rem, calc(100% - var(--space-gutter) * 2));
  pointer-events: none;
  transition: opacity 80ms linear;
}
.story-panel > p {
  margin: 1.35rem 0 1.7rem;
  color: #d6c5b4;
  font-size: 0.61rem;
  letter-spacing: 0.22em;
  line-height: 1.6;
  text-transform: uppercase;
}
.story-panel h1,
.story-panel h2 {
  position: relative;
  width: fit-content;
  margin: 0;
  color: #f5eee6;
  font: 400 clamp(3.2rem, 5.6vw, 5rem) / 0.72 var(--font-display);
  letter-spacing: -0.035em;
  text-wrap: balance;
  text-transform: uppercase;
}
.story-panel h2 em {
  color: #c49a73;
  font-weight: 400;
}
.story-panel blockquote,
.story-panel > span {
  display: block;
  max-width: 28rem;
  margin: 1.8rem 0 0;
  color: #e1d6ca;
  font: italic 400 clamp(1.2rem, 2vw, 1.7rem) / 1.25 var(--font-display);
}
.story-panel .profile-bio {
  max-width: 25rem;
  margin-top: 0;
  color: #d2c8bd;
  font-family: var(--font-body);
  font-size: clamp(0.74rem, 0.85vw, 0.86rem);
  font-style: normal;
  line-height: 1.65;
}
.story-saioa {
  width: min(31rem, calc(100% - var(--space-gutter) * 2));
  bottom: clamp(4rem, 8vw, 7rem);
  left: var(--space-gutter);
}
.story-manifesto {
  top: 50%;
  left: 50%;
  width: min(52rem, calc(100% - var(--space-gutter) * 2));
  max-width: none;
  text-align: center;
  transform: translate(-50%, -50%);
}
.story-manifesto h2 {
  margin-inline: auto;
  font-size: clamp(3.8rem, 8vw, 7.5rem);
  text-transform: none;
}
.story-manifesto > span {
  margin-inline: auto;
  font-family: var(--font-body);
  font-size: clamp(0.78rem, 1.2vw, 0.96rem);
  font-style: normal;
  line-height: 1.7;
}
.story-hector {
  width: min(31rem, calc(100% - var(--space-gutter) * 2));
  right: var(--space-gutter);
  bottom: clamp(4rem, 8vw, 7rem);
  text-align: right;
}
.story-hector h2 {
  margin-left: auto;
}
.story-hector blockquote {
  margin-left: auto;
}
.story-hector .profile-bio {
  margin-left: auto;
}
.scroll-progress {
  position: absolute;
  right: var(--space-gutter);
  bottom: 2rem;
  left: var(--space-gutter);
  z-index: 2;
  height: 1px;
  overflow: hidden;
  background: #f5eee633;
}
.scroll-progress span {
  display: block;
  width: 100%;
  height: 100%;
  background: #d5b18f;
  transform-origin: left;
}
@media (max-width: 700px) {
  .about-story {
    height: auto;
  }
  .about-scroll {
    height: 250svh;
  }
  .about-frame {
    top: 6.6rem;
  }
  .about-frame span:last-child {
    display: none;
  }
  .portrait-front--saioa {
    y: -23px;
    height: 132px;
  }
  .story-panel h1,
  .story-panel h2,
  .story-manifesto h2 {
    font-size: clamp(3.5rem, 17vw, 5.2rem);
  }
  .story-saioa,
  .story-hector {
    right: var(--space-gutter);
    bottom: 5rem;
    left: var(--space-gutter);
  }
  .story-hector {
    text-align: left;
  }
  .story-hector blockquote {
    margin-left: 0;
  }
  .story-hector .profile-bio {
    margin-left: 0;
  }
  .story-manifesto {
    width: calc(100% - var(--space-gutter) * 2);
    text-align: left;
  }
  .story-manifesto > span {
    margin-left: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .about-scroll {
    height: auto;
  }
  .about-sticky {
    position: relative;
  }
  .portrait-transition image:first-of-type,
  .dissolve-edge,
  .story-saioa,
  .story-manifesto,
  .scroll-progress {
    display: none;
  }
  .story-hector {
    opacity: 1 !important;
  }
}
</style>
