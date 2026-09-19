<script setup lang="ts">
import { RouterView } from 'vue-router'
import { SpeedInsights } from '@vercel/speed-insights/vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
</script>

<template>
  <SpeedInsights />
  <DefaultLayout>
    <RouterView v-slot="{ Component, route }">
      <Transition name="page" mode="out-in">
        <div :key="route.path" class="page-shell">
          <component :is="Component" />
        </div>
      </Transition>
    </RouterView>
  </DefaultLayout>
</template>

<style>
.page-shell {
  min-width: 0;
}

.page-enter-active {
  transition:
    opacity 360ms var(--ease-cinematic),
    transform 420ms var(--ease-cinematic);
}

.page-leave-active {
  transition: opacity 160ms ease;
}

.page-enter-from {
  opacity: 0;
  transform: translateY(0.6rem);
}

.page-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .page-enter-active,
  .page-leave-active {
    transition: none;
  }
}
</style>
