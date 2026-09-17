<script setup lang="ts">
defineProps<{
  type: 'listen' | 'understand' | 'create'
  decorative?: boolean
}>()
</script>

<template>
  <div class="method-object" :class="type" :aria-hidden="decorative || undefined">
    <span v-for="index in 7" :key="index" class="object-layer" :class="`layer-${index}`"></span>
    <span class="object-core"></span>
    <span class="object-light"></span>
  </div>
</template>

<style scoped>
.method-object {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  transform-style: preserve-3d;
  filter: drop-shadow(0 2.5rem 2rem #0000005c);
}
.object-layer,
.object-core,
.object-light {
  position: absolute;
  inset: 50% auto auto 50%;
  display: block;
  transform-style: preserve-3d;
}
.listen .object-core {
  width: 19%;
  height: 43%;
  border: 1px solid #f0dcc5a8;
  border-radius: 999px;
  background:
    repeating-linear-gradient(0deg, transparent 0 7%, #f5e5d133 7.5% 8.5%),
    linear-gradient(90deg, #3a2920, #c59670 43%, #ead2b7 52%, #5b4030 78%);
  box-shadow:
    inset -0.8rem 0 1.2rem #120d0a99,
    0 0 3rem #b98b6466;
  transform: translate(-50%, -63%) translateZ(3rem);
}
.listen .object-layer {
  border: 1px solid transparent;
  border-right-color: #765842b8;
  border-left-color: #765842b8;
  border-radius: 50%;
  transform: translate(-50%, -58%) translateZ(var(--depth));
  animation: listen-pulse 2.8s ease-in-out infinite;
}
.listen .layer-1 {
  width: 33%;
  height: 49%;
  --depth: 2rem;
}
.listen .layer-2 {
  width: 47%;
  height: 61%;
  --depth: 1rem;
  animation-delay: 0.22s;
}
.listen .layer-3 {
  width: 61%;
  height: 73%;
  --depth: 0rem;
  animation-delay: 0.44s;
}
.listen .layer-4 {
  width: 75%;
  height: 85%;
  --depth: -1rem;
  animation-delay: 0.66s;
}
.listen .layer-5,
.listen .layer-6,
.listen .layer-7 {
  display: none;
}
.listen .object-light {
  width: 34%;
  height: 22%;
  border-right: 2px solid #c89a73;
  border-bottom: 2px solid #c89a73;
  border-left: 2px solid #c89a73;
  border-radius: 0 0 999px 999px;
  transform: translate(-50%, 14%) translateZ(1rem);
}
.listen .object-light::before,
.listen .object-light::after {
  content: '';
  position: absolute;
  left: 50%;
  background: #c89a73;
  transform: translateX(-50%);
}
.listen .object-light::before {
  top: 100%;
  width: 2px;
  height: 48%;
}
.listen .object-light::after {
  top: 143%;
  width: 48%;
  height: 2px;
}

.understand {
  transform: rotateX(56deg) rotateZ(-28deg);
}
.understand .object-layer {
  width: 62%;
  height: 39%;
  border: 1px solid #765842a3;
  border-radius: 3%;
  background: linear-gradient(135deg, #fff8ed26, #a77c5514);
  box-shadow:
    inset 0 0 2rem #ffffff12,
    0 1rem 2rem #00000025;
  transform: translate(-50%, -50%) translateZ(var(--depth)) rotate(var(--rotation));
  backdrop-filter: blur(3px);
}
.understand .layer-1 {
  --depth: -4.2rem;
  --rotation: 0deg;
}
.understand .layer-2 {
  --depth: -2.8rem;
  --rotation: 3deg;
}
.understand .layer-3 {
  --depth: -1.4rem;
  --rotation: 6deg;
}
.understand .layer-4 {
  --depth: 0rem;
  --rotation: 9deg;
}
.understand .layer-5 {
  --depth: 1.4rem;
  --rotation: 12deg;
}
.understand .layer-6 {
  --depth: 2.8rem;
  --rotation: 15deg;
}
.understand .layer-7 {
  --depth: 4.2rem;
  --rotation: 18deg;
}
.understand .object-core {
  width: 15%;
  height: 2px;
  background: #f3dfc8;
  box-shadow: 0 0 1rem #f3dfc8;
  transform: translate(-50%, -50%) translateZ(5rem);
}
.understand .object-core::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 2px;
  height: 5rem;
  background: inherit;
  transform: translate(-50%, -50%);
}
.understand .object-light {
  width: 81%;
  height: 58%;
  background:
    linear-gradient(#c99b73, #c99b73) 0 0 / 18% 1px no-repeat,
    linear-gradient(#c99b73, #c99b73) 0 0 / 1px 24% no-repeat,
    linear-gradient(#c99b73, #c99b73) 100% 0 / 18% 1px no-repeat,
    linear-gradient(#c99b73, #c99b73) 100% 0 / 1px 24% no-repeat,
    linear-gradient(#c99b73, #c99b73) 0 100% / 18% 1px no-repeat,
    linear-gradient(#c99b73, #c99b73) 0 100% / 1px 24% no-repeat,
    linear-gradient(#c99b73, #c99b73) 100% 100% / 18% 1px no-repeat,
    linear-gradient(#c99b73, #c99b73) 100% 100% / 1px 24% no-repeat;
  transform: translate(-50%, -50%) translateZ(6rem) rotate(-9deg);
}

.create {
  transform: rotateX(7deg) rotateY(-12deg);
}
.create .object-layer {
  width: var(--size);
  height: var(--size);
  border: 1px solid #76584280;
  border-radius: 50%;
  background: transparent;
  box-shadow:
    inset 0 0 var(--blur) #a77c5529,
    0 0.7rem 1rem #00000021;
  transform: translate(-50%, -50%) translateZ(var(--depth));
}
.create .layer-1 {
  --size: 72%;
  --depth: -2.4rem;
  --blur: 2rem;
}
.create .layer-2 {
  --size: 63%;
  --depth: -1.6rem;
  --blur: 1.7rem;
}
.create .layer-3 {
  --size: 54%;
  --depth: -0.8rem;
  --blur: 1.4rem;
}
.create .layer-4 {
  --size: 45%;
  --depth: 0rem;
  --blur: 1.1rem;
}
.create .layer-5 {
  --size: 36%;
  --depth: 0.8rem;
  --blur: 0.8rem;
}
.create .layer-6 {
  --size: 27%;
  --depth: 1.6rem;
  --blur: 0.5rem;
}
.create .layer-7 {
  --size: 18%;
  --depth: 2.4rem;
  --blur: 0.2rem;
}
.create .object-core {
  z-index: 2;
  width: 19%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: conic-gradient(from 12deg, #161211, #a77c55, #211a17, #c3956d, #161211);
  clip-path: polygon(50% 0, 88% 18%, 100% 58%, 73% 92%, 31% 96%, 2% 63%, 10% 22%);
  box-shadow:
    inset 0 0 1rem #000,
    0 0 2rem #c4936873;
  transform: translate(-50%, -50%) translateZ(3rem);
  animation: aperture 16s linear infinite;
}
.create .object-light {
  z-index: -1;
  width: 88%;
  height: 58%;
  border: 1px solid #d9cbbb73;
  border-radius: 8%;
  background: linear-gradient(145deg, #3b2b22, #15110f 65%);
  transform: translate(-50%, -50%) translateZ(-3.2rem);
  box-shadow:
    inset 0 0 2.5rem #a77c5529,
    0 2rem 3rem #00000052;
}

@keyframes listen-pulse {
  0%,
  100% {
    opacity: 0.35;
    scale: 0.96;
  }
  50% {
    opacity: 1;
    scale: 1.03;
  }
}
@keyframes aperture {
  to {
    rotate: 1turn;
  }
}
@media (prefers-reduced-motion: reduce) {
  .method-object,
  .object-layer,
  .object-core {
    animation: none !important;
  }
}
</style>
