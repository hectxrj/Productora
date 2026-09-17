<script setup lang="ts">
import { useRoute } from 'vue-router'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import SiteHeader from '@/components/layout/SiteHeader.vue'
import CookieNotice from '@/components/legal/CookieNotice.vue'
const route = useRoute()
</script>
<template>
  <a class="skip-link" href="#main-content">Saltar al contenido</a>
  <span class="scroll-sentinel" data-header-sentinel aria-hidden="true"></span>
  <SiteHeader
    :theme="['home', 'projects', 'about'].includes(String(route.name)) ? 'dark' : 'light'"
    :scrolled-theme="['projects', 'about'].includes(String(route.name)) ? 'dark' : 'light'"
  />
  <main id="main-content" tabindex="-1" :class="{ 'inner-page': route.name !== 'home' }">
    <slot />
  </main>
  <SiteFooter />
  <CookieNotice />
</template>
<style scoped>
.inner-page {
  min-height: 80svh;
}
</style>
