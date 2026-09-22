<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import CinematicHero from '@/components/home/CinematicHero.vue'
import ManifestoSection from '@/components/home/ManifestoSection.vue'
import FeaturedWork from '@/components/home/FeaturedWork.vue'
import CameraLens from '@/components/home/CameraLens.vue'
import ClapperCursor from '@/components/home/ClapperCursor.vue'
import HeroIntro from '@/components/home/HeroIntro.vue'

onMounted(() => document.body.classList.add('has-clapper-cursor'))
onBeforeUnmount(() => document.body.classList.remove('has-clapper-cursor'))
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
