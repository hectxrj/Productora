<script setup lang="ts">
import { RouterLink } from 'vue-router'

function scrollToTop() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="site-footer">
    <div class="footer-identity">
      <button
        class="footer-brand"
        type="button"
        aria-label="Volver al principio de esta página"
        @click="scrollToTop"
      >
        THE EYE CODE
      </button>
      <span>Productora audiovisual · Bilbao</span>
    </div>
    <nav class="footer-legal" aria-label="Información legal">
      <RouterLink to="/aviso-legal">Aviso legal</RouterLink>
      <RouterLink to="/politica-privacidad">Privacidad</RouterLink>
      <RouterLink to="/politica-cookies">Cookies</RouterLink>
    </nav>
  </footer>
</template>
<style scoped>
.site-footer {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 2rem;
  padding-block: 2rem;
  width: 100%;
  max-width: none;
  padding-inline: var(--space-gutter);
  background: var(--color-charcoal);
  font-size: 0.65rem;
  color: var(--color-beige);
}
.footer-identity {
  display: flex;
  align-items: baseline;
  gap: 1.2rem;
}
.site-footer .footer-brand {
  font-family: var(--font-display);
  font-size: 1.3rem;
  color: var(--color-background);
}
.footer-brand span {
  display: inline-block;
  margin-left: 0.25rem;
  font-family: var(--font-body);
  font-size: 0.7rem;
}
.site-footer a,
.site-footer button {
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font: inherit;
  text-decoration: none;
}
@media (hover: hover) and (pointer: fine) {
  .site-footer a:hover,
  .site-footer button:hover {
    text-decoration: none;
  }
}
.footer-legal {
  display: flex;
  gap: 1.2rem;
}
@media (max-width: 600px) {
  .site-footer {
    grid-template-columns: 1fr auto;
  }
  .footer-identity {
    align-items: flex-start;
    flex-direction: column;
    gap: 0.35rem;
  }
  .footer-legal {
    grid-column: 1 / -1;
    grid-row: 2;
    flex-wrap: wrap;
  }
}
</style>
