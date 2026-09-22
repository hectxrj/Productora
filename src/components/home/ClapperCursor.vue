<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const cursor = ref<HTMLElement>()
const visible = ref(false)
const pressed = ref(false)
let frame = 0
let x = 0
let y = 0

function renderPosition() {
  frame = 0
  cursor.value?.style.setProperty('transform', `translate3d(${x}px, ${y}px, 0)`)
}

function handlePointerMove(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  const target = event.target instanceof Element ? event.target : null
  const overIgnoredContent = target?.closest('[data-clapper-ignore]')
  const overVisual = target?.closest('[data-clapper]')
  visible.value = Boolean(overVisual && !overIgnoredContent)
  if (!visible.value) return
  x = event.clientX
  y = event.clientY
  if (!frame) frame = requestAnimationFrame(renderPosition)
}

function handlePointerDown(event: PointerEvent) {
  if (event.pointerType !== 'touch') pressed.value = true
}

function handlePointerUp() {
  pressed.value = false
}

function handleWindowOut(event: MouseEvent) {
  if (!event.relatedTarget) visible.value = false
}

onMounted(() => {
  window.addEventListener('pointermove', handlePointerMove, { passive: true })
  window.addEventListener('pointerdown', handlePointerDown, { passive: true })
  window.addEventListener('pointerup', handlePointerUp, { passive: true })
  window.addEventListener('mouseout', handleWindowOut)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('pointermove', handlePointerMove)
  window.removeEventListener('pointerdown', handlePointerDown)
  window.removeEventListener('pointerup', handlePointerUp)
  window.removeEventListener('mouseout', handleWindowOut)
})
</script>

<template>
  <span
    ref="cursor"
    class="clapper-cursor"
    :class="{ 'clapper-cursor--visible': visible, 'clapper-cursor--pressed': pressed }"
    aria-hidden="true"
  >
    <svg viewBox="0 0 42 42" role="presentation">
      <g class="clapper-top">
        <path d="M5 9.5 34.5 3 37 11.5 7.5 18Z" fill="#fbf9f5" stroke="#111" />
        <path
          d="m10 8.5 5.5-1.2-4.4 7.8-5.4 1.2Zm10-2.2 5.6-1.2-4.5 7.8-5.5 1.2Zm10.2-2.2 4.3-1 1.7 5.8-5.6 1.2Z"
          fill="#111"
        />
      </g>
      <path d="M7 18h30v19H7z" fill="#111" stroke="#fbf9f5" />
      <path d="M7 18h30v5H7z" fill="#fbf9f5" />
      <path d="m9 18 5 5h5l-5-5Zm10 0 5 5h5l-5-5Zm10 0 5 5h3v-2l-3-3Z" fill="#111" />
      <path d="M12 28h20M12 32h13" stroke="#fbf9f5" stroke-width="1.2" />
    </svg>
  </span>
</template>

<style scoped>
.clapper-cursor {
  position: fixed;
  top: -8px;
  left: -8px;
  z-index: 1000;
  width: 2.35rem;
  height: 2.35rem;
  opacity: 0;
  pointer-events: none;
  transform: translate3d(-100px, -100px, 0);
  transition: opacity 140ms ease;
  will-change: transform;
}
.clapper-cursor--visible {
  opacity: 1;
}
.clapper-cursor svg {
  width: 100%;
  overflow: visible;
  filter: drop-shadow(0 0.2rem 0.35rem rgb(0 0 0 / 28%));
}
.clapper-top {
  transform-box: fill-box;
  transform-origin: left bottom;
  transition: transform 110ms ease;
}
.clapper-cursor--pressed .clapper-top {
  transform: rotate(-18deg) translateY(-1px);
}
@media (pointer: coarse), (prefers-reduced-motion: reduce) {
  .clapper-cursor {
    display: none;
  }
}
</style>
