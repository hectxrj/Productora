<script setup lang="ts">
import { RouterLink } from 'vue-router'
</script>

<template>
  <section class="not-found" aria-labelledby="not-found-title">
    <p class="not-found-code">404</p>
    <h1 id="not-found-title">Página no encontrada</h1>
    <p class="not-found-copy">La dirección que buscas no existe o ha cambiado.</p>
    <RouterLink :to="{ name: 'home' }">Volver al inicio</RouterLink>
  </section>
</template>

<style scoped>
.not-found {
  display: grid;
  min-height: 100svh;
  padding: clamp(8rem, 16vh, 12rem) var(--space-gutter) 4rem;
  align-content: center;
  justify-items: start;
  background: var(--color-charcoal);
  color: var(--color-ivory);
}
.not-found-code {
  margin: 0 0 1.25rem;
  color: rgb(245 240 232 / 60%);
  font-size: 0.68rem;
  letter-spacing: 0.2em;
}
.not-found h1 {
  max-width: 9ch;
  margin: 0;
  font: 400 clamp(3.5rem, 9vw, 8rem) / 0.9 var(--font-display);
  letter-spacing: -0.04em;
}
.not-found-copy {
  max-width: 34rem;
  margin: 2rem 0;
  color: rgb(245 240 232 / 74%);
  line-height: 1.6;
}
.not-found a {
  padding-bottom: 0.3rem;
  border-bottom: 1px solid currentColor;
  color: inherit;
  text-decoration: none;
}
</style>
