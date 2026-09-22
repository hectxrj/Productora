<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted } from 'vue'
import CinematicHero from '@/components/home/CinematicHero.vue'
import ManifestoSection from '@/components/home/ManifestoSection.vue'
import FeaturedWork from '@/components/home/FeaturedWork.vue'
import CameraLens from '@/components/home/CameraLens.vue'
import ClapperCursor from '@/components/home/ClapperCursor.vue'
import HeroIntro from '@/components/home/HeroIntro.vue'

let textRevealObserver: IntersectionObserver | undefined

onMounted(async () => {
  document.body.classList.add('has-clapper-cursor')
  await nextTick()

  const texts = document.querySelectorAll<HTMLElement>('.home-page [data-text-reveal]')
  if (!('IntersectionObserver' in window)) {
    texts.forEach((text) => text.classList.add('is-revealed'))
    return
  }

  textRevealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-revealed')
        textRevealObserver?.unobserve(entry.target)
      })
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  )

  texts.forEach((text) => textRevealObserver?.observe(text))
})

onBeforeUnmount(() => {
  document.body.classList.remove('has-clapper-cursor')
  textRevealObserver?.disconnect()
})
</script>

<template>
  <div class="home-page">
    <HeroIntro />
    <ClapperCursor />
    <CinematicHero />
    <ManifestoSection />
    <FeaturedWork />
    <CameraLens />
  </div>
</template>

<style scoped>
.home-page {
  --color-camel: #a77c55;
  --color-espresso: #33261f;
  --color-charcoal: #171513;
  --color-text: var(--color-espresso);
  --color-text-muted: #70645a;
  --color-focus: var(--color-camel);
}
</style>

<style>
@media (prefers-reduced-motion: no-preference) {
  .home-page [data-text-reveal] {
    opacity: 0;
    filter: blur(2px);
    transform: translateY(3.75rem);
    transition:
      opacity 1s var(--ease-cinematic) var(--reveal-delay, 0ms),
      filter 1s var(--ease-cinematic) var(--reveal-delay, 0ms),
      transform 1s var(--ease-cinematic) var(--reveal-delay, 0ms);
  }

  .home-page [data-text-reveal].is-revealed {
    opacity: 1;
    filter: blur(0);
    transform: translateY(0);
  }
}

@media (hover: hover) and (pointer: fine) {
  body.has-clapper-cursor [data-clapper],
  body.has-clapper-cursor [data-clapper] * {
    cursor: none;
  }
  body.has-clapper-cursor [data-clapper-ignore],
  body.has-clapper-cursor [data-clapper-ignore] * {
    cursor: auto;
  }
  body.has-clapper-cursor [data-clapper-ignore] a,
  body.has-clapper-cursor [data-clapper-ignore] button {
    cursor: pointer;
  }
}
</style>
