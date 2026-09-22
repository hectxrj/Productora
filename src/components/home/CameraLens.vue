<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue'

const stage = ref<HTMLElement>()
let frame = 0

function moveLens(event: PointerEvent) {
  if (
    !matchMedia('(hover: hover) and (pointer: fine)').matches ||
    matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return

  const element = stage.value
  if (!element) return
  const bounds = element.getBoundingClientRect()
  const x = (event.clientX - bounds.left) / bounds.width
  const y = (event.clientY - bounds.top) / bounds.height

  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    element.style.setProperty('--tilt-x', `${(0.5 - y) * 12}deg`)
    element.style.setProperty('--tilt-y', `${(x - 0.5) * 16}deg`)
    element.style.setProperty('--light-x', `${x * 100}%`)
    element.style.setProperty('--light-y', `${y * 100}%`)
  })
}

function resetLens() {
  const element = stage.value
  if (!element) return
  element.style.setProperty('--tilt-x', '-2deg')
  element.style.setProperty('--tilt-y', '5deg')
  element.style.setProperty('--light-x', '32%')
  element.style.setProperty('--light-y', '25%')
}

onBeforeUnmount(() => cancelAnimationFrame(frame))
</script>

<template>
  <section
    ref="stage"
    class="camera-lens"
    aria-labelledby="lens-title"
    @pointermove="moveLens"
    @pointerleave="resetLens"
  >
    <div class="lens-intro container">
      <p data-text-reveal>Una mirada propia</p>
      <h2 id="lens-title" data-text-reveal style="--reveal-delay: 140ms">
        Cada historia pide<br /><em>su propio enfoque.</em>
      </h2>
    </div>

    <div class="lens-scene" aria-hidden="true" data-clapper>
      <div class="lens-shadow"></div>
      <div class="lens-body">
        <div class="focus-ring">
          <span class="focus-scale"></span>
          <div class="front-ring">
            <span class="lens-name">THE EYE CODE · CINEMA LENS · 35 MM</span>
            <div class="lens-glass">
              <span class="glass-reflection"></span>
              <span class="aperture"></span>
              <span class="inner-glass"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.camera-lens {
  --tilt-x: -2deg;
  --tilt-y: 5deg;
  --light-x: 32%;
  --light-y: 25%;
  position: relative;
  min-height: min(58rem, 92svh);
  padding-block: clamp(6rem, 10vw, 10rem);
  overflow: hidden;
  background:
    radial-gradient(circle at 50% 58%, rgb(176 136 100 / 12%), transparent 38%), var(--color-ivory);
  color: var(--color-espresso);
}

.lens-intro {
  position: relative;
  z-index: 3;
  display: grid;
  grid-template-columns: 0.35fr 1fr;
  gap: 2rem;
  align-items: start;
}

.lens-intro > p {
  margin: 0.65rem 0 0;
  font-size: 0.62rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.lens-intro h2 {
  max-width: 12ch;
  margin: 0;
  font: 400 clamp(3.4rem, 7vw, 7.2rem) / 0.9 var(--font-display);
  letter-spacing: -0.04em;
}

.lens-intro em {
  color: var(--color-camel);
  font-weight: 400;
}

.lens-scene {
  position: relative;
  display: grid;
  width: min(62rem, 92vw);
  aspect-ratio: 1.65;
  place-items: center;
  margin: clamp(-1rem, -2vw, -2rem) auto -4rem;
  perspective: 1200px;
}

.lens-body {
  position: relative;
  z-index: 2;
  width: min(34rem, 68vw);
  aspect-ratio: 1;
  border-radius: 50%;
  background: linear-gradient(145deg, #5f5147 0%, #171513 24%, #090908 58%, #443a33 100%);
  box-shadow:
    -1.6rem 2.4rem 3.8rem rgb(59 42 30 / 28%),
    inset 0 0 0 2px rgb(255 255 255 / 20%),
    inset 0 0 0 1.1rem #0f0e0d,
    inset -1.2rem 1rem 2.2rem rgb(255 255 255 / 8%);
  transform: rotateX(var(--tilt-x)) rotateY(var(--tilt-y)) rotateZ(-4deg);
  transform-style: preserve-3d;
  transition: transform 700ms var(--ease-cinematic);
}

.lens-body::before,
.lens-body::after {
  position: absolute;
  border-radius: 50%;
  content: '';
}

.lens-body::before {
  inset: -3.5%;
  z-index: -1;
  background: repeating-conic-gradient(#151310 0 1deg, #4d443d 1deg 2deg, #0b0a09 2deg 4deg);
  box-shadow: inset 0 0 0 1px #806f60;
  transform: translateZ(-2.2rem);
}

.lens-body::after {
  inset: 2.5%;
  border: 1px solid rgb(220 199 177 / 35%);
  box-shadow: inset 0 0 1.6rem #000;
  transform: translateZ(1.2rem);
}

.focus-ring {
  position: absolute;
  inset: 8%;
  display: grid;
  border: 1px solid #695b50;
  border-radius: 50%;
  place-items: center;
  background: repeating-conic-gradient(#141210 0 2deg, #292420 2deg 3deg, #0d0c0b 3deg 6deg);
  box-shadow:
    inset 0 0 0 0.7rem #100f0e,
    inset 0 0 2rem #000;
  transform: translateZ(1.4rem);
}

.focus-scale {
  position: absolute;
  inset: 4%;
  border: 1px dashed rgb(226 205 180 / 28%);
  border-radius: 50%;
}

.front-ring {
  position: absolute;
  inset: 10%;
  display: grid;
  border: 1px solid #8b7969;
  border-radius: 50%;
  place-items: center;
  background: radial-gradient(circle, transparent 61%, #12100f 62% 73%, #332c27 74% 100%);
  box-shadow:
    inset 0 0 2rem #000,
    0 0 0 0.35rem #0a0908;
  transform: translateZ(1.8rem);
}

.lens-name {
  position: absolute;
  top: 7%;
  width: 100%;
  color: #d7c3ab;
  font-size: clamp(0.38rem, 0.72vw, 0.6rem);
  letter-spacing: 0.24em;
  text-align: center;
}

.lens-glass {
  position: absolute;
  inset: 17%;
  overflow: hidden;
  border: 1px solid rgb(220 194 165 / 45%);
  border-radius: 50%;
  background:
    radial-gradient(
      circle at var(--light-x) var(--light-y),
      rgb(239 207 179 / 62%) 0 3%,
      transparent 17%
    ),
    radial-gradient(circle at 36% 33%, #765f58 0%, #223038 23%, #091016 51%, #020304 76%);
  box-shadow:
    inset 0 0 3.5rem #000,
    0 0 0 0.45rem #070706,
    0 0 1.8rem rgb(122 174 185 / 18%);
}

.aperture,
.inner-glass,
.glass-reflection {
  position: absolute;
  border-radius: 50%;
}

.aperture {
  inset: 20%;
  background: conic-gradient(
    from 8deg,
    #11181c 0 11%,
    #39444a 11% 13%,
    #10171b 13% 24%,
    #303b40 24% 26%,
    #0d1316 26% 37%,
    #354047 37% 39%,
    #0f1518 39% 50%,
    #303a40 50% 52%,
    #10161a 52% 63%,
    #354047 63% 65%,
    #0e1417 65% 76%,
    #303a40 76% 78%,
    #10171a 78% 89%,
    #364147 89% 91%,
    #10161a 91%
  );
  clip-path: polygon(50% 0, 84% 9%, 100% 38%, 94% 73%, 68% 98%, 33% 96%, 5% 72%, 0 37%, 17% 10%);
  animation: aperture-breathe 10s ease-in-out infinite;
}

.inner-glass {
  inset: 36%;
  background: radial-gradient(circle at 42% 35%, #425b63 0%, #071015 24%, #000 72%);
  box-shadow: 0 0 1.8rem rgb(177 129 95 / 25%);
}

.glass-reflection {
  top: 19%;
  left: 22%;
  width: 32%;
  height: 11%;
  background: linear-gradient(90deg, transparent, rgb(255 240 222 / 55%), transparent);
  filter: blur(4px);
  opacity: 0.7;
  transform: rotate(-38deg);
}

.lens-shadow {
  position: absolute;
  bottom: 7%;
  width: 42%;
  height: 13%;
  border-radius: 50%;
  background: rgb(55 38 27 / 36%);
  filter: blur(28px);
  transform: rotate(-3deg);
}

@keyframes aperture-breathe {
  0%,
  100% {
    rotate: 0deg;
    scale: 1;
  }
  50% {
    rotate: 7deg;
    scale: 0.92;
  }
}

@media (max-width: 800px) {
  .camera-lens {
    min-height: auto;
    padding-bottom: 4rem;
  }

  .lens-intro {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }

  .lens-intro h2 {
    font-size: clamp(3.1rem, 15vw, 5rem);
  }

  .lens-scene {
    width: 110vw;
    margin: 1.5rem 0 -1rem -5vw;
  }

  .lens-body {
    width: min(78vw, 25rem);
  }
}

@media (prefers-reduced-motion: reduce) {
  .lens-body {
    transition: none;
  }

  .aperture {
    animation: none;
  }
}
</style>
