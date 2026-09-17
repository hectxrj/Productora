<script setup lang="ts">
import { ref } from 'vue'

const stage = ref<HTMLElement>()

function moveLens(event: PointerEvent) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const element = stage.value
  if (!element) return
  const bounds = element.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  const y = (event.clientY - bounds.top) / bounds.height
  element.style.setProperty('--lens-x', `${(0.5 - y) * 16}deg`)
  element.style.setProperty('--lens-y', `${(x - 0.5) * 20}deg`)
  element.style.setProperty('--shine-x', `${x * 100}%`)
  element.style.setProperty('--shine-y', `${y * 100}%`)
}

function resetLens() {
  stage.value?.style.setProperty('--lens-x', '0deg')
  stage.value?.style.setProperty('--lens-y', '0deg')
  stage.value?.style.setProperty('--shine-x', '32%')
  stage.value?.style.setProperty('--shine-y', '24%')
}
</script>

<template>
  <section
    ref="stage"
    class="lens-section"
    aria-labelledby="lens-title"
    @pointermove="moveLens"
    @pointerleave="resetLens"
  >
    <div class="lens-copy">
      <p class="eyebrow">Una mirada en profundidad</p>
      <h2 id="lens-title">La imagen también<br /><em>se puede sentir.</em></h2>
      <p>
        Cada plano nace de una intención. Luz, materia y movimiento se encuentran para construir una
        imagen con identidad.
      </p>
    </div>

    <div class="lens-stage" aria-hidden="true">
      <div class="lens-shadow"></div>
      <div class="lens-object">
        <div class="lens-rim">
          <div class="lens-glass">
            <span v-for="ring in 5" :key="ring" :class="`ring ring-${ring}`"></span>
            <span class="aperture"></span>
            <span class="flare"></span>
          </div>
        </div>
      </div>
      <span class="orbit orbit-one"></span>
      <span class="orbit orbit-two"></span>
    </div>
  </section>
</template>

<style scoped>
.lens-section {
  --lens-x: 0deg;
  --lens-y: 0deg;
  --shine-x: 32%;
  --shine-y: 24%;
  position: relative;
  display: grid;
  grid-template-columns: minmax(18rem, 0.8fr) minmax(28rem, 1.2fr);
  align-items: center;
  min-height: min(58rem, 90svh);
  padding: clamp(6rem, 10vw, 10rem) var(--space-gutter);
  overflow: hidden;
  background: radial-gradient(circle at 76% 42%, #c6a88b33, transparent 32%), var(--color-ivory);
  color: var(--color-espresso);
  perspective: 1100px;
}
.lens-copy {
  position: relative;
  z-index: 2;
  max-width: 36rem;
}
.lens-copy h2 {
  margin: 1.5rem 0 2rem;
  font: 400 clamp(3.2rem, 6vw, 6.8rem) / 0.92 var(--font-display);
  letter-spacing: -0.045em;
}
.lens-copy h2 em {
  color: var(--color-camel);
  font-weight: 400;
}
.lens-copy > p:last-child {
  max-width: 27rem;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}
.lens-stage {
  position: relative;
  display: grid;
  place-items: center;
  aspect-ratio: 1;
  transform-style: preserve-3d;
}
.lens-object {
  position: relative;
  z-index: 2;
  width: min(34vw, 31rem);
  min-width: 20rem;
  aspect-ratio: 1;
  transform: rotateX(var(--lens-x)) rotateY(var(--lens-y)) rotateZ(-7deg);
  transform-style: preserve-3d;
  transition: transform 0.8s var(--ease-cinematic);
  animation: lens-float 7s ease-in-out infinite;
}
.lens-rim {
  width: 100%;
  height: 100%;
  padding: clamp(1rem, 2vw, 1.8rem);
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    #f5e7d4 0%,
    #7a5c43 19%,
    #1d1713 48%,
    #c59870 73%,
    #39291f 100%
  );
  box-shadow:
    -1.8rem 2.2rem 4rem #47332644,
    inset 0 0 0 2px #fff7e766,
    inset 0 0 1.5rem #000000b3;
  transform: translateZ(3rem);
}
.lens-glass {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  border: 1px solid #e3c6a866;
  border-radius: 50%;
  background:
    radial-gradient(circle at var(--shine-x) var(--shine-y), #fce8d699 0 3%, transparent 17%),
    radial-gradient(circle at 42% 38%, #93694e 0 8%, #302a2a 26%, #0e1114 54%, #050607 73%);
  box-shadow:
    inset 0 0 3rem #000,
    inset 0 0 0 1rem #17110ecc;
}
.ring,
.aperture,
.flare {
  position: absolute;
  inset: 50% auto auto 50%;
  border-radius: 50%;
  transform: translate(-50%, -50%);
}
.ring {
  border: 1px solid #d7a77c38;
  box-shadow: inset 0 0 1rem #bd8d6840;
}
.ring-1 {
  width: 84%;
  height: 84%;
}
.ring-2 {
  width: 69%;
  height: 69%;
}
.ring-3 {
  width: 54%;
  height: 54%;
}
.ring-4 {
  width: 39%;
  height: 39%;
}
.ring-5 {
  width: 25%;
  height: 25%;
}
.aperture {
  width: 38%;
  height: 38%;
  background: conic-gradient(from 12deg, #171312, #8e684f, #211a17, #a67c5b, #171312);
  clip-path: polygon(50% 0, 89% 18%, 100% 58%, 73% 91%, 31% 96%, 3% 63%, 10% 22%);
  animation: aperture-turn 18s linear infinite;
}
.aperture::after {
  content: '';
  position: absolute;
  inset: 25%;
  border-radius: 50%;
  background: #030303;
  box-shadow: 0 0 1.6rem #d1a07955;
}
.flare {
  top: 32%;
  left: 34%;
  width: 15%;
  height: 5%;
  background: #fff4e3b3;
  filter: blur(5px);
  transform: rotate(-35deg);
}
.lens-shadow {
  position: absolute;
  z-index: 1;
  bottom: 16%;
  width: 55%;
  height: 10%;
  border-radius: 50%;
  background: #5039274d;
  filter: blur(22px);
  transform: rotate(-5deg);
}
.orbit {
  position: absolute;
  border: 1px solid #a77c5538;
  border-radius: 50%;
  pointer-events: none;
}
.orbit-one {
  width: 75%;
  height: 75%;
  transform: rotateX(68deg) rotateZ(-8deg);
}
.orbit-two {
  width: 88%;
  height: 45%;
  transform: rotateY(64deg) rotateZ(13deg);
}
.lens-note {
  position: absolute;
  right: var(--space-gutter);
  bottom: 2rem;
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.58rem;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
@keyframes lens-float {
  0%,
  100% {
    translate: 0 -0.5rem;
  }
  50% {
    translate: 0 0.8rem;
  }
}
@keyframes aperture-turn {
  to {
    rotate: 1turn;
  }
}
@media (max-width: 800px) {
  .lens-section {
    grid-template-columns: 1fr;
    min-height: auto;
    padding-bottom: 6rem;
  }
  .lens-stage {
    margin-top: 2rem;
  }
  .lens-object {
    width: min(72vw, 25rem);
    min-width: 0;
  }
  .lens-note {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .lens-object,
  .aperture {
    animation: none;
  }
}
</style>
