<script setup lang="ts">
import { useRoute } from 'vue-router'
import SiteFooter from '@/components/layout/SiteFooter.vue'
const route = useRoute()
</script>
<template>
  <a class="skip-link" href="#main-content">Saltar al contenido</a>
  <main id="main-content" tabindex="-1" :class="{ 'inner-page': route.name !== 'home' }">
    <slot />
  </main>
  <SiteFooter />
</template>
<style scoped>
.inner-page {
  min-height: 80svh;
  padding: var(--space-section) var(--space-gutter);
}
</style>
